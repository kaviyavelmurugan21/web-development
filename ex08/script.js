document.addEventListener("DOMContentLoaded", function () {
  var xmlData =
    "<students>" +
    "  <student>" +
    "    <id>101</id>" +
    "    <name>Rahul</name>" +
    "    <dept>CSE</dept>" +
    "    <email>rahul@gmail.com</email>" +
    "    <phone>9876543210</phone>" +
    "  </student>" +
    "  <student>" +
    "    <id>102</id>" +
    "    <name>Priya</name>" +
    "    <dept>ECE</dept>" +
    "    <email>priya@gmail.com</email>" +
    "    <phone>9123456789</phone>" +
    "  </student>" +
    "</students>";

  var parser = new DOMParser();
  var xmlDoc = parser.parseFromString(xmlData, "text/xml");
  var students = xmlDoc.getElementsByTagName("student");
  var table = document.getElementById("output");

  if (!table) {
    return;
  }

  for (var i = 0; i < students.length; i++) {
    var row = table.insertRow(-1);
    row.insertCell(0).innerText = students[i].getElementsByTagName("id")[0].textContent;
    row.insertCell(1).innerText = students[i].getElementsByTagName("name")[0].textContent;
    row.insertCell(2).innerText = students[i].getElementsByTagName("dept")[0].textContent;
    row.insertCell(3).innerText = students[i].getElementsByTagName("email")[0].textContent;
    row.insertCell(4).innerText = students[i].getElementsByTagName("phone")[0].textContent;
  }
});
