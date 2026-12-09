// Q3 - Task Manager With Filters (jQuery AJAX + query params + PATCH)
// Author: Abhay Pratap Singh

$(function () {
  var API_URL = "http://localhost:3003/tasks";
  var bannerTimer = null;

  function showBanner(message, type) {
    clearTimeout(bannerTimer);
    $("#banner").attr("class", "banner " + type).text(message).prop("hidden", false);

    if (type === "success") {
      bannerTimer = setTimeout(function () {
        $("#banner").prop("hidden", true);
      }, 2000);
    }
  }

  // turns "priority=High" from the dropdown into { priority: "High" }
  // so jQuery can build the query string for me
  function filterToParams(value) {
    var params = {};
    if (value) {
      var parts = value.split("=");
      params[parts[0]] = parts[1];
    }
    return params;
  }

  function renderTasks(tasks) {
    var $list = $("#task-list").empty();
    $("#empty").prop("hidden", tasks.length > 0);

    $.each(tasks, function (i, task) {
      var checkboxId = "task-" + task.id;

      var $item = $('<li class="task"></li>')
        .toggleClass("completed", task.completed)
        .attr("data-id", task.id);

      var $checkbox = $('<input type="checkbox">')
        .attr("id", checkboxId)
        .prop("checked", task.completed);

      $item
        .append($checkbox)
        .append($("<label>").attr("for", checkboxId).text(task.title))
        .append($('<span class="priority"></span>').addClass(task.priority).text(task.priority));

      $list.append($item);
    });
  }

  // 1 + 2. GET the tasks, with the selected filter as query params
  function loadTasks() {
    var params = filterToParams($("#filter").val());
    var query = $.param(params);

    $("#last-url").text("GET " + API_URL + (query ? "?" + query : ""));
    $("#loading").prop("hidden", false);

    $.ajax({
      url: API_URL,
      method: "GET",
      data: params, // e.g. ?priority=High or ?completed=true
      dataType: "json"
    })
      .done(renderTasks)
      .fail(function () {
        $("#task-list").empty();
        $("#empty").prop("hidden", true);
        showBanner("Could not load tasks. Is json-server running on port 3003?", "error");
      })
      .always(function () {
        $("#loading").prop("hidden", true);
      });
  }

  // 2. reload whenever the dropdown changes
  $("#filter").on("change", loadTasks);

  // 3. checkbox -> PATCH /tasks/:id with the new completed value
  // delegated handler because the list is re-rendered on every load
  $("#task-list").on("change", 'input[type="checkbox"]', function () {
    var $checkbox = $(this);
    var $item = $checkbox.closest(".task");
    var id = $item.attr("data-id");
    var completed = $checkbox.prop("checked");

    $item.addClass("saving").toggleClass("completed", completed);
    $checkbox.prop("disabled", true);

    $.ajax({
      url: API_URL + "/" + id,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: completed }), // only send what changed
      dataType: "json"
    })
      .done(function (updated) {
        showBanner('"' + updated.title + '" marked as ' + (updated.completed ? "completed" : "not completed") + ".", "success");

        // under the "Completed" filter an unticked task no longer belongs in the list
        if ($("#filter").val() === "completed=true" && !updated.completed) {
          $item.fadeOut(250, function () {
            $(this).remove();
            $("#empty").prop("hidden", $("#task-list .task").length > 0);
          });
        }
      })
      .fail(function () {
        // put the checkbox back the way it was because the save didn't happen
        $checkbox.prop("checked", !completed);
        $item.toggleClass("completed", !completed);
        showBanner("Could not save the change. Please try again.", "error");
      })
      .always(function () {
        $item.removeClass("saving");
        $checkbox.prop("disabled", false);
      });
  });

  loadTasks();
});
