const form = document.getElementById("foodForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const food =
        document.getElementById("foodName").value;

    const quantity =
        document.getElementById("quantity").value;

    let category = "Other";

    const foodLower = food.toLowerCase();

    if (
        foodLower.includes("apple") ||
        foodLower.includes("banana") ||
        foodLower.includes("orange")
    ) {
        category = "Produce";
    }

    if (
        foodLower.includes("bread") ||
        foodLower.includes("bagel")
    ) {
        category = "Bakery";
    }

    if (
        foodLower.includes("chicken") ||
        foodLower.includes("beef")
    ) {
        category = "Protein";
    }

    document.getElementById("results").innerHTML = `
        <h2>Food Analysis</h2>

        <p><strong>Food:</strong> ${food}</p>

        <p><strong>Quantity:</strong> ${quantity}</p>

        <p><strong>AI Category:</strong> ${category}</p>

        <h2>Choose a Food Bank</h2>

        <div class="bank">
            <h3>St. Mary's Food Bank</h3>
            <button onclick="sendDonation('St. Mary\\'s Food Bank')">
                Send Donation
            </button>
        </div>

        <div class="bank">
            <h3>United Food Bank</h3>
            <button onclick="sendDonation('United Food Bank')">
                Send Donation
            </button>
        </div>

        <div class="bank">
            <h3>Phoenix Rescue Mission</h3>
            <button onclick="sendDonation('Phoenix Rescue Mission')">
                Send Donation
            </button>
        </div>
    `;
});

function sendDonation(foodBank) {

    alert(
        "Donation request sent to " +
        foodBank +
        "!"
    );
}
