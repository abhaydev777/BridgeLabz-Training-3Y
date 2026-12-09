// Q7 - Search Courses
// Author: Abhay Pratap Singh

$(document).ready(function () {
  var $courses = $(".course");
  var total = $courses.length;

  // save the original plain text of every searchable element once,
  // so I can always rebuild it cleanly (with or without <mark> tags)
  $(".searchable").each(function () {
    $(this).data("original", $(this).text());
  });

  // turns a string into safe HTML text (so "<" in a title can't break anything)
  function escapeHtml(str) {
    return $("<div>").text(str).html();
  }

  // the search text goes into a RegExp, so characters like . + ( need escaping
  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // wraps every match of the query inside <mark class="hl">
  function highlight($el, query) {
    var original = $el.data("original");

    if (query === "") {
      $el.text(original);
      return;
    }

    var regex = new RegExp("(" + escapeRegex(query) + ")", "gi");
    // split keeps the matched parts (because of the brackets in the regex),
    // then each part is escaped and only the matching ones get wrapped
    var parts = original.split(regex);
    var html = $.map(parts, function (part) {
      if (part.toLowerCase() === query.toLowerCase()) {
        return '<mark class="hl">' + escapeHtml(part) + "</mark>";
      }
      return escapeHtml(part);
    }).join("");

    $el.html(html);
  }

  function updateCount(shown) {
    $("#match-count").text("Showing " + shown + " of " + total + " courses");
    // show the "no results" message only when nothing matches
    $("#no-results").toggle(shown === 0);
  }

  function runSearch() {
    var query = $.trim($("#course-search").val());
    var lowerQuery = query.toLowerCase();
    var shown = 0;

    $courses.each(function () {
      var $course = $(this);
      var text = $course.find(".searchable").map(function () {
        return $(this).data("original");
      }).get().join(" ").toLowerCase();

      var isMatch = lowerQuery === "" || text.indexOf(lowerQuery) !== -1;

      // 2. highlight matched words inside title + description
      $course.find(".searchable").each(function () {
        highlight($(this), isMatch ? query : "");
      });

      // 3. show matching courses, hide the rest
      $course.toggle(isMatch);

      if (isMatch) {
        shown++;
      }
    });

    // 4. live counter
    updateCount(shown);
  }

  // 1. filter on every keyup
  $("#course-search").keyup(runSearch);

  // the "x" in a search input fires "search" instead of keyup, handle that too
  $("#course-search").on("search", runSearch);

  // 5. clear everything
  $("#clear-search").on("click", function () {
    $("#course-search").val("").focus();
    runSearch();
  });

  updateCount(total);
});
