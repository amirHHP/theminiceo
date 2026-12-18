---
title: "شمارش استفاده از ابزارها"
date: 2026-10-29
description: "چهار عدد ابزارهای تعاملی: باز شدن، رسیدن به نتیجه، کپی یا لینک، و ایمیل."
layout: hextra-home
toc: false
noindex: true
sidebar:
  exclude: true
sitemap:
  disable: true
---

# شمارش استفاده از ابزارها

چهار عدد، جدا برای هر ابزار: باز شدن صفحه، پر شدن تا نتیجه، کپی یا لینک خروجی، و ایمیلِ خلاصه. ایمیل‌ها اینجا نیستند.

<div id="tool-counts">در حال خواندن…</div>

<script>
(function () {
  var root = document.getElementById("tool-counts");
  var labels = { open: "باز شدن", complete: "تا نتیجه", share: "کپی یا لینک", email: "ایمیل" };
  var names = {
    jtbd: "قالب JTBD",
    sprint: "اسپرینت",
    opportunity: "ارزیابی فرصت",
    rice: "ماشین‌حساب RICE",
    aarrr: "قیف AARRR",
    heart: "HEART",
    northstar: "North Star",
    plg: "PLG",
    dualtrack: "Dual-Track",
    ost: "درخت فرصت",
    discovery: "کشف هفتگی"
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
      ["ابزار"].concat(keys.map(function (key) { return labels[key]; })).forEach(function (label) {
        var th = document.createElement("th");
        th.textContent = label;
        head.appendChild(th);
      });
      table.appendChild(head);
      var total = document.createElement("tr");
      total.appendChild(cell("همه"));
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
      root.textContent = "عددها خوانده نشد. شمارنده روی ورکر پرداخت است و تا وقتی آن نسخه منتشر نشود این صفحه خالی می‌ماند.";
    });
})();
</script>
