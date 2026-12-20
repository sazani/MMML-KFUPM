{
  const $ = id => document.getElementById(id), C = COURSE;
  const tba = '<span class="tba">To be announced</span>';

  // Hero: the same four phrases as words, sound and picture regions
  const phrases = [["A falcon", "صقر", 9], ["lands beside", "يحطّ بجوار", 12], ["a tall palm", "نخلة طويلة", 11], ["at sunset", "عند الغروب", 10]];
  $("phr").innerHTML = phrases.map(([en, ar, n], k) => `<button type="button" data-k="${k}"><i aria-hidden="true">${
    Array.from({ length: n }, (_, j) => `<s style="height:${Math.round(18 + 78 * Math.sin(Math.PI * (j + .6) / n) * (.55 + .45 * Math.abs(Math.sin(j * 2.3 + k * 1.7))))}%"></s>`).join("")
  }</i>${en}<span lang="ar" dir="rtl">${ar}</span></button>`).join("");
  const pick = k => document.querySelectorAll("#phr button,#boxes rect").forEach(e => {
    const on = e.dataset.k === String(k);
    e.tagName === "BUTTON" ? e.setAttribute("aria-pressed", on) : e.classList.toggle("on", on);
  });
  $("phr").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(b.dataset.k); });
  pick(0);

  $("info").innerHTML = [["Course", C.code], ["Term", C.term], ...C.info].map(([k, v]) => `<div><dt>${k}</dt><dd>${v || tba}</dd></div>`).join("");

  // Dates: each week is 7 days after the one before, unless it has its own date
  const day = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const fmt = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  let prev = null;
  C.weeks.forEach(w => { w.at = w.date ? day(w.date) : prev ? plus(prev, 7) : C.termStart ? day(C.termStart) : null; prev = w.at; });
  const now = new Date(), cur = C.weeks.find(w => w.at && now >= w.at && now < plus(w.at, 7));
  if (cur) {
    const next = C.weeks.find(w => w.n > cur.n && w.due.length);
    $("now").hidden = false;
    $("now").innerHTML = `<p><b>This is week ${cur.n}.</b> ${cur.topic}. ${cur.due.length ? "Due this week: " + cur.due.join(", ") + "." : next ? `Next deadline, week ${next.n}: ${next.due.join(", ")}.` : ""}</p>`;
  }
  $("snote").textContent = C.weeks[0].at ? "Dates show the first day of each week." : "Dates will be added when the term calendar is set.";
  const links = a => a.map(([t, u]) => `<a href="${u}">${t}</a>`).join(", ");
  const draw = only => {
    $("weeks").innerHTML = C.weeks.filter(w => !only || w.due.length).map(w => `<li${w === cur ? ' class="cur" aria-current="date"' : ""}>
      <div class="n"><span aria-label="Week ${w.n}">${w.n}</span>${w.at ? `<time>${fmt(w.at)}</time>` : ""}</div>
      <div><h3>${w.topic}</h3><p class="area">${w.area}</p>${w.slides.length ? `<p>Slides: ${links(w.slides)}</p>` : ""}${w.readings.length ? `<p>Readings: ${links(w.readings)}</p>` : ""}</div>
      <p class="due">${w.due.length ? `<span><b>Due:</b> ${w.due.join(", ")}</span>` : ""}${w.out.length ? `<span>Released: ${w.out.join(", ")}</span>` : ""}</p></li>`).join("");
    $("f-all").setAttribute("aria-pressed", !only); $("f-due").setAttribute("aria-pressed", only);
  };
  $("f-all").addEventListener("click", () => draw(false));
  $("f-due").addEventListener("click", () => draw(true));
  draw(false);

  $("hw").innerHTML = C.homework.map(h => `<article><strong>${h.id}</strong><div><h3>${h.title}</h3><p>${h.weight}<br>${h.when}</p>${h.link ? `<a href="${h.link}">Open ${h.id}</a>` : ""}</div><ul>${h.tasks.map(t => `<li>${t}</li>`).join("")}</ul></article>`).join("");
  $("steps").innerHTML = C.project.map(s => `<li><strong>${s.pct}%</strong><h3>${s.name}</h3><p class="w">Week ${s.week}<br>${s.size}</p><p>${s.has}</p></li>`).join("");
  const row = (name, v, max, rest) => `<div><b>${name}</b><span class="b"><i style="width:${v / max * 78}%"></i>${v}%</span>${rest}</div>`;
  $("rub").innerHTML = C.rubric.map(([n, v, t]) => row(n, v, 20, `<p>${t}</p>`)).join("");
  $("gr").innerHTML = C.grading.map(([n, v, who, when]) => row(n, v, 40, `<p>${who}<br>${when}</p>`)).join("");
}
