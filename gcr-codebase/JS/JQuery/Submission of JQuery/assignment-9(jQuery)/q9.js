// Q9 - Multi-jQuery Widgets with jQuery.noConflict()
// Author: Abhay Pratap Singh
//
// q9.html loads jQuery 1.12.4 -> saved as jq1, then jQuery 3.7.1 -> saved as jq3.
// Both used noConflict(true), so after that $ and jQuery are NOT defined globally.
// Inside each ready callback I take "$" as a parameter, so $ only means
// that one version inside that function.

// ---------- jq1 (1.12.4): carousel + active widget ----------
jq1(function ($) {
  // 5. version badge for jq1 (.fn.jquery holds the version string)
  $("#jq1-version").text($.fn.jquery);

  // 1. carousel slider (auto + manual)
  var $slides = $(".carousel .slide");
  var current = 0;
  var timer = null;

  function showSlide(index) {
    // wrap around at both ends
    var next = (index + $slides.length) % $slides.length;
    if (next === current) {
      return;
    }

    // css display flex is needed for centering, so I use fadeOut + css instead of fadeIn
    $slides.eq(current).stop(true, true).fadeOut(300);
    $slides.eq(next).stop(true, true).css("display", "flex").hide().fadeIn(300, function () {
      $(this).css("display", "flex");
    });

    current = next;
    $("#slide-count").text((current + 1) + " / " + $slides.length);
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(function () {
      showSlide(current + 1);
    }, 3000);
  }

  $("#next-slide").on("click", function (e) {
    e.stopPropagation();
    showSlide(current + 1);
    startAuto(); // restart the timer so it doesn't jump right after a manual click
  });

  $("#prev-slide").on("click", function (e) {
    e.stopPropagation();
    showSlide(current - 1);
    startAuto();
  });

  startAuto();

  // 3. highlight whichever widget was clicked last
  $(".widget").on("click", function () {
    $(".widget").removeClass("active-widget");
    $(this).addClass("active-widget");
  });
});

// ---------- jq3 (3.7.1): modal + tooltips ----------
jq3(function ($) {
  // 5. version badge for jq3
  $("#jq3-version").text($.fn.jquery);

  // proof that the global $ was released by noConflict(true)
  var dollarFree = typeof window.$ === "undefined" && typeof window.jQuery === "undefined";
  $("#dollar-status").text(dollarFree ? "$ / jQuery: released (no conflict)" : "$ still in use");

  // 2. notification modal
  var $modal = $("#modal");

  function closeModal() {
    $modal.fadeOut(200);
  }

  $(".open-modal").on("click", function () {
    $("#modal-title").text($(this).data("title"));
    $("#modal-message").text($(this).data("message"));
    $modal.css("display", "flex").hide().fadeIn(200);
    $("#close-modal").trigger("focus");
  });

  $("#close-modal").on("click", closeModal);

  // clicking the dark background (but not the box itself) also closes it
  $modal.on("click", function (e) {
    if (e.target === this) {
      closeModal();
    }
  });

  // Escape key closes it too
  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $modal.is(":visible")) {
      closeModal();
    }
  });

  // 4. tooltips on hover
  var $tip = $('<div class="tooltip"></div>').hide().appendTo("body");

  $(".tip-target")
    .on("mouseenter", function () {
      var $el = $(this);
      var offset = $el.offset();

      $tip.text($el.data("tip")).css({
        top: offset.top + $el.outerHeight() + 8,
        left: offset.left
      }).stop(true, true).fadeIn(150);
    })
    .on("mouseleave", function () {
      $tip.stop(true, true).fadeOut(100);
    });
});
