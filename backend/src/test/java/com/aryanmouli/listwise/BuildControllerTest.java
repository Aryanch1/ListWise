package com.aryanmouli.listwise;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.http.HttpClient;
import java.time.Duration;
import java.util.Map;
import org.junit.jupiter.api.Test;

class BuildControllerTest {

  private BuildController controller() {
    // No API key configured, so the controller must take the demo path.
    GeminiClient gemini = new GeminiClient("", "gemini-3.5-flash-lite",
        "https://generativelanguage.googleapis.com/v1beta/openai/",
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build(),
        new ObjectMapper());
    return new BuildController(gemini, new ListBuilder());
  }

  @Test
  void healthReturnsOk() {
    Map<String, String> health = controller().health();
    assertEquals("ok", health.get("status"));
    assertEquals("listwise", health.get("app"));
  }

  @Test
  void buildWithoutKeyReturnsDemoList() {
    BuildDtos.BuildResponse r = controller().buildList(new BuildDtos.BuildRequest("taco night for 4", 4));
    assertEquals("demo", r.source());
    assertEquals(11, r.items().size());
    assertNotNull(r.note());
    assertTrue(r.total() > 0);
  }

  @Test
  void buildWeeklyBasicsReturnsDemoList() {
    BuildDtos.BuildResponse r = controller().buildList(new BuildDtos.BuildRequest("weekly basics for 2", 2));
    assertEquals("demo", r.source());
    assertTrue(r.items().stream().anyMatch(i -> i.name().equals("Milk")));
  }

  @Test
  void buildWithEmptyRequestStillAnswers() {
    BuildDtos.BuildResponse r = controller().buildList(new BuildDtos.BuildRequest("", 0));
    assertEquals("demo", r.source());
    assertNotNull(r.items());
    assertTrue(r.items().size() >= 8);
  }
}
