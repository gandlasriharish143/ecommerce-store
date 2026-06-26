let username = localStorage.getItem("username") || "Guest";
let role = localStorage.getItem("role") || "User";

document.getElementById("roleText").innerText =
"Logged in as: " + username + " (" + role + ")";

document.getElementById("roleText").innerText =
"Logged in as: " + role;
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    displayCart();
}

function displayCart() {
    let cartList = document.getElementById("cart");
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerHTML =
            item.name + " - ₹" + item.price +
            ` <button onclick="removeItem(${index})">Remove</button>`;

        cartList.appendChild(li);

        total += item.price;
    });

    document.getElementById("total").textContent =
        "Total: ₹" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

function checkout() {
    alert("Order Placed Successfully!");
}
if (role !== "Admin") {
    document.getElementById("adminPanel").style.display = "none";
}