package com.aryanmouli.listwise;

import java.util.List;

/** Request/response shapes for the ListWise list-builder service. */
public final class BuildDtos {
  private BuildDtos() {}

  public record BuildRequest(String description, int people) {}

  public record BuiltItem(String name, String aisle, int qty, String unit, double price) {}

  public record BuildResponse(List<BuiltItem> items, String note, String source, double total) {}
}
