var contentData = {
  home:
    "<h2>Welcome to City Care Hospital</h2>" +
    "<p>We provide quality healthcare with modern facilities and experienced doctors.</p>" +
    "<h3>Why Choose Us?</h3>" +
    "<ul>" +
    "<li>&#129658; Experienced Doctors</li>" +
    "<li>&#128657; 24 &times; 7 Emergency Care</li>" +
    "<li>&#127973; Modern Medical Equipment</li>" +
    "<li>&#128176; Affordable Treatment</li>" +
    "<li>&#129309; Patient Friendly Services</li>" +
    "</ul>" +
    "<h3>Emergency</h3>" +
    "<p class='emergency-text'>&#128222; <b>108 / 98765 43210</b></p>",

  about:
    "<h2>About Us</h2>" +
    "<p>City Care Hospital is a modern multi-speciality hospital providing quality and affordable healthcare.</p>" +
    "<h3>Our Mission</h3>" +
    "<p>To provide safe, affordable and quality healthcare to every patient.</p>" +
    "<h3>Our Vision</h3>" +
    "<p>To become a trusted and leading healthcare provider.</p>",

  doctors:
    "<h2>Our Doctors</h2>" +
    "<div class='table-wrap'>" +
    "<table>" +
    "<tr><th>Doctor Name</th><th>Specialization</th></tr>" +
    "<tr><td>&#128104;&#8205;&#9877;&#65039; Dr. Arun Kumar</td><td>Cardiology</td></tr>" +
    "<tr><td>&#128105;&#8205;&#9877;&#65039; Dr. Priya</td><td>Neurology</td></tr>" +
    "<tr><td>&#128104;&#8205;&#9877;&#65039; Dr. Rajesh</td><td>Orthopaedics</td></tr>" +
    "<tr><td>&#128105;&#8205;&#9877;&#65039; Dr. Meena</td><td>Paediatrics</td></tr>" +
    "</table>" +
    "</div>",

  services:
    "<h2>Our Services</h2>" +
    "<ul class='services-list'>" +
    "<li>&#128657; <b>24 &times; 7 Emergency</b></li>" +
    "<li>&#128138; <b>Pharmacy</b></li>" +
    "<li>&#128300; <b>Laboratory</b></li>" +
    "<li>&#127973; <b>ICU</b></li>" +
    "<li>&#129658; <b>Health Check-up</b></li>" +
    "<li>&#128657; <b>Ambulance</b></li>" +
    "</ul>",

  appointment:
    "<h2>Book an Appointment</h2>" +
    "<form id='appointmentForm'>" +
    "<label for='patientName'>Patient Name:</label>" +
    "<input type='text' id='patientName' required>" +
    "<label for='patientAge'>Age:</label>" +
    "<input type='number' id='patientAge' min='1' max='120' required>" +
    "<label for='department'>Department:</label>" +
    "<select id='department'>" +
    "<option>Cardiology</option>" +
    "<option>Neurology</option>" +
    "<option>Orthopaedics</option>" +
    "<option>Paediatrics</option>" +
    "</select>" +
    "<label for='apptDate'>Date:</label>" +
    "<input type='date' id='apptDate' required>" +
    "<label for='patientPhone'>Phone:</label>" +
    "<input type='tel' id='patientPhone' required>" +
    "<button type='submit' class='submit-btn'>Book Appointment</button>" +
    "<div id='appointmentStatus' class='appointment-status' hidden></div>" +
    "</form>",

  contact:
    "<h2>Contact Us</h2>" +
    "<p>&#128205; <b>Address:</b> 123, Health Avenue, Coimbatore</p>" +
    "<p>&#128222; <b>Phone:</b> +91 98765 43210</p>" +
    "<p>&#128657; <b>Emergency:</b> 108</p>" +
    "<p>&#128231; <b>Email:</b> info@citycarehospital.com</p>" +
    "<hr class='contact-divider'>" +
    "<h3>Opening Hours</h3>" +
    "<p>&#128680; Emergency: <span class='open-status'>24 &times; 7 Open</span></p>" +
    "<p>&#127970; OPD: <b>8 AM - 8 PM</b></p>"
};

function show(page) {
  var box = document.getElementById("contentBox");
  if (!box) {
    return;
  }

  box.innerHTML = contentData[page] || contentData.home;

  if (page === "appointment") {
    var form = document.getElementById("appointmentForm");
    var status = document.getElementById("appointmentStatus");
    if (form && status) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var patient = document.getElementById("patientName");
        var dept = document.getElementById("department");
        var date = document.getElementById("apptDate");
        status.textContent =
          "Appointment request submitted successfully for " +
          (patient ? patient.value : "patient") +
          " (" +
          (dept ? dept.value : "") +
          (date && date.value ? " on " + date.value : "") +
          ").";
        status.hidden = false;
        form.reset();
      });
    }
  }
}

window.show = show;

document.addEventListener("DOMContentLoaded", function () {
  var contentBox = document.getElementById("contentBox");
  if (contentBox) {
    show("home");
  }

  var menuButtons = document.querySelectorAll(".menu-btn");
  if (menuButtons.length > 0) {
    menuButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        menuButtons.forEach(function (item) {
          item.classList.remove("active");
        });
        btn.classList.add("active");
        var targetPage = btn.getAttribute("data-page") || "home";
        if (
          window.parent &&
          window.parent.frames &&
          window.parent.frames["content"] &&
          typeof window.parent.frames["content"].show === "function"
        ) {
          window.parent.frames["content"].show(targetPage);
        }
      });
    });
  }
});
