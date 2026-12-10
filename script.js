const themeButton = document.getElementById("theme");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }
});

const menu = document.getElementById("menu");
const badge = document.getElementById("badge");

let orderCount = 0;

menu.addEventListener("click", function(event) {
    if (event.target.classList.contains("add")) {

        orderCount++;

        badge.textContent = "Order: " + orderCount;

        const product = event.target.closest(".item");
        const productName = product.dataset.name;

        console.log(productName);
    }
});


const search = document.getElementById("search");
const items = document.querySelectorAll(".item");

search.addEventListener("input", function () {
    const searchText = search.value.toLowerCase();

    items.forEach(function (item) {
        const productName = item.dataset.name.toLowerCase();

        if (productName.includes(searchText)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
});






const form = document.getElementById("order-form");
const nameInput = document.getElementById("name");
const timeInput = document.getElementById("time");
const message = document.getElementById("msg");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = nameInput.value.trim();
    const pickupTime = timeInput.value;

    if (customerName === "") {
        message.textContent = "Please type your name";
        message.className = "error";
    } else {
        message.textContent =
            "Thanks, " + customerName +
            "! Pick up at " + pickupTime;

        message.className = "ok";
    }
});






