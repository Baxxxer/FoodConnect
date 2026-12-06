const foodBanks = [
  {
    name: "St. Mary's Food Bank",
    distance: "2.3 miles"
  },
  {
    name: "United Food Bank",
    distance: "5.1 miles"
  },
  {
    name: "Phoenix Rescue Mission",
    distance: "6.7 miles"
  }
];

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
    food.includes("muffin")
  ) {
    return "Bakery";
  }

  if (
    food.includes("chicken") ||
    food.includes("beef") ||
    food.includes("turkey")
  ) {
    return "Protein";
  }

  if (
    food.includes("milk") ||
    food.includes("cheese") ||
    food.includes("yogurt")
  ) {
    return "Dairy";
  }

  return "Other";
}

function connectDonation(foodBankName) {
  alert(
    "✅ Donation request sent to " +
    foodBankName +
    "!"
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("foodForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const food =
      document.getElementById("foodName").value;

    const quantity =
      document.getElementById("quantity").value;

    const category =
      categorizeFood(food);

    let recommendations = "";

    foodBanks.forEach((bank, index) => {
      recommendations += `
        <div style="
          border:1px solid #ccc;
          padding:10px;
          margin:10px 0;
          border-radius:5px;
        ">
          <h4>${bank.name}</h4>
          <p>Distance: ${bank.distance}</p>

          <button onclick="connectDonation('${bank.name}')">
            Send Donation Here
          </button>
        </div>
      `;
    });

    document.getElementById("results").innerHTML = `
      <h2>Donation Analysis</h2>

      <p>
        <strong>Food:</strong>
        ${food}
      </p>

      <p>
        <strong>Quantity:</strong>
        ${quantity}
      </p>

      <p>
        <strong>AI Category:</strong>
        ${category}
      </p>

      <h3>Recommended Food Banks</h3>

      ${recommendations}
    `;
  });
});
