/* Sujata Jha · portfolio behaviour. No dependencies. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var JOIN = new Date(2026, 11, 24);
  function daysLeft() { var n = new Date(); n.setHours(0, 0, 0, 0); return Math.max(0, Math.round((JOIN - n) / 864e5)); }

  /* ---------- availability text ---------- */
  var d = daysLeft();
  document.querySelectorAll("[data-days]").forEach(function (el) {
    el.textContent = d > 0 ? "Joins in " + d + (d === 1 ? " day" : " days") : "Available now";
  });

  /* ---------- header + menu ---------- */
  var head = document.querySelector(".site-head");
  function onScroll() { if (head) head.classList.toggle("solid", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var mb = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  if (mb && nav) mb.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", open); mb.textContent = open ? "close" : "menu";
  });

  /* ---------- code wall + spotlight ---------- */
  var SRC = [
    'class SujataJha < Developer',
    '  role       "Full-Stack Software Developer"',
    '  based_in   "Bengaluru, India"',
    '  stack      :ruby_on_rails, :react, :postgresql, :javascript, :docker, :git',
    '  available  from: "2026-12-24"',
    '',
    '  job "Software Developer", at: "Webdack Solutions LLP", since: "2025-12" do',
    '    project "Clinical Educator app", team: :isabel  # client-requested enhancements, UI refinements',
    '    project "Content Management System", team: :roadmap  # CMS features, interface improvements',
    '    practice :test_before_release, :docker_environments, :git',
    '  end',
    '',
    '  internship "Frontend Developer", at: "Harkeswanen", dates: "2025-08..2025-10" do',
    '    built "responsive, cross-browser React.js components"  # pixel-perfect',
    '  end',
    '',
    '  internship "Web Developer", at: "Eqomos", dates: "2024-09..2025-01" do',
    '    built "full-stack e-commerce site", with: [:auth, :cart, :rest_apis, :form_validation]',
    '  end',
    '',
    '  project "FLVCS", lang: :python, approach: :tdd  # content version control CLI',
    '  degree  "B.E. Computer Science", at: "AMC Engineering College", cgpa: 8.37',
    '  certs   ["Web Development (Internshala)", "Python for Data Science (NPTEL)"]',
    '  contact "sujatajha078@gmail.com"',
    'end',
    ''
  ];
  var lines = []; while (lines.length < 104) lines = lines.concat(SRC); lines = lines.slice(0, 104);
  var wall = lines.map(function (l, i) { return l + "     " + SRC[(i + 7) % SRC.length] + "     " + SRC[(i + 13) % SRC.length]; }).join("\n");
  document.querySelectorAll(".wall pre, .wall-lit pre").forEach(function (p) { p.textContent = wall; });

  var hero = document.querySelector(".hero");
  if (hero) {
    var lastMove = 0, t0 = performance.now();
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      lastMove = performance.now();
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
      hero.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    hero.addEventListener("pointerleave", function () { lastMove = 0; });
    if (!reduce) {
      var visible = true;
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(hero);
      (function tick(now) {
        if (visible) {
          var t = (now - t0) / 1000;
          hero.style.setProperty("--r", Math.round(240 + 30 * Math.sin(t * 1.7)) + "px");
          if (now - lastMove > 2200) {
            hero.style.setProperty("--mx", (50 + 34 * Math.sin(t * 0.45)).toFixed(2) + "%");
            hero.style.setProperty("--my", (42 + 26 * Math.sin(t * 0.73 + 1)).toFixed(2) + "%");
          }
        }
        requestAnimationFrame(tick);
      })(t0);
    }
  }

  /* ---------- name letters ---------- */
  document.querySelectorAll("[data-split]").forEach(function (el, li) {
    var txt = el.textContent, base = parseFloat(el.getAttribute("data-split")) || 0;
    el.textContent = "";
    txt.split("").forEach(function (ch, k) {
      var s = document.createElement("span"); s.className = "ch" + (ch === "." ? " g" : "");
      s.textContent = ch; s.style.animationDelay = (base + k * 0.06).toFixed(2) + "s"; el.appendChild(s);
    });
  });

  /* ---------- typing line ---------- */
  var tw = document.querySelector("[data-type]");
  if (tw) {
    var words = tw.getAttribute("data-type").split("|");
    if (reduce) { tw.textContent = words[0]; }
    else {
      var w = 0, i = words[0].length, dir = -1, hold = 20;
      tw.textContent = words[0];
      setInterval(function () {
        if (hold > 0) { hold--; return; }
        i += dir;
        if (dir < 0 && i <= 0) { dir = 1; w = (w + 1) % words.length; i = 0; }
        else if (dir > 0 && i >= words[w].length) { dir = -1; hold = 24; }
        tw.textContent = words[w].slice(0, Math.max(0, i));
      }, 70);
    }
  }

  /* ---------- version illustration plays when seen ---------- */
  var vs = document.querySelector(".versions");
  if (vs) {
    if (reduce || !("IntersectionObserver" in window)) vs.classList.add("play");
    else new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { vs.classList.add("play"); o.disconnect(); } }, { threshold: .4 }).observe(vs);
  }

  /* ---------- skills with receipts ---------- */
  var groupsEl = document.getElementById("skill-groups");
  if (groupsEl) {
    var W = "Webdack Solutions", H = "Harkeswanen internship", E = "Eqomos internship", F = "FLVCS, my project", G = "My public GitHub", C = "B.E. Computer Science";
    var EV = {
      "Ruby on Rails": [[W, "Both products I work on, the Clinical Educator app and the CMS, are Rails codebases."]],
      "Ruby": [[W, "My daily language for both Rails products."]],
      "PostgreSQL": [[W, "The database behind the Rails apps I work on."]],
      "SQL": [[W, "Working with the PostgreSQL data behind the apps."]],
      "JavaScript": [[W, "Interface work on the Rails apps."], [H, "React.js components."], [E, "The e-commerce front end."]],
      "React.js": [[H, "Responsive, pixel-perfect UI components."], [E, "E-commerce site with authentication and a cart."]],
      "Docker": [[W, "Docker-based development environments, every day."]],
      "Git": [[W, "Managing code revisions day to day."]],
      "REST APIs": [[E, "Connected the e-commerce front end to its APIs."]],
      "MVC": [[W, "Rails apps follow the model-view-controller pattern."]],
      "HTML & CSS": [[H, "Responsive, cross-browser layouts."]],
      "TypeScript": [[G, "Globe, task-manage, Harzino-blog and more."]],
      "GitHub": [[E, "Hosted the project for collaboration and feedback."], [G, "12 public repositories."]],
      "Python": [[F, "The whole CLI is written in Python."], ["NPTEL", "Python for Data Science certificate, 2023."]],
      "TDD": [[F, "Built test first."], [W, "I test changes before every release."]],
      "Java": [[C, "One of my core languages from college."]],
      "OOP": [[C, "AMC Engineering College, CGPA 8.37."]],
      "DSA": [[C, "AMC Engineering College, CGPA 8.37."]]
    };
    var GROUPS = [
      ["Back end", ["Ruby on Rails", "Ruby", "PostgreSQL", "SQL", "REST APIs", "MVC", "Flask"]],
      ["Front end", ["React.js", "JavaScript", "TypeScript", "HTML & CSS", "Tailwind CSS", "Bootstrap", "Material UI", "jQuery", "AJAX"]],
      ["Tools", ["Docker", "Git", "GitHub", "AWS", "Linux", "VS Code"]],
      ["Foundations", ["Python", "Java", "TDD", "OOP", "DSA"]]
    ];
    var CORE = ["Ruby on Rails", "PostgreSQL", "JavaScript", "Docker", "Git", "React.js"];
    GROUPS.forEach(function (g) {
      var box = document.createElement("div"); box.className = "grp";
      var h = document.createElement("h4"); h.textContent = g[0]; box.appendChild(h);
      g[1].forEach(function (s) {
        var b = document.createElement("button"); b.type = "button"; b.className = "sk" + (CORE.indexOf(s) > -1 ? " core" : "");
        b.textContent = s; b.setAttribute("aria-pressed", "false"); b.addEventListener("click", function () { pick(s); }); box.appendChild(b);
      });
      groupsEl.appendChild(box);
    });
    var evT = document.getElementById("ev-title"), evL = document.getElementById("ev-list");
    function pick(s) {
      groupsEl.querySelectorAll(".sk").forEach(function (b) { b.setAttribute("aria-pressed", b.textContent === s ? "true" : "false"); });
      evT.textContent = s; evL.innerHTML = "";
      (EV[s] || [["My toolkit", "Listed on my CV as part of my working toolkit."]]).forEach(function (p) {
        var li = document.createElement("li"), b = document.createElement("b"), sp = document.createElement("span");
        b.textContent = p[0]; sp.textContent = p[1]; li.appendChild(b); li.appendChild(sp); evL.appendChild(li);
      });
    }
    pick("Ruby on Rails");
  }

  /* ---------- copy email ---------- */
  var toast = document.createElement("div"); toast.className = "toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast);
  function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove("show"); }, 1800); }
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(function () { say("Copied " + v); }, function () { say(v); });
      else say(v);
    });
  });

  /* ---------- command palette ---------- */
  var pal = document.getElementById("palette");
  if (pal) {
    var out = pal.querySelector(".out"), inp = pal.querySelector("input");
    var go = function (href) { setTimeout(function () { location.href = href; }, 450); };
    var CMDS = {
      help: function () { return "commands: <span class='ok'>whoami</span>, <span class='ok'>work</span>, <span class='ok'>projects</span>, <span class='ok'>skills</span>, <span class='ok'>contact</span>, <span class='ok'>hire</span>, <span class='ok'>clear</span>, <span class='ok'>exit</span>"; },
      whoami: function () { return "Sujata Jha. Full-stack developer in Bengaluru.\nRuby on Rails in production, React on the front."; },
      work: function () { go("work.html"); return "<span class='d'>→ opening work…</span>"; },
      projects: function () { go("projects.html"); return "<span class='d'>→ opening projects…</span>"; },
      skills: function () { go("skills.html"); return "<span class='d'>→ opening skills…</span>"; },
      contact: function () { go("contact.html"); return "email: sujatajha078@gmail.com\n<span class='d'>→ opening contact…</span>"; },
      hire: function () { var n = daysLeft(); return "<span class='ok'>✓</span> rails · react · postgresql\n<span class='ok'>✓</span> " + (n > 0 ? "available from 24 Dec 2026 (" + n + " days)" : "available now") + "\n→ type <span class='ok'>contact</span>"; },
      ls: function () { return "index.html  work.html  projects.html  skills.html  contact.html"; },
      sudo: function () { return "<span class='err'>nice try.</span> no sudo needed, just send an email :)"; },
      home: function () { go("index.html"); return "<span class='d'>→ going home…</span>"; }
    };
    var esc = function (s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); };
    function run(raw) {
      var c = raw.trim().toLowerCase(); if (!c) return;
      var key = c.split(" ")[0].replace(/^cd$/, "") || c;
      if (c.indexOf("cd ") === 0) key = c.slice(3).replace(/\.html$|\/$/, "");
      if (key === "clear") { out.innerHTML = ""; return; }
      if (key === "exit") { close(); return; }
      var res = CMDS[key] ? CMDS[key]() : "<span class='err'>command not found:</span> " + esc(c) + ". try <span class='ok'>help</span>";
      out.insertAdjacentHTML("beforeend", "<span class='p'>~ $</span> " + esc(c) + "\n" + res + "\n\n");
      out.scrollTop = out.scrollHeight;
    }
    var opener = null;
    function open() { opener = document.activeElement; pal.hidden = false; inp.focus(); }
    function close() { pal.hidden = true; if (opener && opener.focus) opener.focus(); }
    pal.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); run(inp.value); inp.value = ""; });
    pal.querySelectorAll(".hints button").forEach(function (b) { b.addEventListener("click", function () { run(b.textContent); inp.focus(); }); });
    pal.querySelector(".x").addEventListener("click", close);
    pal.addEventListener("click", function (e) { if (e.target === pal) close(); });
    document.querySelectorAll("[data-open-term]").forEach(function (b) { b.addEventListener("click", open); });
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (!pal.hidden && e.key === "Escape") { close(); return; }
      if (pal.hidden && ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && tag !== "input" && tag !== "textarea"))) { e.preventDefault(); open(); }
    });
    out.innerHTML = "<span class='d'>Welcome to Sujata's terminal. Type</span> <span class='ok'>help</span><span class='d'>, or tap a command.</span>\n\n";
  }

  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
