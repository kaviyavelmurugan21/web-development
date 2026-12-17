var PROGRAMS = {
  ex01: {
    meta: "Ex. No : 01 · 30-08-2026",
    title: "College Website Using Advanced HTML Tags",
    files: [
      { label: "index.html", path: "ex01/index.html" },
      { label: "style.css", path: "ex01/style.css" },
      { label: "script.js", path: "ex01/script.js" }
    ]
  },
  ex02: {
    meta: "Ex. No : 02 · 30-08-2026",
    title: "Countries of the World Hyperlink Pages",
    files: [
      { label: "world.html", path: "ex02/world.html" },
      { label: "india.html", path: "ex02/india.html" },
      { label: "usa.html", path: "ex02/usa.html" },
      { label: "uk.html", path: "ex02/uk.html" },
      { label: "japan.html", path: "ex02/japan.html" },
      { label: "australia.html", path: "ex02/australia.html" },
      { label: "style.css", path: "ex02/style.css" }
    ]
  },
  ex03: {
    meta: "Ex. No : 03 · 30-08-2026",
    title: "HTML Lists and Tabular Student Data",
    files: [
      { label: "index.html", path: "ex03/index.html" },
      { label: "style.css", path: "ex03/style.css" }
    ]
  },
  ex04: {
    meta: "Ex. No : 04 · 05-09-2026",
    title: "Web Pages Using Frames and Frame Sets",
    files: [
      { label: "index.html", path: "ex04/index.html" },
      { label: "header.html", path: "ex04/header.html" },
      { label: "menu.html", path: "ex04/menu.html" },
      { label: "content.html", path: "ex04/content.html" },
      { label: "style.css", path: "ex04/style.css" },
      { label: "script.js", path: "ex04/script.js" }
    ]
  },
  ex05: {
    meta: "Ex. No : 05 · 05-09-2026",
    title: "Bio Data Using HTML",
    files: [
      { label: "index.html", path: "ex05/index.html" },
      { label: "style.css", path: "ex05/style.css" }
    ]
  },
  ex06: {
    meta: "Ex. No : 06 · 05-09-2026",
    title: "Inter-Collegiate Registration Form",
    files: [
      { label: "index.html", path: "ex06/index.html" },
      { label: "style.css", path: "ex06/style.css" },
      { label: "script.js", path: "ex06/script.js" }
    ]
  },
  ex07: {
    meta: "Ex. No : 07 · 06-09-2026",
    title: "Customer Details Using XML with XSL Transformation",
    files: [
      { label: "index.html", path: "ex07/index.html" },
      { label: "style.css", path: "ex07/style.css" },
      { label: "script.js", path: "ex07/script.js" }
    ]
  },
  ex08: {
    meta: "Ex. No : 08 · 06-09-2026",
    title: "Student Details in HTML Format",
    files: [
      { label: "index.html", path: "ex08/index.html" },
      { label: "style.css", path: "ex08/style.css" },
      { label: "script.js", path: "ex08/script.js" }
    ]
  }
};

document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(window.location.search);
  var exId = params.get("ex") || "ex01";
  var program = PROGRAMS[exId] || PROGRAMS.ex01;

  var exMeta = document.getElementById("exMeta");
  var exTitle = document.getElementById("exTitle");
  var fileTabs = document.getElementById("fileTabs");
  var codeContent = document.getElementById("codeContent");
  var activeFileName = document.getElementById("activeFileName");
  var lineCount = document.getElementById("lineCount");
  var copyBtn = document.getElementById("copyBtn");
  var panelCopyBtn = document.getElementById("panelCopyBtn");
  var switcherLinks = document.querySelectorAll(".ex-switcher a");

  var currentCode = "";

  if (exMeta) exMeta.textContent = program.meta;
  if (exTitle) exTitle.textContent = program.title;
  document.title = program.title + " · Source Code";

  switcherLinks.forEach(function (link) {
    if (link.getAttribute("data-ex") === exId) {
      link.classList.add("active");
    }
  });

  function loadFile(fileObj) {
    if (activeFileName) activeFileName.textContent = fileObj.path;
    if (codeContent) codeContent.textContent = "Loading " + fileObj.path + "...";

    fetch(fileObj.path)
      .then(function (res) {
        if (!res.ok) {
          throw new Error("Could not load file");
        }
        return res.text();
      })
      .then(function (text) {
        currentCode = text;
        if (codeContent) codeContent.textContent = text;
        if (lineCount) {
          var count = text.split("\n").length;
          lineCount.textContent = count + " lines";
        }
      })
      .catch(function () {
        currentCode = "";
        if (codeContent) {
          codeContent.textContent = "Unable to load " + fileObj.path;
        }
        if (lineCount) lineCount.textContent = "0 lines";
      });
  }

  function showCopiedFeedback() {
    [copyBtn, panelCopyBtn].forEach(function (btn) {
      if (!btn) return;
      btn.textContent = "Copied!";
      setTimeout(function () {
        btn.textContent = "Copy Code";
      }, 1500);
    });
  }

  function copyCurrentCode() {
    if (!currentCode) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(currentCode)
        .then(showCopiedFeedback)
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function fallbackCopy() {
    var textarea = document.createElement("textarea");
    textarea.value = currentCode;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showCopiedFeedback();
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (fileTabs) {
    fileTabs.innerHTML = "";
    program.files.forEach(function (fileObj, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "file-tab" + (index === 0 ? " active" : "");
      btn.textContent = fileObj.label;

      btn.addEventListener("click", function () {
        var allTabs = fileTabs.querySelectorAll(".file-tab");
        allTabs.forEach(function (t) {
          t.classList.remove("active");
        });
        btn.classList.add("active");
        loadFile(fileObj);
      });

      fileTabs.appendChild(btn);
    });
  }

  if (program.files.length > 0) {
    loadFile(program.files[0]);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", copyCurrentCode);
  }

  if (panelCopyBtn) {
    panelCopyBtn.addEventListener("click", copyCurrentCode);
  }
});
