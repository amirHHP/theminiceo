---
title: "Interactive Tool Usage Counts"
date: 2026-10-29
description: "Four metrics for each interactive tool: opens, completions, share links/copies, and summary emails."
layout: hextra-home
toc: false
noindex: true
sidebar:
  exclude: true
sitemap:
  disable: true
---

# Interactive Tool Usage Counts

Four metrics per tool: page opens, completions, copied/shared outputs, and summary emails. No email addresses are displayed here.

<div id="tool-counts">Loading…</div>

<script>
(function () {
  var root = document.getElementById("tool-counts");
  var labels = { open: "Opened", complete: "Completed", share: "Copied / Shared", email: "Emailed" };
  var names = {
    jtbd: "JTBD Statement",
    sprint: "Design Sprint",
    opportunity: "Opportunity Assessment",
    rice: "RICE Calculator",
    aarrr: "AARRR Funnel",
    heart: "HEART",
    northstar: "North Star",
    plg: "PLG",
    dualtrack: "Dual-Track",
    ost: "Opportunity Tree",
    discovery: "Weekly Discovery"
  };
  var keys = ["open", "complete", "share", "email"];

  function cell(text) {
    var td = document.createElement("td");
    td.textContent = text;
    return td;
  }

  var statsUrl = (window.location.hostname === "theminiceo.ir" || window.location.hostname === "www.theminiceo.ir")
    ? "/api/tool-stats"
    : "https://theminiceo.ir/api/tool-stats";

  fetch(statsUrl)
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (!data || !data.ok) throw new Error("stats");
      root.textContent = "";
      var table = document.createElement("table");
      var head = document.createElement("tr");
      ["Tool"].concat(keys.map(function (key) { return labels[key]; })).forEach(function (label) {
        var th = document.createElement("th");
        th.textContent = label;
        head.appendChild(th);
      });
      table.appendChild(head);
      var total = document.createElement("tr");
      total.appendChild(cell("All"));
      keys.forEach(function (key) { total.appendChild(cell(String((data.totals && data.totals[key]) || 0))); });
      table.appendChild(total);
      Object.keys(data.tools || {}).sort().forEach(function (tool) {
        var row = document.createElement("tr");
        row.appendChild(cell(names[tool] || tool));
        keys.forEach(function (key) { row.appendChild(cell(String((data.tools[tool] && data.tools[tool][key]) || 0))); });
        table.appendChild(row);
      });
      root.appendChild(table);
    })
    .catch(function () {
      root.textContent = "Counts could not be loaded right now. Please try again later.";
    });
})();
</script>
