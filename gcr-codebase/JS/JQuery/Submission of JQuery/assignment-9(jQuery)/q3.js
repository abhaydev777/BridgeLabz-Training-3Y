// Q3 - Interactive FAQ
// Author: Abhay Pratap Singh

$(document).ready(function () {
  // click and dblclick both fire on the same element, and a double click
  // also sends two single clicks first. So I delay the single click a little
  // and cancel it if a double click comes in.
  var clickTimer = null;

  // 1. single click - slideToggle the answer right after this question
  $(".faq-question").on("click", function () {
    var $question = $(this);

    clearTimeout(clickTimer);
    clickTimer = setTimeout(function () {
      // .next() is the .faq-answer div sitting right after the question
      $question.next(".faq-answer").slideToggle(250);
    }, 220);
  });

  // 3. double click on any question closes every answer
  $(".faq-question").dblclick(function () {
    clearTimeout(clickTimer);
    $(".faq-answer").slideUp(250);
  });

  // 2. hover changes the question colour (class handles the actual colour)
  $(".faq-question").hover(
    function () {
      $(this).addClass("hovered");
    },
    function () {
      $(this).removeClass("hovered");
    }
  );

  // 4. focusing the note input highlights the whole FAQ item
  // .closest() goes up from the input to its .faq-item container
  $(".faq-note").focus(function () {
    $(this).closest(".faq-item").css({
      "background-color": "#eff6ff",
      "border-color": "#2563eb"
    });
  });

  // 5. blur puts the colours back (empty string removes the inline style)
  $(".faq-note").blur(function () {
    $(this).closest(".faq-item").css({
      "background-color": "",
      "border-color": ""
    });
  });
});
