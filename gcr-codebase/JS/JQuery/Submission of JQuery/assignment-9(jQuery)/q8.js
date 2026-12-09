// Q8 - Dynamic Blog Posts (Admin Panel)
// Author: Abhay Pratap Singh

$(document).ready(function () {
  var $feed = $("#post-feed");

  // sample posts used by the "Add New Post" button, it loops through them
  var samplePosts = [
    { title: "Arrow Functions vs Normal Functions", body: "How 'this' behaves differently in JavaScript arrow functions.", category: "JavaScript", tags: "functions,es6" },
    { title: "Chaining Methods in jQuery", body: "Why jQuery methods return the same object and how chaining keeps code short.", category: "jQuery", tags: "chaining,dom" },
    { title: "Flexbox Cheat Sheet", body: "justify-content, align-items and gap with small CSS demos.", category: "CSS", tags: "layout,flexbox" },
    { title: "Fetch API Basics", body: "Making network requests in JavaScript with fetch and async/await.", category: "JavaScript", tags: "async,api" }
  ];
  var sampleIndex = 0;
  var featuredCount = 0;

  function today() {
    return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  // builds one post element. .text() is used for the content so it stays plain text
  function buildPost(data, extraClass) {
    var $post = $('<article class="blog-post"><h3></h3><p class="meta"></p><p class="body"></p></article>');

    $post.attr("data-category", data.category).attr("data-tags", data.tags);
    $post.find("h3").text(data.title);
    $post.find(".meta").text("By Abhay · " + today());
    $post.find(".body").text(data.body);

    if (extraClass) {
      $post.addClass(extraClass);
    }
    return $post;
  }

  function updateCount() {
    var n = $(".blog-post").length;
    $("#post-count").text(n + (n === 1 ? " post" : " posts"));
  }

  // after the feed changes, re-run the keyword highlight so new posts are checked too
  function refresh() {
    updateCount();
    applyKeyword(currentKeyword);
  }

  // 1. append -> new post at the bottom of the feed
  $("#add-post").on("click", function () {
    var data = samplePosts[sampleIndex % samplePosts.length];
    sampleIndex++;

    var $post = buildPost(data, "new-post").hide();
    $feed.append($post);
    $post.fadeIn(300);
    refresh();
  });

  // 2. prepend -> featured post at the very top
  $("#add-featured").on("click", function () {
    featuredCount++;

    var $post = buildPost({
      title: "Editor's Pick #" + featuredCount + ": Learning jQuery the Right Way",
      body: "Our top recommended read this week, covering selectors, traversal and effects.",
      category: "jQuery",
      tags: "featured,guide"
    }, "featured").hide();

    $feed.prepend($post);
    $post.slideDown(300);
    refresh();
  });

  // 3. remove the last post
  $("#remove-last").on("click", function () {
    var $last = $(".blog-post").last();

    if ($last.length === 0) {
      alert("There are no posts left to remove.");
      return;
    }

    // the tag rows sit outside the article (because of before/after),
    // so remove them too, otherwise they would be left floating
    $last.prev(".tag-before").remove();
    $last.next(".tag-after").remove();
    $last.remove();
    refresh();
  });

  // 4. add tags using .before() and .after()
  $("#add-tags").on("click", function () {
    // clear old tag rows first so clicking twice doesn't duplicate them
    $(".tag-before, .tag-after").remove();

    $(".blog-post").each(function () {
      var $post = $(this);
      var category = $post.attr("data-category") || "General";
      var tags = ($post.attr("data-tags") || "").split(",");

      // category badge goes BEFORE the post
      var $before = $('<div class="tag-before"></div>');
      $before.append($('<span class="tag category"></span>').text(category));
      $post.before($before);

      // tag badges go AFTER the post
      var $after = $('<div class="tag-after"></div>');
      $.each(tags, function (i, tag) {
        if ($.trim(tag) !== "") {
          $after.append($('<span class="tag"></span>').text("#" + $.trim(tag)));
        }
      });
      $post.after($after);
    });
  });

  // 5. keyword highlight
  var currentKeyword = "";

  function applyKeyword(keyword) {
    currentKeyword = keyword;
    var $posts = $(".blog-post");

    $posts.removeClass("keyword-match keyword-dim");

    if (keyword === "") {
      return;
    }

    var lower = keyword.toLowerCase();

    $posts.each(function () {
      var text = ($(this).text() + " " + ($(this).attr("data-category") || "")).toLowerCase();

      if (text.indexOf(lower) !== -1) {
        $(this).addClass("keyword-match");
      } else {
        $(this).addClass("keyword-dim");
      }
    });
  }

  $(".keyword-btn").on("click", function () {
    var keyword = $(this).data("keyword");
    $("#keyword").val(keyword);
    applyKeyword(keyword);
  });

  $("#keyword").on("keyup", function () {
    applyKeyword($.trim($(this).val()));
  });

  updateCount();
});
