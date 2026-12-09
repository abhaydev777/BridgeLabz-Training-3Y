// Q6 - Event Subscription Panel
// Author: Abhay Pratap Singh

$(document).ready(function () {
  var $list = $("#topic-list");

  // 5. puts a small message at the top of the toast area, removes it after 2.5s
  function showToast(message, type) {
    // build the element first and use .text() so user input can't inject HTML
    var $toast = $("<div>").addClass("toast").text(message);
    if (type) {
      $toast.addClass(type);
    }

    // .prepend() so the newest message is always on top
    $("#toast-area").prepend($toast);

    setTimeout(function () {
      $toast.fadeOut(400, function () {
        $(this).remove();
      });
    }, 2500);
  }

  function topicName($topic) {
    return $topic.find(".topic-name").text();
  }

  // this one is a direct handler on each topic (not delegated)
  // clicking the topic name shows/hides its info line.
  // I use the namespace "click.info" so I can remove exactly this one later with .off()
  function bindInfoHandler($topic) {
    $topic.on("click.info", ".topic-name", function () {
      var $info = $topic.find(".topic-info");
      $info.text($topic.data("info")).slideToggle(200);
    });
  }

  // bind it on the 5 topics that are already in the HTML
  $list.children(".topic").each(function () {
    bindInfoHandler($(this));
  });

  // 1 + 2 + 4. event delegation:
  // the handler sits on the ul, and jQuery checks if the click came from
  // a matching button. That's why topics added later also work.
  // :not(.removed) means removed topics are ignored.

  // 1. subscribe
  $list.on("click", ".topic:not(.removed) .subscribe-btn", function () {
    var $topic = $(this).closest(".topic");

    if ($topic.hasClass("on")) {
      showToast("You are already subscribed to " + topicName($topic) + ".", "warn");
      return;
    }

    $topic.addClass("on").find(".status").text("On");
    showToast("Notifications ON for " + topicName($topic) + ".");
  });

  // 2. unsubscribe
  $list.on("click", ".topic:not(.removed) .unsubscribe-btn", function () {
    var $topic = $(this).closest(".topic");

    if (!$topic.hasClass("on")) {
      showToast(topicName($topic) + " is already off.", "warn");
      return;
    }

    $topic.removeClass("on").find(".status").text("Off");
    showToast("Notifications OFF for " + topicName($topic) + ".", "warn");
  });

  // 4. remove topic
  $list.on("click", ".topic:not(.removed) .remove-btn", function () {
    var $topic = $(this).closest(".topic");
    var name = topicName($topic);

    // .off() detaches the click.info handler that was bound on this topic,
    // so clicking its name does nothing anymore
    $topic.off("click.info");

    // mark it removed and disable its buttons so it can't be subscribed again
    $topic
      .removeClass("on")
      .addClass("removed")
      .find(".status").text("Removed");
    $topic.find("button").prop("disabled", true);

    showToast(name + " was removed. Its handlers are detached.", "error");

    // after a short delay take it out of the DOM completely
    setTimeout(function () {
      $topic.slideUp(300, function () {
        $(this).remove();
      });
    }, 1500);
  });

  // 3. add a new topic
  function addTopic() {
    var name = $.trim($("#new-topic").val());

    if (name === "") {
      showToast("Please type a topic name first.", "error");
      return;
    }

    // check for duplicates (case insensitive)
    var exists = false;
    $list.find(".topic:not(.removed) .topic-name").each(function () {
      if ($(this).text().toLowerCase() === name.toLowerCase()) {
        exists = true;
      }
    });

    if (exists) {
      showToast(name + " already exists.", "warn");
      return;
    }

    // same structure as the topics in the HTML, name is filled with .text() below
    var $topic = $(
      '<li class="topic">' +
        '<div><span class="topic-name"></span><span class="status">Off</span></div>' +
        '<div class="actions">' +
          '<button class="subscribe-btn">Subscribe</button>' +
          '<button class="unsubscribe-btn secondary">Unsubscribe</button>' +
          '<button class="remove-btn danger">Remove Topic</button>' +
        "</div>" +
        '<p class="topic-info"></p>' +
      "</li>"
    );

    $topic.find(".topic-name").text(name);
    $topic.data("info", "Custom topic added by you.");

    // .append() adds it at the end of the list
    $list.append($topic.hide());
    $topic.slideDown(200);
    bindInfoHandler($topic);

    $("#new-topic").val("").focus();
    showToast("Added new topic: " + name + ".");
  }

  $("#add-topic").on("click", addTopic);

  // pressing Enter in the input also adds the topic
  $("#new-topic").on("keyup", function (e) {
    if (e.key === "Enter") {
      addTopic();
    }
  });
});
