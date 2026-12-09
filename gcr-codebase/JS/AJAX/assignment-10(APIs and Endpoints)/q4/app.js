// Q4 - Multi-API Dashboard (fetch + Promise.all)
// Author: Abhay Pratap Singh

var BASE_URL = "http://localhost:3004";

var cards = {
  users: document.getElementById("users-count"),
  orders: document.getElementById("orders-count"),
  products: document.getElementById("products-count")
};

var warning = document.getElementById("warning");
var reloadBtn = document.getElementById("reload");
var simulateFail = document.getElementById("simulate-fail");

// 1. put a shimmer skeleton in each card while we wait
function showSkeletons() {
  Object.keys(cards).forEach(function (key) {
    cards[key].className = "value";
    cards[key].innerHTML = '<span class="skeleton" aria-label="Loading"></span>';
  });
}

// fetch() only rejects on network errors, a 404 or 500 still "resolves".
// So I check res.ok myself and throw, which makes Promise.all reject too.
function getJson(url) {
  return fetch(url).then(function (res) {
    if (!res.ok) {
      throw new Error(url + " returned HTTP " + res.status);
    }
    return res.json();
  });
}

function showCount(card, value) {
  card.className = "value";
  card.textContent = value;
}

function showFailed() {
  Object.keys(cards).forEach(function (key) {
    cards[key].className = "value failed";
    cards[key].textContent = "Unavailable";
  });
}

function loadDashboard() {
  // the test checkbox points orders at an endpoint that doesn't exist (404)
  var ordersPath = simulateFail.checked ? "/orders-broken" : "/orders";
  document.getElementById("orders-source").textContent = ordersPath;

  warning.hidden = true;
  reloadBtn.disabled = true;
  showSkeletons();

  // 2. all three requests start at the same time, Promise.all waits for every one.
  // If ANY of them fails, the whole Promise.all goes to .catch()
  Promise.all([
    getJson(BASE_URL + "/users"),
    getJson(BASE_URL + ordersPath),
    getJson(BASE_URL + "/products")
  ])
    .then(function (results) {
      // results come back in the same order as the array above
      var users = results[0];
      var orders = results[1];
      var products = results[2];

      // 3. replace skeletons with the real counts
      showCount(cards.users, users.length);
      showCount(cards.orders, orders.length);
      showCount(cards.products, products.length);

      document.getElementById("loaded-at").textContent =
        "Last loaded at " + new Date().toLocaleTimeString();
    })
    .catch(function (error) {
      // 4. one failed endpoint = warning banner
      console.warn("Dashboard load failed:", error.message);
      showFailed();
      warning.hidden = false;
      document.getElementById("loaded-at").textContent = "";
    })
    .finally(function () {
      reloadBtn.disabled = false;
    });
}

reloadBtn.addEventListener("click", loadDashboard);
simulateFail.addEventListener("change", loadDashboard);

loadDashboard();
