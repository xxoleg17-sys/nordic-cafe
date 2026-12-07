
const button = document.querySelector(".main-button");
const themeButton = document.querySelector("#themeButton");

button.addEventListener("click", function() {
    alert("Enjoy your visit! Welcome to our menu ☕");
});

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");
});

// Shopping cart
let cart = [];

const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const clearCartButton = document.querySelector("#clear-cart");
const checkoutButton = document.querySelector("#checkout");

const addButtons = document.querySelectorAll(".add-to-cart");

// Add products
addButtons.forEach(function(addButton) {
    addButton.addEventListener("click", function() {
        const name = addButton.dataset.name;
        const price = Number(addButton.dataset.price);

        const existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
    });
});

// Update cart
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {
        const product = document.createElement("div");

        product.textContent =
            item.name + " — " +
            (item.price * item.quantity) + " NOK ";

        const minusButton = document.createElement("button");
        minusButton.textContent = "−";

        minusButton.addEventListener("click", function() {
            item.quantity--;

            if (item.quantity <= 0) {
                cart.splice(index, 1);
            }

            updateCart();
        });

        const quantityText = document.createElement("span");
        quantityText.textContent = " × " + item.quantity + " ";

        const plusButton = document.createElement("button");
        plusButton.textContent = "+";

        plusButton.addEventListener("click", function() {
            item.quantity++;
            updateCart();
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            cart.splice(index, 1);
            updateCart();
        });

        product.appendChild(minusButton);
        product.appendChild(quantityText);
        product.appendChild(plusButton);
        product.appendChild(removeButton);

        cartItems.appendChild(product);

        total += item.price * item.quantity;
    });

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty";
    }

    cartTotal.textContent = total;
}

// Clear cart
clearCartButton.addEventListener("click", function() {
    cart = [];
    updateCart();
});

// Create order modal
const modal = document.createElement("div");
modal.className = "order-modal";

modal.innerHTML = `
    <div class="order-modal-content">
        <h2>Confirm your order?</h2>
        <div class="order-summary"></div>
        <p class="order-total"></p>
        <div class="order-modal-buttons">
            <button class="confirm-order">Place Order</button>
            <button class="cancel-order">Cancel</button>
        </div>
    </div>
`;

document.body.appendChild(modal);

// Open checkout window
checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const content = modal.querySelector(".order-modal-content");

    content.innerHTML = `
        <h2>Confirm your order?</h2>
        <div class="order-summary"></div>
        <p class="order-total"></p>
        <div class="order-modal-buttons">
            <button class="confirm-order">Place Order</button>
            <button class="cancel-order">Cancel</button>
        </div>
    `;

    const summary = modal.querySelector(".order-summary");
    const orderTotal = modal.querySelector(".order-total");

    summary.innerHTML = "";

    cart.forEach(function(item) {
        const line = document.createElement("p");

        line.textContent =
            item.name + " × " + item.quantity +
            " — " + (item.price * item.quantity) + " NOK";

        summary.appendChild(line);
    });

    orderTotal.textContent =
        "Total: " + cartTotal.textContent + " NOK";

    modal.querySelector(".cancel-order").addEventListener("click", function() {
        modal.classList.remove("active");
    });

    modal.querySelector(".confirm-order").addEventListener("click", function() {
        modal.querySelector(".order-modal-content").innerHTML = `
            <div class="success-icon">✓</div>
            <h2>Thank you for your order!</h2>
            <p>Your order has been placed successfully.</p>
            <button class="success-close">Great</button>
        `;

        cart = [];
        updateCart();

        modal.querySelector(".success-close").addEventListener("click", function() {
            modal.classList.remove("active");
        });
    });

    modal.classList.add("active");
});

// Close modal when clicking outside
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.classList.remove("active");
    }
});
