package com.aryanmouli.listwise;

import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * List-builder endpoints. POST /api/build-list answers with a live Gemini
 * list when GEMINI_API_KEY is set, and with the honest rule-based demo
 * list otherwise — the app always says which mode answered.
 */
@RestController
public class BuildController {

  private final GeminiClient gemini;
  private final ListBuilder builder;

  public BuildController(GeminiClient gemini, ListBuilder builder) {
    this.gemini = gemini;
    this.builder = builder;
  }

  @GetMapping("/api/health")
  public Map<String, String> health() {
    return Map.of("status", "ok", "app", "listwise");
  }

  @PostMapping(value = "/api/build-list", consumes = MediaType.APPLICATION_JSON_VALUE)
  public BuildDtos.BuildResponse buildList(@RequestBody BuildDtos.BuildRequest request) {
    if (gemini.isConfigured()) {
      try {
        return gemini.build(request);
      } catch (Exception e) {
        // Live failed — fall through to the demo builder, never fail the request.
      }
    }
    return builder.build(request);
  }
}
