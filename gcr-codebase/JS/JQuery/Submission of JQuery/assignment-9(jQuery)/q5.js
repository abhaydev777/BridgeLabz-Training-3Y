// Q5 - Team Members Directory (DOM traversal practice)
// Author: Abhay Pratap Singh

$(document).ready(function () {
  // structure of one department:
  // section.department
  //   div.dept-header (h2 + collapse button)
  //   div.manager
  //   ul.team > li.member > (div.employee + div.contact)

  // 1. manager click -> highlight their direct reports
  // .siblings('.team') gets the ul next to the manager, .find() digs into it
  $(".manager").on("click", function () {
    $(".employee").removeClass("report-highlight");
    $(this).siblings(".team").find(".employee").addClass("report-highlight");
  });

  // 2. hover on employee -> .next() is the contact div right after it
  $(".employee").hover(
    function () {
      $(this).next(".contact").stop(true, true).slideDown(150);
    },
    function () {
      $(this).next(".contact").stop(true, true).slideUp(150);
    }
  );

  // 3. department header click -> colour all direct members
  // .siblings('.team') is the ul, .children('.member') are only its direct li's
  $(".dept-header").on("click", function () {
    var $header = $(this);
    var $members = $header.siblings(".team").children(".member");

    // remember on/off with .data() so a second click removes the colour again
    var coloured = !$header.data("coloured");
    $header.data("coloured", coloured);

    $members.css("background-color", coloured ? "#dcfce7" : "");
  });

  // 4. random employee -> highlight them and their siblings in the same team
  $("#random-employee").on("click", function () {
    var $all = $(".member");
    var randomIndex = Math.floor(Math.random() * $all.length);
    var $picked = $all.eq(randomIndex);

    $(".employee").removeClass("random-pick sibling-highlight");

    $picked.children(".employee").addClass("random-pick");
    // .siblings() = the other li.member elements in the same ul
    $picked.siblings(".member").children(".employee").addClass("sibling-highlight");
  });

  $("#clear-highlights").on("click", function () {
    $(".employee").removeClass("report-highlight random-pick sibling-highlight");
    $(".member").css("background-color", "");
  });

  // 5. collapse / expand
  // button -> .parent() is .dept-header -> .parent() again is the section
  // then .find('.team') gets the list we want to toggle
  $(".collapse-btn").on("click", function (e) {
    // stop the click from also reaching the header (which colours members)
    e.stopPropagation();

    var $btn = $(this);
    var $team = $btn.parent().parent().find(".team");

    $team.slideToggle(250, function () {
      $btn.text($team.is(":visible") ? "Collapse" : "Expand");
    });
  });
});
