document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("admissionForm");
  var message = document.getElementById("formMessage");

  if (!form || !message) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var nameInput = document.getElementById("studentName");
    var courseInput = document.getElementById("courseInput");

    var studentName = nameInput ? nameInput.value.trim() : "";
    var course = courseInput ? courseInput.value.trim() : "";

    message.textContent =
      "Inquiry submitted for " +
      studentName +
      " (" +
      course +
      "). Our admissions office will contact you soon.";
    message.hidden = false;
    form.reset();
  });
});
