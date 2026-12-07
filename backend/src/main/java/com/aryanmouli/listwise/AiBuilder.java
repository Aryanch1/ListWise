package com.aryanmouli.listwise;

/** Builds a complete shopping list, grouped by aisle, from a plain description. */
public interface AiBuilder {
  BuildDtos.BuildResponse build(BuildDtos.BuildRequest request) throws Exception;
}
