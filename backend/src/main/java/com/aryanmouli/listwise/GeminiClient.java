package com.aryanmouli.listwise;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Calls Google Gemini (gemini-3.5-flash-lite) through the OpenAI-compatible
 * endpoint, asking for a complete shopping list as strict JSON: items with
 * name, aisle (one of Produce, Dairy, Bakery, Pantry, Frozen, Household),
 * quantity, unit and estimated price, plus a short note.
 *
 * The API key comes from the GEMINI_API_KEY environment variable only —
 * it never appears in code, the repo, or the app. When no key is set, or
 * the call fails, the caller falls back to the rule-based demo builder
 * instead of failing the request.
 */
@Service
public class GeminiClient implements AiBuilder {

  private static final String SYSTEM_PROMPT =
      "You build complete household shopping lists from a plain description like "
          + "\"taco night for 4\" or \"weekly basics for 2\". Reply with ONLY a JSON object, "
          + "no markdown fences, no extra text, with exactly these fields: items (an array of "
          + "objects with name, aisle, qty, unit, price) and note (one short friendly sentence). "
          + "Aisle must be one of: Produce, Dairy, Bakery, Pantry, Frozen, Household. Scale "
          + "quantities to the number of people given. Prices are realistic US supermarket "
          + "estimates for the whole line (price per item line, not per unit). Never invent a "
          + "store name or a brand. Keep the list complete for the description: a meal needs "
          + "its main ingredients, sides and seasonings.";

  private final String apiKey;
  private final String model;
  private final String baseUrl;
  private final HttpClient http;
  private final ObjectMapper mapper;

  // @Autowired is required: the class also has a package-private
  // 5-arg constructor (used by unit tests), so without it Spring
  // falls back to looking for a no-arg constructor and boot fails.
  @Autowired
  public GeminiClient(
      @Value("${listwise.gemini.api-key:}") String apiKey,
      @Value("${listwise.gemini.model:gemini-3.5-flash-lite}") String model,
      @Value("${listwise.gemini.base-url:https://generativelanguage.googleapis.com/v1beta/openai/}")
          String baseUrl) {
    this(apiKey, model, baseUrl, HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build(),
        new ObjectMapper());
  }

  GeminiClient(String apiKey, String model, String baseUrl, HttpClient http, ObjectMapper mapper) {
    this.apiKey = apiKey == null ? "" : apiKey.trim();
    this.model = model;
    this.baseUrl = baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
    this.http = http;
    this.mapper = mapper;
  }

  public boolean isConfigured() {
    return !apiKey.isBlank();
  }

  @Override
  public BuildDtos.BuildResponse build(BuildDtos.BuildRequest req) throws Exception {
    if (!isConfigured()) {
      throw new IllegalStateException("GEMINI_API_KEY is not set");
    }
    int people = ListBuilder.clampPeople(req.people());
    String description = req.description() == null ? "" : req.description().trim();
    String userText = "Description: " + description + "\nPeople: " + people + "\n";
    String body = mapper.writeValueAsString(new ChatRequest(
        model,
        List.of(
            new ChatMessage("system", SYSTEM_PROMPT),
            new ChatMessage("user", userText)),
        0.3));
    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(baseUrl + "chat/completions"))
        .header("Content-Type", "application/json")
        .header("Authorization", "Bearer " + apiKey)
        .timeout(Duration.ofSeconds(30))
        .POST(HttpRequest.BodyPublishers.ofString(body))
        .build();
    HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      throw new IllegalStateException("Gemini returned HTTP " + response.statusCode());
    }
    JsonNode root = mapper.readTree(response.body());
    JsonNode content = root.path("choices").path(0).path("message").path("content");
    if (!content.isTextual()) {
      throw new IllegalStateException("Gemini returned no text content");
    }
    String json = content.asText().trim();
    if (json.startsWith("```")) {
      json = json.replaceFirst("(?s)^```(?:json)?\\s*", "").replaceFirst("(?s)\\s*```$", "");
    }
    JsonNode data = mapper.readTree(json);
    JsonNode arr = data.path("items");
    if (!arr.isArray() || arr.isEmpty()) {
      throw new IllegalStateException("Gemini returned no items");
    }
    List<String> aisles = List.of("Produce", "Dairy", "Bakery", "Pantry", "Frozen", "Household");
    List<BuildDtos.BuiltItem> items = new ArrayList<>();
    for (JsonNode node : arr) {
      String name = node.path("name").asText("");
      if (name.isBlank()) continue;
      String aisle = node.path("aisle").asText("Produce");
      if (!aisles.contains(aisle)) aisle = "Produce";
      int qty = Math.max(1, node.path("qty").asInt(1));
      String unit = node.path("unit").asText("each");
      double price = Math.max(0, node.path("price").asDouble(0));
      items.add(new BuildDtos.BuiltItem(name, aisle, qty, unit, Math.round(price * 100.0) / 100.0));
    }
    if (items.isEmpty()) {
      throw new IllegalStateException("Gemini returned no usable items");
    }
    String note = data.path("note").asText("Your list, grouped by aisle.");
    return new BuildDtos.BuildResponse(items, note, "live", ListBuilder.total(items));
  }

  private record ChatRequest(String model, List<ChatMessage> messages, double temperature) {}

  private record ChatMessage(String role, String content) {}
}
