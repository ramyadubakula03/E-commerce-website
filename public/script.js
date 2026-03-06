let cart = [];
let total = 0;

/* Load Products */

fetch("/products")
.then(res => res.json())
.then(products => {

window.allProducts = products;
displayProducts(products);

});

function displayProducts(products){

const container = document.getElementById("products");

container.innerHTML = "";

products.forEach(product => {

const card = document.createElement("div");
card.className = "product";

card.innerHTML = `
<img src="${product.image}">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
<button onclick="addToCart('${product.name}', ${product.price})">
Add to Cart
</button>
`;

container.appendChild(card);

});

}

/* Add to Cart */

function addToCart(name, price){

cart.push({name, price});

updateCart();

}

/* Remove Item */

function removeItem(index){

cart.splice(index,1);

updateCart();

}

/* Update Cart */

function updateCart(){

const cartList = document.getElementById("cart");

cartList.innerHTML = "";

total = 0;

cart.forEach((item,index)=>{

total += item.price;

const li = document.createElement("li");

li.innerHTML = `
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">✖</button>
`;

cartList.appendChild(li);

});

/* Total Price */

document.getElementById("total").innerText = total;

/* Navbar Cart Count */

document.getElementById("count").innerText = cart.length;

}

/* Search Product */

function searchProduct(){

const search = document.getElementById("search").value.toLowerCase();

const filtered = allProducts.filter(p =>
p.name.toLowerCase().includes(search)
);

displayProducts(filtered);

}
function searchProducts(){

let input = document.getElementById("searchInput").value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(product => {

let name = product.getAttribute("data-name").toLowerCase();

if(name.includes(input)){
product.style.display = "block";
}
else{
product.style.display = "none";
}

});

}

function searchProducts() {

let input = document.getElementById("searchInput").value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(function(card){

let name = card.getAttribute("data-name").toLowerCase();

if(name.includes(input)){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

}
document.getElementById("searchInput").addEventListener("keypress", function(e){

if(e.key === "Enter"){

let input = document.getElementById("searchInput").value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(function(card){

let name = card.getAttribute("data-name").toLowerCase();

if(name.includes(input)){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

}

});