// =======================================
// PROMISES WITH THEN/CATCH
// =======================================

function simulateAsyncOperation() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Async operation completed!");
        }, 2000);
    });
}

console.log("Start");

simulateAsyncOperation()
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });

console.log("End");

// =======================================
// FETCH CAT BREEDS
// =======================================

async function fetchCatBreeds() {
    try {
        const response = await fetch("https://catfact.ninja/breeds");

        if (!response.ok) {
            throw new Error("Failed to fetch breeds");
        }

        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Breed Fetch Error:", error);
    }
}

fetchCatBreeds().then((data) => console.log(data));

// =======================================
// DISPLAY CAT FACTS
// =======================================

async function displayCatFacts() {
    const factCount = document.getElementById("factCount").value;
    const factsContainer = document.getElementById("factsContainer");

    factsContainer.innerHTML = "<p>Loading facts...</p>";

    try {
        const response = await fetch(
            `https://catfact.ninja/facts?limit=${factCount}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch facts");
        }

        const data = await response.json();

        factsContainer.innerHTML = "";

        data.data.forEach((factObj, index) => {
            const factElement = document.createElement("div");

            factElement.classList.add("fact");

            factElement.innerHTML =
                `<strong>Fact ${index + 1}:</strong> ${factObj.fact}`;

            factsContainer.appendChild(factElement);
        });

    } catch (error) {
        factsContainer.innerHTML =
            `<p style="color:red;">Error: ${error.message}</p>`;
    }
}

// =======================================
// DESTRUCTURING ASSIGNMENT
// =======================================

const samuraiPizzaCats = {
    leader: "Speedy Cerviche",
    members: 3,
    base: {
        location: "Little Tokyo",
        name: "Pizza Cat Restaurant",
    },
    catchphrase: "It's cheese time!",
};

const {
    leader,
    base: { location }
} = samuraiPizzaCats;

console.log("Leader:", leader);
console.log("Location:", location);