// Q5 - College Timetable Viewer (fetch + dynamic rendering)
// Author: Abhay Pratap Singh

var API_URL = "http://localhost:3005/timetable";

var daySelect = document.getElementById("day");
var lecturesBox = document.getElementById("lectures");
var emptyMsg = document.getElementById("empty");
var errorBox = document.getElementById("error");
var loading = document.getElementById("loading");
var countBadge = document.getElementById("lecture-count");

// every load gets a number, so if the user changes the day quickly
// only the latest response is allowed to update the page
var latestRequest = 0;

function lectureCard(lecture) {
  var card = document.createElement("article");
  card.className = "lecture";

  var time = document.createElement("time");
  time.textContent = lecture.time;

  var info = document.createElement("div");
  var subject = document.createElement("h3");
  subject.textContent = lecture.subject;
  var faculty = document.createElement("p");
  faculty.textContent = lecture.faculty;
  info.append(subject, faculty);

  card.append(time, info);
  return card;
}

function loadDay(day) {
  var requestNo = ++latestRequest;

  document.getElementById("day-heading").textContent = day;
  countBadge.textContent = "";
  lecturesBox.innerHTML = "";
  emptyMsg.hidden = true;
  errorBox.hidden = true;
  loading.hidden = false;

  // GET /timetable?day=Monday  (json-server filters on the "day" field)
  // sorted by time with _sort so the lectures show in order
  fetch(API_URL + "?day=" + encodeURIComponent(day) + "&_sort=time")
    .then(function (res) {
      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }
      return res.json();
    })
    .then(function (lectures) {
      if (requestNo !== latestRequest) {
        return; // an older request finished late, ignore it
      }

      if (lectures.length === 0) {
        emptyMsg.hidden = false;
        countBadge.textContent = "0 lectures";
        return;
      }

      lectures.forEach(function (lecture) {
        lecturesBox.appendChild(lectureCard(lecture));
      });
      countBadge.textContent = lectures.length + (lectures.length === 1 ? " lecture" : " lectures");
    })
    .catch(function (error) {
      if (requestNo !== latestRequest) {
        return;
      }
      errorBox.textContent = "Could not load the timetable (" + error.message + "). Is json-server running on port 3005?";
      errorBox.hidden = false;
    })
    .finally(function () {
      if (requestNo === latestRequest) {
        loading.hidden = true;
      }
    });
}

daySelect.addEventListener("change", function () {
  loadDay(daySelect.value);
});

// start on today's day if it's Mon-Sat, otherwise Monday
var todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
if (Array.from(daySelect.options).some(function (o) { return o.value === todayName; })) {
  daySelect.value = todayName;
}

loadDay(daySelect.value);
