let cart = [];

function updateCart() {
    const cartList = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");

    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
            ${item.name} - ${item.price}
            <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">X</button>
        `;
        cartList.appendChild(li);
    });

    cartCount.innerText = cart.length;
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// ✅ TO‘G‘RI CLICK EVENT
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", function () {
        const name = this.dataset.name;
        const price = this.dataset.price;

        addToCart(name, price);
    });
});



document.addEventListener("DOMContentLoaded", function () {

    let cart = [];

    function updateCart() {
        const cartList = document.getElementById("cartItems");
        const cartCount = document.getElementById("cartCount");

        cartList.innerHTML = "";

        cart.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "list-group-item d-flex justify-content-between align-items-center";
            li.innerHTML = `
                ${item.name} - ${item.price}
                <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">X</button>
            `;
            cartList.appendChild(li);
        });

        cartCount.innerText = cart.length;
    }

    function addToCart(name, price) {
        cart.push({ name, price });
        updateCart();
    }

    function removeItem(index) {
        cart.splice(index, 1);
        updateCart();
    }

    // global qilish shart (MUHIM!)
    window.removeItem = removeItem;

    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", function () {
            const name = this.dataset.name;
            const price = this.dataset.price;

            addToCart(name, price);
        });
    });

});





function updateCart() {
    const cartList = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");

    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
            ${item.name} - ${item.price}
            <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">X</button>
        `;
        cartList.appendChild(li);
    });

    cartCount.innerText = cart.length;
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Card tugmalarini ulash
document.querySelectorAll(".btn-warning").forEach(btn => {
    btn.addEventListener("click", function () {
        const card = this.closest(".card");
        const name = card.querySelector("h5").innerText;
        const price = card.querySelector("h4").innerText;

        addToCart(name, price);
    });
});