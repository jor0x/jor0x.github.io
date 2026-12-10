/* Jordan Frye portfolio — static, no build step. */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Profile photo: falls back to local copy if GitHub avatar can't load ---------- */
  var photo = document.getElementById("profile-photo");
  if (photo) {
    photo.addEventListener("error", function () {
      var fb = photo.getAttribute("data-fallback");
      if (fb && photo.getAttribute("src") !== fb) photo.setAttribute("src", fb);
    });
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setNav(!nav.classList.contains("is-open")); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });

  /* ---------- Active nav link on scroll ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#'], .dock a[href^='#']"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) { var s = document.querySelector(l.getAttribute("href")); if (s) io.observe(s); });
  }

  /* ---------- GNOME-style top bar clock ---------- */
  var clock = document.getElementById("clock");
  function tickClock() {
    var d = new Date();
    var day = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    var tm = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    clock.textContent = day + "\u00a0 " + tm;
    clock.setAttribute("datetime", d.toISOString());
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- Matrix digital rain (blue, subtle) ---------- */
  var canvas = document.getElementById("rain");
  var ctx = canvas.getContext("2d");
  var chars = "01ABCDEF{}[]<>/\\$#%=+*ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ".split("");
  var fs = 16, cols = 0, drops = [], timer = null;
  function sizeRain() {
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    cols = Math.ceil(canvas.width / fs);
    drops = [];
    for (var i = 0; i < cols; i++) drops[i] = Math.floor(Math.random() * canvas.height / fs);
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  function drawRain() {
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fs + "px 'Share Tech Mono', monospace";
    for (var i = 0; i < cols; i++) {
      var c = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = Math.random() > 0.96 ? "#00E5FF" : "#0086c0";
      ctx.fillText(c, i * fs, drops[i] * fs);
      if (drops[i] * fs > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  function startRain() {
    sizeRain();
    if (reduceMotion) { for (var k = 0; k < 40; k++) drawRain(); return; } /* static frame only */
    clearInterval(timer);
    timer = setInterval(drawRain, 55);
  }
  window.addEventListener("resize", startRain);
  document.addEventListener("visibilitychange", function () {
    if (reduceMotion) return;
    if (document.hidden) clearInterval(timer); else startRain();
  });
  startRain();

  /* ---------- Cursor-follow glow ---------- */
  var glow = document.getElementById("glow");
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", function (e) {
      document.body.classList.add("has-pointer");
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    });
  }

  /* ---------- Typewriter ---------- */
  var lines = ["Cybersecurity Student, Per Scholas", "Exploring SOC / IAM / GRC", "Entry-Level IT & Cybersecurity"];
  var typed = document.getElementById("typed");
  if (!reduceMotion) {
    var li = 0, ci = 0, deleting = false;
    (function tick() {
      var full = lines[li];
      typed.textContent = full.slice(0, ci);
      var delay = deleting ? 28 : 60;
      if (!deleting && ci === full.length) { deleting = true; delay = 1700; }
      else if (deleting && ci === 0) { deleting = false; li = (li + 1) % lines.length; delay = 400; }
      else ci += deleting ? -1 : 1;
      setTimeout(tick, delay);
    })();
  } else {
    typed.textContent = lines[0];
  }

  /* ---------- Terminal Mode ---------- */
  var BANNER = String.raw`       ______  ____  ____  ___    _   __   ____________  ________
      / / __ \/ __ \/ __ \/   |  / | / /  / ____/ __ \ \/ / ____/
 __  / / / / / /_/ / / / / /| | /  |/ /  / /_  / /_/ /\  / __/
/ /_/ / /_/ / _, _/ /_/ / ___ |/ /|  /  / __/ / _, _/ / / /___
\____/\____/_/ |_/_____/_/  |_/_/ |_/  /_/   /_/ |_| /_/_____/`;

  var RESUME_URL = "Jordan_Frye_Resume.pdf";
  var DATA = {
    about: [
      "Entry-level IT and cybersecurity professional with computer science coursework and hands-on experience troubleshooting computers, configuring virtual machines, and working with Linux and cloud tools.",
      "",
      "Background in confidential data collection, customer support, and documentation. I have experience handling confidential information in healthcare and in federal government work, plus customer support at Amazon Books. I troubleshoot my own systems, and I\u2019ve used Python and AWS Lightsail to deploy and monitor market-data and simulated trading research.",
      "",
      "I\u2019m currently training in cybersecurity at Per Scholas, and I\u2019m exploring SOC, IAM, and GRC."
    ],
    experience: [
      "[01] 2025\u20132026  Consumer Directed Personal Assistant \u2014 Public Partnerships LLC",
      "     Provided up to 40 hours/week of in-home support for a stroke survivor with aphasia, documenting care and coordinating appointments.",
      "     Protected confidential medical and personal information under signed HIPAA agreements and privacy protocols for records, insurance, and medical communications.",
      "     Responded to 10+ urgent and precautionary medical situations at all hours, including overnight, by calling 911, accompanying the client to the ER, and briefing first responders on condition and medications.",
      "     Drove a wheelchair-bound client to weekly to biweekly INR blood tests for warfarin therapy, planned 3 meals a day around vitamin K levels, and rescheduled missed checks.",
      "     Administered medications according to the care plan and documented every dose accurately.",
      "",
      "[02] 2020       Census Enumerator \u2014 United States Census Bureau (federal government work)",
      "     Conducted in-person census interviews across Freeport, NY over 4 months, including repeat follow-up visits, using a government-issued iPhone with GPS mapping and contact logging.",
      "     Collected and verified household information and logged each successful contact in the mobile data-collection system, following federal confidentiality procedures and protecting personally identifiable information (PII), keeping records complete and audit-ready.",
      "     Completed about 4 Spanish-speaking cases a week using bilingual English/Spanish scripts and conversational Spanish, helping close cases that might otherwise have gone unresolved.",
      "",
      "[03] 2018\u20132019  Retail Associate \u2014 Amazon Books",
      "     Helped customers and demonstrated Kindle and Alexa devices, explaining features and answering questions.",
      "     Processed sales and returns on Amazon's point-of-sale system and used handheld scanners to look up returned items and packages and search live book and electronics inventory, verifying orders, helping customers find products, and supporting stock accuracy.",
      "",
      "[04] 2012\u20132013  Residence Life Administrative Assistant \u2014 Long Island University",
      "     Supported front-office operations, including scheduling, calls, records management, and in-person and phone inquiries from students and parents about housing and residence life.",
      "     Maintained confidential student files through organized filing, keeping records accurate and accessible."
    ],
    projects: [
      "[1] Cryptocurrency Market Research and Cloud Automation",
      "    Deployed and managed cloud-hosted tools on AWS Lightsail for Bitcoin and Ether market data and simulated trading research. Monitored remote services and logs with Linux commands.",
      "    https://github.com/jor0x/trading-research-system",
      "",
      "[2] ThinkPad Crash Investigation and Motherboard Repair",
      "    Investigated Windows and Linux crashes using system logs and hardware diagnostics; replaced the motherboard and had several weeks without recurring crashes.",
      "    https://github.com/jor0x/Thinkpad-crashout"
    ],
    labs: [
      "These labs are planned. They are not built yet.",
      "",
      "[SOC] Planned \u2014 Quarantined repo analysis & Wazuh SIEM",
      "      A quarantined GitHub repo analysis environment on an isolated Ubuntu VM with no network, using REMnux for analysis and sending logs to Splunk. Also planned: a Wazuh SIEM with file integrity monitoring.",
      "",
      "[IAM] Planned \u2014 Active Directory / Microsoft Entra test tenant",
      "      Practice users, groups, MFA, and joiner-mover-leaver processes.",
      "",
      "[GRC] Planned \u2014 Control mapping & policy draft",
      "      Map a lab to NIST CSF and CIS Controls, complete a short risk assessment, and draft a simple security policy."
    ],
    skills: [
      "Security:                  SSH key-based access to cloud systems; API credential handling for personal projects",
      "Networking:                IP addressing; Connectivity testing; Cisco Packet Tracer; Wireshark packet observation",
      "Hardware:                  Laptop diagnostics; System log review; Motherboard replacement",
      "Systems & virtualization:  Windows; Fedora/Linux command line; Virtual machine setup",
      "Cloud & automation:        AWS Lightsail server management; Python automation tool deployment",
      "Productivity:              Microsoft Word; Excel; PowerPoint",
      "Languages:                 English (native); Spanish (conversational)"
    ],
    certs: [
      "Preparing for:",
      "  - CompTIA Security+ (SY0-701) \u2014 In progress, Expected March 2027",
      "  - Splunk Core Certified User \u2014 In progress, Expected March 2027",
      "  - Google Cybersecurity Professional Certificate \u2014 In progress, Expected March 2027",
      "  - Cisco Network Defense (NetAcad) \u2014 In progress, Expected March 2027",
      "",
      "Training:",
      "  - Per Scholas \u2014 Cybersecurity with AI Tools, Cohort 2026-RTT-74 (in progress)",
      "  - Cisco Networking Academy \u2014 Networking Basics, Computer Hardware Basics, and Operating Systems Basics (course badges, 2026)",
      "    Networking Basics badge: https://www.credly.com/earner/earned/badge/6e154b46-ee56-402c-b966-b99555575860",
      "  - Long Island University \u2014 coursework toward B.S. Computer Science (3 years completed)"
    ],
    contact: [
      "Email:     Jorlooking@outlook.com",
      "LinkedIn:  https://www.linkedin.com/in/jordanfrye-link",
      "GitHub:    https://github.com/jor0x"
    ]
  };

  var term = document.getElementById("terminal");
  var out = document.getElementById("term-out");
  var input = document.getElementById("term-in");
  var body = document.getElementById("term-body");
  var openBtn = document.getElementById("open-terminal");
  var history = [], hIdx = 0, booted = false, lastFocus = null;

  function print(text, cls) {
    var d = document.createElement("div");
    if (cls) d.className = cls;
    d.textContent = text;
    out.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  }
  function printLines(arr, cls) { arr.forEach(function (l) { print(l, cls); }); }
  function boot() {
    out.innerHTML = "";
    print(BANNER, "ascii");
    print("");
    print("Welcome to Jordan Frye's portfolio terminal.", "t-h");
    print("Cybersecurity Student, Per Scholas. Exploring SOC / IAM / GRC.", "t-m");
    print("Type 'help' to see available commands.", "t-m");
    print("");
  }
  var COMMANDS = {
    help: function () {
      printLines([
        "Available commands:",
        "  help        show this list",
        "  about       who I am",
        "  experience  work history",
        "  projects    personal projects",
        "  labs        planned SOC / IAM / GRC home labs",
        "  skills      skills by area",
        "  certs       certifications and training",
        "  contact     how to reach me",
        "  resume      open the resume PDF",
        "  clear       clear the screen",
        "  exit        close the terminal"
      ]);
    },
    about: function () { printLines(DATA.about); },
    experience: function () { printLines(DATA.experience); },
    projects: function () { printLines(DATA.projects); },
    labs: function () { printLines(DATA.labs); },
    skills: function () { printLines(DATA.skills); },
    certs: function () { printLines(DATA.certs); },
    contact: function () { printLines(DATA.contact); },
    resume: function () {
      print("Opening " + RESUME_URL + " ...", "t-b");
      window.open(RESUME_URL, "_blank", "noopener");
    },
    clear: function () { out.innerHTML = ""; },
    exit: function () { closeTerm(); }
  };
  function run(raw) {
    var echo = document.createElement("div");
    echo.className = "cmd";
    var p1 = document.createElement("span"); p1.className = "kp1";
    p1.innerHTML = '\u250c\u2500\u2500(<span class="ku">jordan\u327fkali</span>)-[<span class="kd">~</span>]';
    var p2 = document.createElement("span"); p2.className = "kp2";
    p2.innerHTML = '\u2514\u2500<span class="ks">$</span> ';
    p2.appendChild(document.createTextNode(raw));
    echo.appendChild(p1); echo.appendChild(p2);
    out.appendChild(echo);
    var cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.push(raw); hIdx = history.length;
    if (COMMANDS.hasOwnProperty(cmd)) COMMANDS[cmd]();
    else print("command not found: " + cmd + ". Type 'help' for a list.", "t-err");
    body.scrollTop = body.scrollHeight;
  }
  function openTerm() {
    lastFocus = document.activeElement;
    term.hidden = false;
    document.body.classList.add("term-open");
    if (!booted) { boot(); booted = true; }
    input.focus();
  }
  function closeTerm() {
    term.hidden = true;
    term.classList.remove("maxed");
    document.body.classList.remove("term-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  openBtn.addEventListener("click", openTerm);
  var dockTerm = document.getElementById("dock-terminal");
  if (dockTerm) dockTerm.addEventListener("click", openTerm);
  document.getElementById("min-terminal").addEventListener("click", closeTerm);
  document.getElementById("max-terminal").addEventListener("click", function () {
    term.classList.toggle("maxed");
    input.focus();
  });
  document.getElementById("close-terminal").addEventListener("click", closeTerm);
  body.addEventListener("click", function () { if (!window.getSelection().toString()) input.focus(); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); var v0 = input.value; input.value = ""; run(v0); }
    else if (e.key === "ArrowUp") { if (hIdx > 0) { hIdx--; input.value = history[hIdx]; } e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (hIdx < history.length - 1) { hIdx++; input.value = history[hIdx]; } else { hIdx = history.length; input.value = ""; } e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      var v = input.value.trim().toLowerCase();
      var m = Object.keys(COMMANDS).filter(function (k) { return v && k.indexOf(v) === 0; });
      if (m.length === 1) input.value = m[0];
    }
    else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); COMMANDS.clear(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (!term.hidden) closeTerm(); else setNav(false); }
  });

  /* ---------- ?terminal=1 opens Terminal Mode and runs `help` ---------- */
  if (/[?&]terminal=1(&|$)/.test(window.location.search)) {
    openTerm();
    run("help");
  }
})();
