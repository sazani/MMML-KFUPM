{
  const $ = id => document.getElementById(id), C = COURSE;
  const tba = '<span class="tba">To be announced</span>';

  $("info").innerHTML = [["Course", C.code], ["Term", C.term], ...C.info].map(([k, v]) => `<div><dt>${k}</dt><dd>${v || tba}</dd></div>`).join("");

  $("tlist").innerHTML = C.topics.map(([t, a]) => `<li><h3>${t}</h3><p>${a}</p></li>`).join("");

  // Dates: week N starts 7 days after week N-1, unless a week gives its own date
  const day = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const fmt = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  let ref = C.termStart ? [1, day(C.termStart)] : null;
  C.deadlines.forEach(d => { if (d.date) ref = [d.week, day(d.date)]; d.at = ref ? plus(ref[1], 7 * (d.week - ref[0])) : null; });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const next = C.deadlines.find(d => d.at && d.due.length && plus(d.at, 7) > today);
  if (next) {
    $("now").hidden = false;
    $("now").innerHTML = `<p><b>Next deadline, week ${next.week} (from ${fmt(next.at)}):</b> ${next.due.join(", ")}.</p>`;
  }
  $("snote").textContent = C.deadlines[0].at ? "Dates show the first day of each week." : "Dates will be added when the term calendar is set.";
  $("dates").innerHTML = C.deadlines.map(d => `<li${d === next ? ' class="cur"' : ""}>
    <div class="n">Week ${d.week}${d.at ? `<time>${fmt(d.at)}</time>` : ""}</div>
    <p>${d.due.length ? `<span><b>Due:</b> ${d.due.join(", ")}</span>` : ""}${d.out.length ? `<span>Released: ${d.out.join(", ")}</span>` : ""}</p></li>`).join("");

  $("hw").innerHTML = C.homework.map(h => `<article><strong>${h.id}</strong><div><h3>${h.title}</h3><p>${h.weight}<br>${h.when}</p>${h.link ? `<a href="${h.link}">Open ${h.id}</a>` : ""}</div><ul>${h.tasks.map(t => `<li>${t}</li>`).join("")}</ul></article>`).join("");
  $("steps").innerHTML = C.project.map(s => `<li><strong>${s.pct}%</strong><h3>${s.name}</h3><p class="w">Week ${s.week}<br>${s.size}</p><p>${s.has}</p></li>`).join("");
  const row = (name, v, max, rest) => `<div><b>${name}</b><span class="b"><i style="width:${v / max * 78}%"></i>${v}%</span>${rest}</div>`;
  $("rub").innerHTML = C.rubric.map(([n, v, t]) => row(n, v, 20, `<p>${t}</p>`)).join("");
  $("gr").innerHTML = C.grading.map(([n, v, who, when]) => row(n, v, 40, `<p>${who}<br>${when}</p>`)).join("");
}
