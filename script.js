const form = document.getElementById('foodForm');
const results = document.getElementById('results');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const food = document.getElementById('foodName').value;
    const quantity = document.getElementById('quantity').value;

    let category = "Other";

    const lowerFood = food.toLowerCase();

    if (
        lowerFood.includes("apple") ||
        lowerFood.includes("banana") ||
        lowerFood.includes("orange")
    ) {
        category = "Produce";
    }

    else if (
        lowerFood.includes("bread") ||
        lowerFood.includes("bagel")
    ) {
        category = "Bakery";
    }

    else if (
        lowerFood.includes("chicken") ||
        lowerFood.includes("beef")
    ) {
        category = "Protein";
    }

    results.innerHTML = `
        <h2>Food Analysis</h2>

        <p><strong>Food:</strong> ${food}</p>

        <p><strong>Quantity:</strong> ${quantity}</p>

        <p><strong>AI Category:</strong> ${category}</p>

        <h3>Nearby Food Banks</h3>

        <button onclick="alert('Donation request sent to St. Mary\\'s Food Bank!')">
            St. Mary's Food Bank
        </button>

        <br><br>

        <button onclick="alert('Donation request sent to United Food Bank!')">
            United Food Bank
        </button>

        <br><br>

        <button onclick="alert('Donation request sent to Phoenix Rescue Mission!')">
            Phoenix Rescue Mission
        </button>
    `;
});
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
