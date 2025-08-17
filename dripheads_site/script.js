
// Simple cart using localStorage
const CART_KEY = "dripheads_cart_v1";

const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

function loadCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)||"[]"); }catch(e){ return [] } }
function saveCart(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartCount(); }
function updateCartCount(){
  const count = loadCart().reduce((n,i)=>n + (i.qty||1), 0);
  $$(".cart-pill").forEach(el => el.textContent = count);
}
function addToCart(item){
  const cart = loadCart();
  const existing = cart.find(i => i.id === item.id);
  if(existing){ existing.qty += item.qty||1; }
  else cart.push({...item, qty:item.qty||1});
  saveCart(cart);
  alert("Added to cart!");
}

// Render cart on checkout page
function renderCartTable(){
  const tableBody = $("#cart-body");
  const subtotalEl = $("#subtotal");
  if(!tableBody || !subtotalEl) return;
  const cart = loadCart();
  tableBody.innerHTML = "";
  let subtotal = 0;
  for(const i of cart){
    const row = document.createElement("tr");
    const total = i.price * i.qty;
    subtotal += total;
    row.innerHTML = `<td>${i.name}</td><td>$${i.price.toFixed(2)}</td><td>${i.qty}</td><td>$${total.toFixed(2)}</td>`;
    tableBody.appendChild(row);
  }
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", updateCartCount);
