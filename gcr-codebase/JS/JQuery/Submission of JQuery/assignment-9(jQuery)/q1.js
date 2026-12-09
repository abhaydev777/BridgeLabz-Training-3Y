// Q1 - Welcome Page Greeting
// Author: Abhay Pratap Singh

$(document).ready(function () {
  // quotes that the "Change Greeting" button will cycle through
  var quotes = [
    "Small steps every day add up to big results.",
    "Don't watch the clock; do what it does. Keep going.",
    "Code, break it, fix it, learn. Repeat.",
    "Believe you can and you're halfway there.",
    "Done is better than perfect."
  ];

  // -1 means we are showing the time based greeting, not a quote
  var quoteIndex = -1;

  // pick the greeting based on the current hour (0 - 23)
  function getTimeGreeting() {
    var hour = new Date().getHours();

    if (hour < 12) {
      return "Good Morning!";
    } else if (hour < 17) {
      return "Good Afternoon!";
    }
    return "Good Evening!";
  }

  function showTimeGreeting() {
    // .text() sets the text inside the h2 (safe, no HTML parsing)
    $("#greeting").text(getTimeGreeting());
    $("#sub-text").text("Welcome to my jQuery assignment page.");
  }

  // 1. set the greeting as soon as the DOM is ready
  showTimeGreeting();

  // 2. every click moves to the next quote, after the last quote we go back to the greeting
  $("#change-greeting").on("click", function () {
    quoteIndex++;

    if (quoteIndex >= quotes.length) {
      quoteIndex = -1;
      showTimeGreeting();
      return;
    }

    $("#greeting").text(quotes[quoteIndex]);
    $("#sub-text").text("Quote " + (quoteIndex + 1) + " of " + quotes.length);
  });

  // 3. fadeToggle hides it if visible and shows it if hidden
  $("#toggle-welcome").on("click", function () {
    $("#welcome-box").fadeToggle(400);
  });

  // 4. clicking the heading shows whatever text is in it right now
  $("#greeting").on("click", function () {
    alert("Current greeting: " + $(this).text());
  });
});
