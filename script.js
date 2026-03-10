let products=[
{id:1,name:"iPhone",price:70000,category:"Electronics",image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
{id:2,name:"Laptop",price:80000,category:"Electronics",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
{id:3,name:"Shoes",price:4000,category:"Fashion",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:4,name:"T-Shirt",price:1000,category:"Fashion",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{id:5,name:"Headphones",price:3000,category:"Accessories",image:"https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"}
];

let cart=JSON.parse(localStorage.getItem("cart"))||[];
let currentUser=localStorage.getItem("currentUser");

function init(){
if(currentUser){showStore();}
else{document.getElementById("auth").style.display="block";}
updateCartCount();
filterProducts("All");
}
init();

function signup(){
let u=document.getElementById("signup-username").value;
let p=document.getElementById("signup-password").value;
if(u&&p){
localStorage.setItem("user_"+u,p);
alert("Signup successful");
}
}

function login(){
let u=document.getElementById("login-username").value;
let p=document.getElementById("login-password").value;
if(localStorage.getItem("user_"+u)===p){
localStorage.setItem("currentUser",u);
currentUser=u;
showStore();
}else alert("Invalid credentials");
}

function logout(){
localStorage.removeItem("currentUser");
location.reload();
}

function showStore(){
document.getElementById("auth").style.display="none";
document.getElementById("store").style.display="block";
document.getElementById("user-section").innerHTML=
"Welcome "+currentUser+" <button class='logout' onclick='logout()'>Logout</button>";
}

function filterProducts(cat){
let list=document.getElementById("product-list");
list.innerHTML="";
let filtered=cat==="All"?products:products.filter(p=>p.category===cat);
filtered.forEach(p=>{
list.innerHTML+=`
<div class="card">
<img src="${p.image}">
<h4>${p.name}</h4>
<p>₹${p.price}</p>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>`;
});
}

function addToCart(id){
let product=products.find(p=>p.id===id);
let existing=cart.find(item=>item.id===id);
if(existing){existing.qty++;}
else{cart.push({...product,qty:1});}
localStorage.setItem("cart",JSON.stringify(cart));
updateCartCount();
alert("Added to cart");
}

function updateCartCount(){
document.getElementById("cart-count").innerText=
cart.reduce((sum,item)=>sum+item.qty,0);
}

function openCart(){
document.getElementById("cartModal").style.display="flex";
displayCart();
}

function closeCart(){
document.getElementById("cartModal").style.display="none";
}

function displayCart(){
let items=document.getElementById("cart-items");
items.innerHTML="";
let total=0;
cart.forEach((item,index)=>{
total+=item.price*item.qty;
items.innerHTML+=`
<p>${item.name} x${item.qty} - ₹${item.price*item.qty}
<button onclick="removeItem(${index})">X</button></p>`;
});
document.getElementById("total").innerText=total;
}

function removeItem(i){
cart.splice(i,1);
localStorage.setItem("cart",JSON.stringify(cart));
displayCart();
updateCartCount();
}

function openPayment(){
closeCart();
document.getElementById("paymentModal").style.display="flex";
}

function closePayment(){
document.getElementById("paymentModal").style.display="none";
}

function processPayment(){
let card=document.getElementById("card").value;
let name=document.getElementById("name").value;
let cvv=document.getElementById("cvv").value;
if(card&&name&&cvv){
alert("Payment Successful (Simulated)");
cart=[];
localStorage.removeItem("cart");
updateCartCount();
closePayment();
}else alert("Fill all details");
}