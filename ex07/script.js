document.addEventListener("DOMContentLoaded", function () {
  var xmlData =
    '<?xml version="1.0"?>\n' +
    "<!DOCTYPE customers [\n" +
    "<!ELEMENT customers (customer+)>\n" +
    "<!ELEMENT customer (id, name, email, phone, city)>\n" +
    "<!ELEMENT id (#PCDATA)>\n" +
    "<!ELEMENT name (#PCDATA)>\n" +
    "<!ELEMENT email (#PCDATA)>\n" +
    "<!ELEMENT phone (#PCDATA)>\n" +
    "<!ELEMENT city (#PCDATA)>\n" +
    "]>\n" +
    "<customers>\n" +
    "  <customer>\n" +
    "    <id>C001</id>\n" +
    "    <name>Arun Kumar</name>\n" +
    "    <email>arun@gmail.com</email>\n" +
    "    <phone>9876543210</phone>\n" +
    "    <city>Coimbatore</city>\n" +
    "  </customer>\n" +
    "  <customer>\n" +
    "    <id>C002</id>\n" +
    "    <name>Priya</name>\n" +
    "    <email>priya@gmail.com</email>\n" +
    "    <phone>9876543211</phone>\n" +
    "    <city>Chennai</city>\n" +
    "  </customer>\n" +
    "  <customer>\n" +
    "    <id>C003</id>\n" +
    "    <name>Rahul</name>\n" +
    "    <email>rahul@gmail.com</email>\n" +
    "    <phone>9876543212</phone>\n" +
    "    <city>Madurai</city>\n" +
    "  </customer>\n" +
    "</customers>";

  var parser = new DOMParser();
  var xml = parser.parseFromString(xmlData, "text/xml");

  // DTD Validation
  function validateDTD(xmlDoc) {
    var customers = xmlDoc.documentElement;
    if (!customers || customers.nodeName !== "customers") {
      return false;
    }

    var list = customers.getElementsByTagName("customer");
    var fields = ["id", "name", "email", "phone", "city"];

    if (list.length === 0) {
      return false;
    }

    for (var i = 0; i < list.length; i++) {
      var customer = list[i];
      for (var j = 0; j < fields.length; j++) {
        var element = customer.getElementsByTagName(fields[j])[0];
        if (!element || !element.textContent.trim()) {
          return false;
        }
      }
    }

    return true;
  }

  // Display validation result
  var validation = document.getElementById("validation");
  if (validation) {
    if (validateDTD(xml)) {
      validation.innerHTML = "&#10004; XML Document is VALID according to the DTD";
    } else {
      validation.innerHTML = "&#10008; XML Document is NOT VALID according to the DTD";
      validation.style.color = "red";
      validation.style.borderColor = "red";
    }
  }

  // XSL Transformation
  var xslData =
    '<?xml version="1.0"?>\n' +
    '<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">\n' +
    '  <xsl:template match="/">\n' +
    "    <table>\n" +
    "      <tr>\n" +
    "        <th>Customer ID</th>\n" +
    "        <th>Name</th>\n" +
    "        <th>Email</th>\n" +
    "        <th>Phone</th>\n" +
    "        <th>City</th>\n" +
    "      </tr>\n" +
    '      <xsl:for-each select="customers/customer">\n' +
    "        <tr>\n" +
    '          <td><xsl:value-of select="id"/></td>\n' +
    '          <td><xsl:value-of select="name"/></td>\n' +
    '          <td><xsl:value-of select="email"/></td>\n' +
    '          <td><xsl:value-of select="phone"/></td>\n' +
    '          <td><xsl:value-of select="city"/></td>\n' +
    "        </tr>\n" +
    "      </xsl:for-each>\n" +
    "    </table>\n" +
    "  </xsl:template>\n" +
    "</xsl:stylesheet>";

  var output = document.getElementById("output");
  if (!output) {
    return;
  }

  if (typeof XSLTProcessor !== "undefined") {
    var xsl = parser.parseFromString(xslData, "text/xml");
    var processor = new XSLTProcessor();
    processor.importStylesheet(xsl);
    var fragment = processor.transformToFragment(xml, document);
    if (fragment) {
      output.appendChild(fragment);
      return;
    }
  }

  // Fallback table rendering if XSLTProcessor is unavailable
  var table = document.createElement("table");
  var headerRow = table.insertRow(-1);
  ["Customer ID", "Name", "Email", "Phone", "City"].forEach(function (heading) {
    var th = document.createElement("th");
    th.textContent = heading;
    headerRow.appendChild(th);
  });

  var customers = xml.getElementsByTagName("customer");
  for (var k = 0; k < customers.length; k++) {
    var row = table.insertRow(-1);
    ["id", "name", "email", "phone", "city"].forEach(function (tag, idx) {
      var node = customers[k].getElementsByTagName(tag)[0];
      row.insertCell(idx).textContent = node ? node.textContent : "";
    });
  }
  output.appendChild(table);
});
