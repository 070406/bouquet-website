// =========================
// script.js
// =========================

// POPUPS

const openLogin = document.getElementById("openLogin");
const openRegister = document.getElementById("openRegister");

const loginPopup = document.getElementById("loginPopup");
const registerPopup = document.getElementById("registerPopup");

const closeLogin = document.getElementById("closeLogin");
const closeRegister = document.getElementById("closeRegister");

openLogin.onclick = () => {
    loginPopup.style.display = "flex";
};

openRegister.onclick = () => {
    registerPopup.style.display = "flex";
};

closeLogin.onclick = () => {
    loginPopup.style.display = "none";
};

closeRegister.onclick = () => {
    registerPopup.style.display = "none";
};


// REGISTER

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
    document.getElementById("registerName").value;

    const email =
    document.getElementById("registerEmail").value;

    const password =
    document.getElementById("registerPassword").value;

    const role =
    document.getElementById("userRole").value;

    let users =
    JSON.parse(localStorage.getItem("users")) || [];

    const userExists =
    users.find(user => user.email === email);

    if(userExists){

        alert("User already exists!");
        return;
    }

    const newUser = {
        name,
        email,
        password,
        role
    };

    users.push(newUser);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Registration Successful 🌸");

    registerForm.reset();

    registerPopup.style.display = "none";
});


// LOGIN

const loginForm = document.getElementById("loginForm");

let currentUser = null;

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const email =
    document.getElementById("loginEmail").value;

    const password =
    document.getElementById("loginPassword").value;

    let users =
    JSON.parse(localStorage.getItem("users")) || [];

    const foundUser =
    users.find(user =>
        user.email === email &&
        user.password === password
    );

    if(foundUser){

        currentUser = foundUser;

        alert("Login Successful 💖");

        document.getElementById(
            "landingPage"
        ).style.display = "none";

        document.getElementById(
            "mainWebsite"
        ).style.display = "block";

        loginPopup.style.display = "none";

        if(currentUser.role === "seller"){

            document.getElementById(
                "sellerPanel"
            ).style.display = "block";
        }

        loadProducts();
    }

    else{

        alert("Invalid Email or Password");
    }

    loginForm.reset();
});


// PRODUCTS

let products =
JSON.parse(localStorage.getItem("products")) || [

    {
        name:"Pink Rose Bouquet",
        price:799,
        image:"https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?q=80&w=800"
    },

    {
        name:"Tulip Bouquet",
        price:999,
        image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800"
    }
];

const productsContainer =
document.getElementById("productsContainer");

function loadProducts(){

    productsContainer.innerHTML = "";

    products.forEach((product,index) => {

        const card =
        document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button class="cartButton">
                Add to Cart
            </button>

            ${
                currentUser.role === "seller"
                ?
                `
                <button class="deleteBtn">
                    Delete
                </button>
                `
                :
                ""
            }

        `;

        const cartBtn =
        card.querySelector(".cartButton");

        cartBtn.addEventListener("click", () => {

            addToCart(index);
        });

        const deleteBtn =
        card.querySelector(".deleteBtn");

        if(deleteBtn){

            deleteBtn.addEventListener("click", () => {

                deleteProduct(index);
            });
        }

        productsContainer.appendChild(card);
    });
}


// ADD PRODUCT

const addProductForm =
document.getElementById("addProductForm");

addProductForm.addEventListener(
    "submit",
    function(e){

    e.preventDefault();

    const name =
    document.getElementById("productName").value;

    const price =
    document.getElementById("productPrice").value;

    const image =
    document.getElementById("productImage").value;

    const product = {

        name,
        price,
        image
    };

    products.push(product);

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

    loadProducts();

    alert("Product Added 🌸");

    addProductForm.reset();
});


// DELETE PRODUCT

function deleteProduct(index){

    products.splice(index,1);

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

    loadProducts();
}


// CART

let cart = [];

const cartItems =
document.getElementById("cartItems");

const totalPrice =
document.getElementById("totalPrice");

function addToCart(index){

    if(currentUser.role !== "buyer"){

        alert("Only buyers can buy!");
        return;
    }

    cart.push(products[index]);

    updateCart();

    alert("Added To Cart 💖");
}

function updateCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += Number(item.price);

        cartItems.innerHTML += `

            <div class="cart-item">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

            </div>

        `;
    });

    totalPrice.innerText =
    "Total: ₹" + total;
}


// PAYMENT

const payBtn =
document.getElementById("payBtn");

payBtn.addEventListener("click", () => {

    if(cart.length === 0){

        alert("Cart is empty!");
        return;
    }

    alert("Payment Successful 💳✨");

    cart = [];

    updateCart();
});