document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("regForm");
  var errorBox = document.getElementById("errorBox");
  var successDialog = document.getElementById("successDialog");
  var closeDialogBtn = document.getElementById("closeDialogBtn");

  function showError(message, field) {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.hidden = false;
    }
    if (field) {
      field.classList.add("invalid");
      field.focus();
    }
  }

  function clearErrors() {
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = "";
    }
    var fields = form ? form.querySelectorAll(".invalid") : [];
    fields.forEach(function (el) {
      el.classList.remove("invalid");
    });
  }

  function validateForm() {
    clearErrors();

    var nameField = document.getElementById("name");
    var collegeField = document.getElementById("college");
    var emailField = document.getElementById("email");
    var phoneField = document.getElementById("phone");
    var eventField = document.getElementById("event");
    var termsField = document.getElementById("terms");

    var n = nameField ? nameField.value.trim() : "";
    var c = collegeField ? collegeField.value.trim() : "";
    var e = emailField ? emailField.value.trim() : "";
    var p = phoneField ? phoneField.value.trim() : "";
    var ev = eventField ? eventField.value : "";

    if (n === "") {
      showError("Enter your name", nameField);
      return false;
    }
    if (c === "") {
      showError("Enter college name", collegeField);
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e)) {
      showError("Enter valid email", emailField);
      return false;
    }
    if (!/^[0-9]{10}$/.test(p)) {
      showError("Enter 10 digit phone number", phoneField);
      return false;
    }
    if (ev === "") {
      showError("Select an event", eventField);
      return false;
    }
    if (termsField && !termsField.checked) {
      showError("Please agree to the terms", termsField);
      return false;
    }

    if (successDialog) {
      successDialog.style.display = "flex";
    }
    return false;
  }

  function closeDialog() {
    if (successDialog) {
      successDialog.style.display = "none";
    }
    if (form) {
      form.reset();
    }
    clearErrors();
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      validateForm();
    });
  }

  if (closeDialogBtn) {
    closeDialogBtn.addEventListener("click", closeDialog);
  }
});
