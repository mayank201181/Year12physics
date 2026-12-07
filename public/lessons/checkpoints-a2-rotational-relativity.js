/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Spin Faster, Tick Slower",
    "words": [
      [
        "Torque unit (N m)",
        "Turning effect measured in newton metres, never in joules"
      ],
      [
        "Rolling race winner",
        "Solid cylinders beat thin hoops down ramps regardless of mass"
      ],
      [
        "Proper time (Δt₀)",
        "Shortest time interval; moving clocks tick slow so Δt = γΔt₀"
      ],
      [
        "Proper length (L₀)",
        "Longest rest-frame length; parallel moving lengths shrink to L₀/γ"
      ],
      [
        "Minkowski simultaneity",
        "Lines of constant t′ run parallel to the tilted x′-axis"
      ]
    ],
    "qs": [
      {
        "q": "What is the correct SI unit to write for torque (τ = Fr sin θ) in IB Physics?",
        "o": [
          "J (joules)",
          "N m (newton metres)",
          "kg m s⁻¹",
          "W (watts)"
        ],
        "a": 1,
        "e": "Although base units match joules, torque is a vector turning effect, so always write N m."
      },
      {
        "q": "On a Minkowski diagram for frame S′ moving at +v, how do lines of simultaneous events in S′ run?",
        "o": [
          "Flat and horizontal, parallel to x",
          "Vertical, parallel to ct",
          "Parallel to the tilted x′-axis",
          "Along the 45° light cone only"
        ],
        "a": 2,
        "e": "Both ct′ and x′ scissor toward 45°, and lines of constant t′ run parallel to x′."
      }
    ]
  },
  "torque": {
    "title": "A.4 Torque, equilibrium & SUVAT",
    "words": [
      [
        "Torque (τ = Fr sin θ)",
        "Turning effectiveness of a force about a pivot, in N m"
      ],
      [
        "Couple (τ = Fd)",
        "Two equal, opposite, parallel forces giving zero net force and pivot-independent torque"
      ],
      [
        "Radians (rad)",
        "Mandatory angle unit for s = rθ, v = rω, and rotational SUVAT"
      ],
      [
        "Static equilibrium",
        "Requires both zero net force (ΣF = 0) and zero net torque (Στ = 0)"
      ],
      [
        "Dual disc acceleration",
        "Spinning points feel tangential rα perpendicular to centripetal ω²r"
      ]
    ],
    "qs": [
      {
        "q": "A flywheel accelerates uniformly from rest to 600 rev min⁻¹ in 8.0 s. What is its angular acceleration α?",
        "o": [
          "75.0 rad s⁻²",
          "7.85 rad s⁻²",
          "62.8 rad s⁻²",
          "1.25 rad s⁻²"
        ],
        "a": 1,
        "e": "Convert first: ω_f = (600 × 2π)/60 = 20π rad s⁻¹, so α = 20π / 8.0 = 2.5π ≈ 7.85 rad s⁻²."
      },
      {
        "q": "Why should you place the pivot at the hinge when solving a hinged-beam static equilibrium problem?",
        "o": [
          "The cable tension disappears from the equation",
          "The beam weight becomes zero at the hinge",
          "Unknown hinge reaction forces have r = 0 and exert zero torque",
          "Couples only exist when the pivot sits at a wall"
        ],
        "a": 2,
        "e": "Choosing the hinge as pivot sets r = 0 for unknown hinge reactions, eliminating them from Στ = 0."
      }
    ]
  },
  "inertia": {
    "title": "A.4 Inertia, angular momentum & energy",
    "words": [
      [
        "Moment of inertia (I)",
        "Σ m_i r_i²; resistance to angular acceleration about a chosen axis"
      ],
      [
        "Rotational 2nd law",
        "Net external torque equals moment of inertia times angular acceleration (τ = Iα)"
      ],
      [
        "Angular momentum (L)",
        "L = Iω; conserved (I₁ω₁ = I₂ω₂) when net external torque is zero"
      ],
      [
        "Angular impulse (ΔL)",
        "Torque times time (τΔt), equal to the area under a torque–time graph"
      ],
      [
        "Rotational KE",
        "½Iω² or L²/(2I); increases when L stays fixed and I decreases"
      ]
    ],
    "qs": [
      {
        "q": "Moving a point mass twice as far from the axis of rotation changes its contribution to moment of inertia I by what factor?",
        "o": [
          "2 times larger",
          "4 times larger",
          "Half as large",
          "Unchanged if total mass stays fixed"
        ],
        "a": 1,
        "e": "Because I = Σ m_i r_i² depends on r squared, doubling r quadruples its contribution to I."
      },
      {
        "q": "A spinning ice skater pulls her arms inward with zero external torque. What happens to L and E_(k,rot)?",
        "o": [
          "Both L and E_(k,rot) remain constant",
          "L decreases while E_(k,rot) stays constant",
          "L stays constant while E_(k,rot) increases due to muscular work",
          "Both L and E_(k,rot) increase together"
        ],
        "a": 2,
        "e": "Zero external torque conserves L = Iω, while E_k = L²/(2I) increases because her muscles do internal work."
      }
    ]
  },
  "rolling": {
    "title": "A.4 Rolling without slipping",
    "words": [
      [
        "No-slip constraint",
        "Bottom contact point has zero instantaneous velocity, giving v = Rω and a = Rα"
      ],
      [
        "Zero-work static friction",
        "Supplies rolling torque while dissipating zero energy since contact velocity is zero"
      ],
      [
        "Shape factor (c)",
        "Dimensionless ratio c = I/(mR²) determining rolling speed down a slope"
      ],
      [
        "Rolling speed formula",
        "v = √(2gh/(1+c)); mass m and radius R cancel completely"
      ]
    ],
    "qs": [
      {
        "q": "Four bodies roll without slipping from rest down the same ramp. Which reaches the bottom FIRST?",
        "o": [
          "Thin hollow hoop (c = 1)",
          "Thin hollow spherical shell (c = 2/3)",
          "Solid cylinder (c = 1/2)",
          "Solid sphere (c = 2/5)"
        ],
        "a": 3,
        "e": "Smaller c = I/(mR²) puts less energy into rotation and more into forward speed: 2/5 < 1/2 < 2/3 < 1."
      },
      {
        "q": "Why does static friction do ZERO work on a cylinder rolling without slipping down an incline?",
        "o": [
          "Static friction equals zero on every inclined plane",
          "The contact point has zero instantaneous velocity relative to the ramp",
          "Static friction always acts perpendicular to the ramp surface",
          "Kinetic energy is not affected by rotation on a slope"
        ],
        "a": 1,
        "e": "At contact, forward +v cancels backward −Rω, so v_contact = 0 and power P = f_s · 0 = 0."
      }
    ]
  },
  "postulates": {
    "title": "A.5 Galilean crisis & postulates",
    "words": [
      [
        "Inertial reference frame",
        "Non-accelerating frame in which Newton's first law holds"
      ],
      [
        "Galilean transformations",
        "Classical rules x′ = x−vt, t′ = t, u′ = u−v assuming absolute time"
      ],
      [
        "Einstein's 1st postulate",
        "Laws of physics have the same form in all inertial frames"
      ],
      [
        "Einstein's 2nd postulate",
        "Vacuum speed of light c is identical for all inertial observers"
      ],
      [
        "Lorentz factor (γ)",
        "1/√(1−v²/c²) ≥ 1; equals 1.25 at 0.60c and 5/3 at 0.80c"
      ]
    ],
    "qs": [
      {
        "q": "Why do Galilean transformations clash with Maxwell's electromagnetism and the Michelson–Morley experiment?",
        "o": [
          "Galilean transforms fail to keep Newton's F = ma invariant",
          "Galilean velocity addition predicts u′ = c − v ≠ c for light",
          "Galilean transforms require time dilation at low speeds",
          "Maxwell's equations only apply in accelerating frames"
        ],
        "a": 1,
        "e": "Applying u′ = u − v to light gives c − v instead of Maxwell's invariant vacuum speed c."
      },
      {
        "q": "In the light-clock thought experiment, why does frame S measure a longer tick Δt than rest frame S′?",
        "o": [
          "Light slows down inside a moving clock",
          "The mirrors shrink perpendicular to the motion",
          "Light travels a longer diagonal path at the exact same speed c",
          "Gravity bends the light beam sideways in S"
        ],
        "a": 2,
        "e": "Because c is invariant along the longer diagonal path, Pythagoras gives (cΔt)² = (cΔt₀)² + (vΔt)² ⇒ Δt = γΔt₀."
      }
    ]
  },
  "dilation": {
    "title": "A.5 Time dilation, length & muons",
    "words": [
      [
        "Proper time (Δt₀)",
        "Time measured by ONE clock present at both events (always shortest)"
      ],
      [
        "Time dilation",
        "Δt = γΔt₀ ≥ Δt₀; moving clocks tick more slowly than rest clocks"
      ],
      [
        "Proper length (L₀)",
        "Length measured in the object's rest frame (always longest)"
      ],
      [
        "Length contraction",
        "L = L₀/γ ≤ L₀; shrinks ONLY dimensions parallel to velocity"
      ],
      [
        "Atmospheric muons",
        "Time dilation in Earth's frame and length contraction in the muon's frame"
      ]
    ],
    "qs": [
      {
        "q": "A starship flies to a star 4.80 ly away (proper distance) at 0.800c (γ = 5/3). What journey time do the astronauts measure?",
        "o": [
          "6.00 years",
          "10.0 years",
          "3.60 years",
          "2.88 years"
        ],
        "a": 2,
        "e": "Earth time is 4.80/0.800 = 6.00 yr; the ship clock is at both events, so proper time Δt₀ = 6.00/(5/3) = 3.60 yr."
      },
      {
        "q": "How does the MUON'S OWN REST FRAME explain why cosmic-ray muons reach sea level from 10.0 km up?",
        "o": [
          "The muon's proper lifetime stretches from 2.20 μs to 22.0 μs",
          "The 10.0 km atmosphere contracts parallel to motion to ~1.00 km",
          "The speed of light increases above c inside Earth's atmosphere",
          "The atmosphere expands to 100 km while the muon slows down"
        ],
        "a": 1,
        "e": "In the muon frame, it lives τ₀ = 2.20 μs, while the moving 10.0 km atmosphere contracts to L = L₀/γ ≈ 1.00 km."
      }
    ]
  },
  "minkowski": {
    "title": "A.5 Lorentz, velocities & Minkowski",
    "words": [
      [
        "Relativity of simultaneity",
        "Events simultaneous in S occur at different times in S′ via −vx/c²"
      ],
      [
        "Lorentz transformations",
        "x′ = γ(x−vt) and t′ = γ(t−vx/c²); flip v for inverse"
      ],
      [
        "Velocity addition",
        "u′ = (u−v)/(1−uv/c²); keeps c invariant so no relative speed exceeds c"
      ],
      [
        "Spacetime interval (Δs)²",
        "(cΔt)² − (Δx)²; invariant across all inertial frames (timelike, lightlike, spacelike)"
      ],
      [
        "Minkowski axis tilt",
        "Both ct′ and x′ scissor toward 45° by θ = tan⁻¹(v/c)"
      ]
    ],
    "qs": [
      {
        "q": "In Earth's frame, ship A moves at +0.80c and ship B moves at −0.60c. What is ship B's velocity measured by ship A?",
        "o": [
          "−1.40c",
          "−0.946c",
          "−0.20c",
          "−1.00c"
        ],
        "a": 1,
        "e": "Using u′ = (u − v)/(1 − uv/c²): (−0.60c − 0.80c)/(1 − (−0.60)(0.80)) = −1.40c / 1.48 ≈ −0.946c."
      },
      {
        "q": "Two events A and B lie on the same horizontal line (same ct) on a Minkowski diagram, with x_B > x_A. In frame S′ moving at +v, which occurs FIRST?",
        "o": [
          "Events A and B remain simultaneous in S′",
          "Event A occurs earlier than Event B",
          "Event B occurs earlier than Event A",
          "Neither event can be plotted on S′ axes"
        ],
        "a": 2,
        "e": "Drawing lines parallel to the tilted x′-axis from A and B hits the ct′-axis lower for B, so B happens before A."
      }
    ]
  }
};

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
