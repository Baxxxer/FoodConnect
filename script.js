// Demo food bank database
const foodBanks = [
  {
    name: "St. Mary's Food Bank",
    distance: "2.3 miles",
    address: "3131 W Thomas Rd"
  },
  {
    name: "United Food Bank",
    distance: "5.1 miles",
    address: "358 E Javelina Ave"
  },
  {
    name: "Phoenix Rescue Mission",
    distance: "6.7 miles",
    address: "1801 S 35th Ave"
  }
];

// AI food categorization
function categorizeFood(food) {
  food = food.toLowerCase();

  if (
    food.includes("apple") ||
    food.includes("banana") ||
    food.includes("orange") ||
    food.includes("lettuce") ||
    food.includes("tomato")
  ) {
    return "Produce";
  }

  if (
    food.includes("bread") ||
    food.includes("bagel") ||
    food.includes("muffin") ||
    food.includes("donut")
  ) {
    return "Bakery";
  }

  if (
    food.includes("chicken") ||
    food.includes("beef") ||
    food.includes("turkey") ||
    food.includes("pork")
  )
