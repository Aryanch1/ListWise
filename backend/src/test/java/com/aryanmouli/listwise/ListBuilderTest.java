package com.aryanmouli.listwise;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;

class ListBuilderTest {

  private final ListBuilder builder = new ListBuilder();
  private static final Set<String> AISLES = Set.of("Produce", "Dairy", "Bakery", "Pantry", "Frozen", "Household");

  @Test
  void tacoNightBuildsCompleteGroupedList() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("taco night for 4", 4));
    assertEquals("demo", r.source());
    assertEquals(11, r.items().size());
    assertTrue(r.items().stream().anyMatch(i -> i.name().contains("Tortillas")));
    assertTrue(r.items().stream().anyMatch(i -> i.name().contains("Ground beef")));
    assertTrue(r.items().stream().allMatch(i -> AISLES.contains(i.aisle())));
    assertTrue(r.note().toLowerCase().contains("taco"));
  }

  @Test
  void tacoQuantitiesScaleWithPeople() {
    BuildDtos.BuildResponse two = builder.build(new BuildDtos.BuildRequest("taco night", 2));
    BuildDtos.BuildResponse four = builder.build(new BuildDtos.BuildRequest("taco night", 4));
    var beef2 = two.items().stream().filter(i -> i.name().equals("Ground beef")).findFirst().orElseThrow();
    var beef4 = four.items().stream().filter(i -> i.name().equals("Ground beef")).findFirst().orElseThrow();
    assertEquals(1, beef2.qty());
    assertEquals(2, beef4.qty());
    assertTrue(four.total() > two.total());
  }

  @Test
  void weeklyBasicsCoversEverydayAisles() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("weekly basics for 2", 2));
    assertEquals(12, r.items().size());
    Set<String> aisles = r.items().stream().map(BuildDtos.BuiltItem::aisle).collect(Collectors.toSet());
    assertTrue(aisles.containsAll(Set.of("Dairy", "Bakery", "Produce", "Pantry", "Household")));
    assertTrue(r.items().stream().anyMatch(i -> i.name().equals("Milk")));
    assertTrue(r.items().stream().anyMatch(i -> i.name().equals("Eggs (dozen)")));
  }

  @Test
  void pastaNightBuildsPastaList() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("pasta night for 3", 3));
    assertEquals(8, r.items().size());
    assertTrue(r.items().stream().anyMatch(i -> i.name().equals("Spaghetti")));
  }

  @Test
  void breakfastBuildsBreakfastList() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("big breakfast", 4));
    assertEquals(7, r.items().size());
    assertTrue(r.items().stream().anyMatch(i -> i.name().equals("Pancake mix")));
  }

  @Test
  void unknownDescriptionFallsBackToBasics() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("something for the weekend", 2));
    assertEquals(8, r.items().size());
    assertTrue(r.note().contains("taco night for 4"));
    assertEquals("demo", r.source());
  }

  @Test
  void emptyDescriptionStillAnswers() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("", 0));
    assertTrue(r.items().size() >= 8);
    assertTrue(r.total() > 0);
  }

  @Test
  void peopleAreClamped() {
    assertEquals(1, ListBuilder.clampPeople(0));
    assertEquals(1, ListBuilder.clampPeople(-3));
    assertEquals(12, ListBuilder.clampPeople(99));
    assertEquals(4, ListBuilder.clampPeople(4));
  }

  @Test
  void totalMatchesItemPrices() {
    BuildDtos.BuildResponse r = builder.build(new BuildDtos.BuildRequest("weekly basics for 2", 2));
    double sum = r.items().stream().mapToDouble(BuildDtos.BuiltItem::price).sum();
    assertEquals(Math.round(sum * 100.0) / 100.0, r.total(), 0.001);
  }
}
