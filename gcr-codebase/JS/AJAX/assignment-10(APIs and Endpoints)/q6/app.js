// Q6 - User Registration With Duplicate Check (Axios GET + POST)
// Author: Abhay Pratap Singh
//
// Note: the password is saved as plain text only because json-server is a
// practice fake API. A real backend would hash it and never send it back.

var API_URL = "http://localhost:3006/users";

var form = document.getElementById("register-form");
var banner = document.getElementById("banner");
var submitBtn = document.getElementById("submit-btn");
var userList = document.getElementById("user-list");

function showBanner(message, type) {
  banner.textContent = message;
  banner.className = "banner " + type;
  banner.hidden = false;
}

// the list only shows name + email, never the password
function addUserToList(user, isNew) {
  var item = document.createElement("li");
  if (isNew) {
    item.className = "new";
  }

  var name = document.createElement("strong");
  name.textContent = user.name;
  var email = document.createElement("span");
  email.textContent = user.email;

  item.append(name, email);
  userList.appendChild(item);
  document.getElementById("user-count").textContent = userList.children.length;
}

function loadUsers() {
  // GET /users - axios parses the JSON for me, the array is in response.data
  axios.get(API_URL)
    .then(function (response) {
      userList.innerHTML = "";
      response.data.forEach(function (user) {
        addUserToList(user, false);
      });
    })
    .catch(function () {
      showBanner("Could not load users. Is json-server running on port 3006?", "error");
    });
}

// basic checks before we even talk to the API
function validate(name, email, password) {
  if (!name) return "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Please enter a valid email address.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  // json-server matches ?email= exactly, so I store and search emails in lowercase
  // (otherwise "Riya@Example.com" would slip past the duplicate check)
  var email = document.getElementById("email").value.trim().toLowerCase();
  var password = document.getElementById("password").value;

  var problem = validate(name, email, password);
  if (problem) {
    showBanner(problem, "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Checking...";

  // step 1: GET /users?email=... to see if this email is already used
  axios.get(API_URL + "?email=" + encodeURIComponent(email))
    .then(function (response) {
      // step 2: found a match -> stop here
      if (response.data.length > 0) {
        showBanner("Email already registered.", "error");
        return;
      }

      // step 3: no match -> POST the new user (json-server gives it an id)
      submitBtn.textContent = "Registering...";
      return axios.post(API_URL, { name: name, email: email, password: password })
        .then(function (res) {
          showBanner("Registration successful! Welcome, " + res.data.name + ".", "success");
          addUserToList(res.data, true);
          form.reset();
        });
    })
    .catch(function (error) {
      // error.response exists when the server answered with an error code,
      // otherwise the server could not be reached at all
      var reason = error.response ? "HTTP " + error.response.status : "server not reachable";
      showBanner("Registration failed (" + reason + "). Please try again.", "error");
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Register";
    });
});

loadUsers();
