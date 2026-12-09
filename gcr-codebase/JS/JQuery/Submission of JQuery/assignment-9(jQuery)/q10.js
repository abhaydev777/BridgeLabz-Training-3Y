// Q10 - Registration Form Validation
// Author: Abhay Pratap Singh

$(document).ready(function () {
  // simple email pattern: something@something.something (no spaces)
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // read the already registered emails from the list on the right
  function getRegisteredEmails() {
    return $("#registered-list li").map(function () {
      return $.trim($(this).text()).toLowerCase();
    }).get();
  }

  // 5. mark a field as invalid: red border + error text under it
  function showError($field, message) {
    $field.css("border", "2px solid #dc2626");
    $("#" + $field.attr("id") + "-error").text(message);
  }

  // 5. field is fine again -> remove the inline border and the message
  function clearError($field) {
    $field.css("border", "");
    $("#" + $field.attr("id") + "-error").text("");
  }

  // 1. name must not be empty ($.trim removes spaces so "   " is also empty)
  function validateName() {
    var $name = $("#name");
    if ($.trim($name.val()) === "") {
      showError($name, "Name is required.");
      return false;
    }
    clearError($name);
    return true;
  }

  // 2. email: correct format AND not already registered
  function validateEmail() {
    var $email = $("#email");
    var value = $.trim($email.val()).toLowerCase();

    if (value === "") {
      showError($email, "Email is required.");
      return false;
    }

    if (!emailPattern.test(value)) {
      showError($email, "Please enter a valid email, e.g. name@example.com");
      return false;
    }

    // $.inArray returns -1 when the value is not in the array
    if ($.inArray(value, getRegisteredEmails()) !== -1) {
      showError($email, "This email is already registered.");
      return false;
    }

    clearError($email);
    return true;
  }

  // 3. password at least 8 characters
  function validatePassword() {
    var $password = $("#password");
    if ($password.val().length < 8) {
      showError($password, "Password must be at least 8 characters.");
      return false;
    }
    clearError($password);
    return true;
  }

  // re-check a field when the user leaves it, and while typing once it has an error
  $("#name").on("blur", validateName);
  $("#email").on("blur", validateEmail);
  $("#password").on("blur", validatePassword);

  $("#name, #email, #password").on("input", function () {
    $("#success-banner").slideUp(150);

    // only re-validate live if this field is currently showing an error
    if ($("#" + this.id + "-error").text() !== "") {
      if (this.id === "name") validateName();
      if (this.id === "email") validateEmail();
      if (this.id === "password") validatePassword();
    }
  });

  $("#register-form").on("submit", function (e) {
    e.preventDefault(); // no real server here, so don't reload the page

    // run all three so every error shows at once (not just the first one)
    var nameOk = validateName();
    var emailOk = validateEmail();
    var passwordOk = validatePassword();

    if (nameOk && emailOk && passwordOk) {
      var name = $.trim($("#name").val());
      var email = $.trim($("#email").val()).toLowerCase();

      // 4. green success banner
      $("#success-banner")
        .text("Registration successful! Welcome, " + name + ".")
        .slideDown(200);

      // add the new email to the registered list so the same one can't be used twice
      $("<li>").text(email).appendTo("#registered-list");

      this.reset();
    } else {
      $("#success-banner").hide();
      // put the cursor in the first field that has a problem
      $("#register-form input").filter(function () {
        return $("#" + this.id + "-error").text() !== "";
      }).first().focus();
    }
  });

  // reset button also clears the red borders and messages
  $("#reset-btn").on("click", function () {
    $("#name, #email, #password").each(function () {
      clearError($(this));
    });
    $("#success-banner").hide();
  });
});
