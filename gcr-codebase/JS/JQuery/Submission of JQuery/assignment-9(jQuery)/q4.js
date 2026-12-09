// Q4 - Special Offer Banner
// Author: Abhay Pratap Singh

$(document).ready(function () {
  // returns the banner that is chosen in the dropdown
  // attribute selector: .banner whose data-id matches the select value
  function targetBanner() {
    var id = $("#target-banner").val();
    return $('#banner-list .banner[data-id="' + id + '"]');
  }

  // 1. hide only the selected banner
  $("#btn-hide").on("click", function () {
    targetBanner().hide();
  });

  // 2. show brings back every banner that was hidden
  $("#btn-show").on("click", function () {
    $("#banner-list .banner").show();
  });

  // 3. slide effects
  $("#btn-slide-up").on("click", function () {
    targetBanner().slideUp(400);
  });

  $("#btn-slide-down").on("click", function () {
    targetBanner().slideDown(400);
  });

  $("#btn-slide-toggle").on("click", function () {
    targetBanner().slideToggle(400);
  });

  // 4. fade effects (fadeIn only works if the element is currently hidden)
  $("#btn-fade-out").on("click", function () {
    targetBanner().fadeOut(600);
  });

  $("#btn-fade-in").on("click", function () {
    targetBanner().fadeIn(600);
  });

  // 5. automatic rotator
  // I copy the 5 banners into the rotator using .clone() so the
  // effect controls above and the rotator don't mess with each other
  $("#banner-list .banner").clone().appendTo("#rotator");

  var $slides = $("#rotator .banner");
  var current = 0;
  var rotatorId = null;

  function nextSlide() {
    var next = (current + 1) % $slides.length;

    // fade the old one out, and only after that fade the new one in
    $slides.eq(current).fadeOut(500, function () {
      $slides.eq(next).fadeIn(500);
    });

    current = next;
    $("#rotator-count").text("Offer " + (current + 1) + " of " + $slides.length);
  }

  function startRotator() {
    rotatorId = setInterval(nextSlide, 5000);
  }

  startRotator();

  // small extra: pause / resume the rotator
  $("#pause-rotator").on("click", function () {
    if (rotatorId) {
      clearInterval(rotatorId);
      rotatorId = null;
      $(this).text("Resume");
    } else {
      startRotator();
      $(this).text("Pause");
    }
  });
});
