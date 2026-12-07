package com.aryanmouli.listwise;

import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Rule-based demo list builder: turns a plain description ("taco night
 * for 4", "weekly basics for 2") into a complete shopping list grouped by
 * aisle, with quantities scaled by the number of people and estimated
 * prices from a fixed catalogue — nothing invented beyond the description
 * given. Used as the honest demo fallback when no Gemini key is set
 * (source "demo"), and as the safety net when the live call fails.
 * Mirrors the on-device builder in the app (lib/logic.ts).
 */
@Service
public class ListBuilder implements AiBuilder {

  record Cat(String name, String aisle, String unit, double price, double per) {}

  private static Cat c(String name, String aisle, String unit, double price, double per) {
    return new Cat(name, aisle, unit, price, per);
  }

  static final List<Cat> TACO = List.of(
      c("Tortillas (pack of 12)", "Bakery", "pack", 3.49, 1),
      c("Ground beef", "Produce", "lb", 6.99, 0.5),
      c("Shredded cheese", "Dairy", "bag", 3.29, 0.5),
      c("Lettuce", "Produce", "head", 1.79, 0.5),
      c("Tomatoes", "Produce", "lb", 2.49, 0.5),
      c("Red onion", "Produce", "each", 0.99, 0.5),
      c("Avocados", "Produce", "each", 1.50, 0.5),
      c("Sour cream", "Dairy", "tub", 2.19, 0.5),
      c("Salsa", "Pantry", "jar", 3.79, 0.5),
      c("Taco seasoning", "Pantry", "packet", 1.29, 0.5),
      c("Limes", "Produce", "bag", 2.99, 0.5));

  static final List<Cat> WEEKLY = List.of(
      c("Milk", "Dairy", "gallon", 3.89, 0.5),
      c("Eggs (dozen)", "Dairy", "box", 3.19, 0.5),
      c("Sandwich bread", "Bakery", "loaf", 2.49, 0.5),
      c("Butter", "Dairy", "pack", 4.29, 0.5),
      c("Cheddar slices", "Dairy", "pack", 2.79, 0.5),
      c("Bananas", "Produce", "bunch", 1.89, 0.5),
      c("Apples", "Produce", "bag", 4.49, 0.5),
      c("Chicken breast", "Produce", "lb", 5.99, 1),
      c("Rice", "Pantry", "bag", 3.59, 0.5),
      c("Pasta", "Pantry", "box", 1.49, 0.5),
      c("Coffee", "Pantry", "bag", 8.99, 0.5),
      c("Paper towels", "Household", "pack", 5.49, 0.5));

  static final List<Cat> PASTA = List.of(
      c("Spaghetti", "Pantry", "box", 1.49, 0.5),
      c("Crushed tomatoes", "Pantry", "can", 1.89, 0.5),
      c("Garlic", "Produce", "bulb", 0.79, 0.5),
      c("Yellow onion", "Produce", "each", 0.89, 0.5),
      c("Ground beef", "Produce", "lb", 6.99, 0.5),
      c("Parmesan", "Dairy", "wedge", 4.99, 0.5),
      c("Basil", "Produce", "bunch", 1.99, 0.5),
      c("Olive oil", "Pantry", "bottle", 6.49, 0.25));

  static final List<Cat> BREAKFAST = List.of(
      c("Eggs (dozen)", "Dairy", "box", 3.19, 0.5),
      c("Bacon", "Dairy", "pack", 5.49, 0.5),
      c("Orange juice", "Dairy", "carton", 3.99, 0.5),
      c("Pancake mix", "Pantry", "box", 3.29, 0.5),
      c("Maple syrup", "Pantry", "bottle", 5.99, 0.25),
      c("Strawberries", "Produce", "box", 3.49, 0.5),
      c("Coffee", "Pantry", "bag", 8.99, 0.5));

  static final List<Cat> SALAD = List.of(
      c("Mixed greens", "Produce", "bag", 3.99, 0.5),
      c("Cucumber", "Produce", "each", 0.99, 0.5),
      c("Tomatoes", "Produce", "lb", 2.49, 0.5),
      c("Feta cheese", "Dairy", "block", 3.89, 0.5),
      c("Salad dressing", "Pantry", "bottle", 3.49, 0.5),
      c("Croutons", "Bakery", "bag", 2.29, 0.5));

  static final List<Cat> CLEANING = List.of(
      c("Dish soap", "Household", "bottle", 3.49, 0.5),
      c("All purpose spray", "Household", "bottle", 3.99, 0.5),
      c("Sponges (pack of 4)", "Household", "pack", 2.99, 0.5),
      c("Trash bags", "Household", "box", 6.99, 0.5),
      c("Laundry detergent", "Household", "bottle", 9.99, 0.25),
      c("Paper towels", "Household", "pack", 5.49, 0.5));

  static int clampPeople(int people) {
    if (people < 1) return 1;
    return Math.min(people, 12);
  }

  static List<BuildDtos.BuiltItem> scale(List<Cat> catalogue, int people) {
    int p = clampPeople(people);
    List<BuildDtos.BuiltItem> out = new ArrayList<>();
    for (Cat cat : catalogue) {
      int qty = Math.max(1, (int) Math.ceil(cat.per() * p));
      double price = Math.round(cat.price() * qty * 100.0) / 100.0;
      out.add(new BuildDtos.BuiltItem(cat.name(), cat.aisle(), qty, cat.unit(), price));
    }
    return out;
  }

  static double total(List<BuildDtos.BuiltItem> items) {
    double sum = 0;
    for (BuildDtos.BuiltItem i : items) sum += i.price();
    return Math.round(sum * 100.0) / 100.0;
  }

  @Override
  public BuildDtos.BuildResponse build(BuildDtos.BuildRequest req) {
    String text = req.description() == null ? "" : req.description().toLowerCase();
    int people = clampPeople(req.people());
    List<BuildDtos.BuiltItem> items;
    String note;
    if (text.contains("taco")) {
      items = scale(TACO, people);
      note = "Taco night, sorted by aisle. Add drinks or a dessert from the Frozen lane if you like.";
    } else if (text.contains("weekly") || text.contains("basics") || text.contains("groceries") || text.contains("usual")) {
      items = scale(WEEKLY, people);
      note = "Your weekly basics, grouped so one walk down each aisle covers everything.";
    } else if (text.contains("pasta") || text.contains("spaghetti")) {
      items = scale(PASTA, people);
      note = "Pasta night covered, from produce to pantry.";
    } else if (text.contains("breakfast") || text.contains("brunch") || text.contains("pancake")) {
      items = scale(BREAKFAST, people);
      note = "Breakfast sorted. The coffee lives in Pantry, the eggs in Dairy.";
    } else if (text.contains("salad")) {
      items = scale(SALAD, people);
      note = "A fresh salad list, mostly Produce with a couple of stops after.";
    } else if (text.contains("clean")) {
      items = scale(CLEANING, people);
      note = "Cleaning supplies, all in the Household lane.";
    } else {
      items = scale(WEEKLY.subList(0, 8), people);
      note = "We could not spot a specific meal, so here are everyday basics to start from. Try \"taco night for 4\" or \"weekly basics for 2\".";
    }
    return new BuildDtos.BuildResponse(items, note, "demo", total(items));
  }
}
