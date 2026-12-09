// Q2 - Employee Status Dashboard (XMLHttpRequest GET + PATCH)
// Author: Abhay Pratap Singh

var API_URL = "http://localhost:3002/employees";

var tableBody = document.getElementById("employee-body");
var banner = document.getElementById("banner");
var bannerTimer = null;

function showBanner(message, type) {
  banner.textContent = message;
  banner.className = "banner " + type;
  banner.hidden = false;

  // success messages go away by themselves, errors stay until the next action
  clearTimeout(bannerTimer);
  if (type === "success") {
    bannerTimer = setTimeout(function () {
      banner.hidden = true;
    }, 2500);
  }
}

// updates the badge + switch of one row to match the given status
function setRowStatus(row, status) {
  var badge = row.querySelector(".badge");
  var toggle = row.querySelector(".switch");
  var isActive = status === "active";

  row.dataset.status = status;
  badge.textContent = isActive ? "Active" : "Inactive";
  badge.className = "badge " + status;
  toggle.setAttribute("aria-checked", String(isActive));
  toggle.setAttribute("aria-label", "Set " + row.dataset.name + " to " + (isActive ? "inactive" : "active"));
}

function createRow(employee) {
  var row = document.createElement("tr");
  row.dataset.id = employee.id;
  row.dataset.name = employee.name;

  // textContent everywhere so names from the API are shown as plain text
  var nameCell = document.createElement("td");
  nameCell.textContent = employee.name;

  var roleCell = document.createElement("td");
  roleCell.className = "role";
  roleCell.textContent = employee.role;

  var statusCell = document.createElement("td");
  var badge = document.createElement("span");
  badge.className = "badge";
  statusCell.appendChild(badge);

  var toggleCell = document.createElement("td");
  var toggle = document.createElement("button");
  toggle.className = "switch";
  toggle.setAttribute("role", "switch");
  toggle.addEventListener("click", function () {
    toggleStatus(row);
  });
  toggleCell.appendChild(toggle);

  row.append(nameCell, roleCell, statusCell, toggleCell);
  setRowStatus(row, employee.status);
  return row;
}

// 1. GET all employees with XMLHttpRequest
function loadEmployees() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL);

  xhr.onload = function () {
    document.getElementById("loading").hidden = true;

    if (xhr.status < 200 || xhr.status >= 300) {
      showBanner("Could not load employees (HTTP " + xhr.status + ").", "error");
      return;
    }

    var employees = JSON.parse(xhr.responseText);
    tableBody.innerHTML = "";
    employees.forEach(function (employee) {
      tableBody.appendChild(createRow(employee));
    });
    document.getElementById("employee-table").hidden = false;
  };

  // onerror only fires for network problems (server down, CORS, etc.)
  xhr.onerror = function () {
    document.getElementById("loading").hidden = true;
    showBanner("Could not reach " + API_URL + ". Is json-server running on port 3002?", "error");
  };

  xhr.send();
}

// 3 + 4. optimistic update, then PATCH, and roll back if it fails
function toggleStatus(row) {
  var toggle = row.querySelector(".switch");
  var oldStatus = row.dataset.status;
  var newStatus = oldStatus === "active" ? "inactive" : "active";

  // optimistic: change the UI first, before the server answers
  setRowStatus(row, newStatus);
  toggle.disabled = true; // stop double clicks while this request is running
  row.classList.add("saving");

  // the test checkbox sends the PATCH to an id that doesn't exist -> 404
  var id = document.getElementById("simulate-fail").checked ? "does-not-exist" : row.dataset.id;

  var xhr = new XMLHttpRequest();
  xhr.open("PATCH", API_URL + "/" + id);
  xhr.setRequestHeader("Content-Type", "application/json");

  function finish() {
    toggle.disabled = false;
    row.classList.remove("saving");
  }

  function rollback(reason) {
    setRowStatus(row, oldStatus);
    showBanner("Could not update " + row.dataset.name + " (" + reason + "). Status was changed back to " + oldStatus + ".", "error");
  }

  xhr.onload = function () {
    finish();
    if (xhr.status >= 200 && xhr.status < 300) {
      showBanner(row.dataset.name + " is now " + newStatus + ".", "success");
    } else {
      rollback("HTTP " + xhr.status);
    }
  };

  xhr.onerror = function () {
    finish();
    rollback("network error");
  };

  // only the field that changed goes in the body - that's the point of PATCH
  xhr.send(JSON.stringify({ status: newStatus }));
}

loadEmployees();
