/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Charge Stays, Volts Drop!",
    "words": [
      [
        "Charge conservation",
        "Electric current stays conserved everywhere around a loop; never used up"
      ],
      [
        "Chord ratio (R = V/I)",
        "Resistance at any I–V point equals V/I; on a curve, not the inverse tangent slope"
      ],
      [
        "Parallel reciprocal",
        "Always invert 1/R_p at the end; R_p is below smallest branch"
      ],
      [
        "Reversed cell resistance",
        "Flipping a series cell subtracts EMF, yet internal resistances always add"
      ],
      [
        "Voltmeter loading",
        "A finite-resistance meter in parallel lowers branch resistance and measured voltage"
      ]
    ],
    "qs": [
      {
        "q": "How should you find resistance at a point (V, I) on a curved filament lamp I–V graph?",
        "o": [
          "Take 1 divided by the local tangent gradient dI/dV",
          "Compute the coordinate chord ratio R = V / I at that point",
          "Measure the area underneath the I–V curve up to V",
          "Subtract the threshold voltage before dividing by current"
        ],
        "a": 1,
        "e": "Electrical resistance at ANY point on an I–V curve is always the coordinate ratio R = V/I (inverse chord slope from the origin), never 1/(dI/dV)."
      },
      {
        "q": "When one cell in a series battery pack is reversed, what happens to total EMF and internal resistance?",
        "o": [
          "Both total EMF and total internal resistance subtract",
          "Total EMF adds while internal resistance subtracts",
          "Total EMF subtracts (ε₁ − ε₂), while internal resistances still add (r₁ + r₂)",
          "Both total EMF and internal resistance remain unchanged"
        ],
        "a": 2,
        "e": "Reversing a cell opposes the EMF (ε₁ − ε₂), but charge still suffers collisions inside both electrolytes so internal resistances ALWAYS add (r₁ + r₂)."
      }
    ]
  },
  "current": {
    "title": "B.5 Current, drift speed & I–V curves",
    "words": [
      [
        "Electric current (I)",
        "Rate of flow of electric charge past a point: I = Δq/Δt"
      ],
      [
        "Drift velocity (I = nAvq)",
        "Slow average speed of free electrons moving opposite to conventional current"
      ],
      [
        "Potential difference (V)",
        "Electrical energy transferred to other forms per coulomb: V = W/q"
      ],
      [
        "Ohm's law",
        "Current is directly proportional to potential difference at constant temperature"
      ],
      [
        "Filament lamp heating",
        "Higher current widens lattice vibrations, increasing electron collisions and resistance"
      ]
    ],
    "qs": [
      {
        "q": "If free electrons in copper drift at barely 0.12 mm s⁻¹, why does a ceiling lamp light instantly?",
        "o": [
          "Electrons accelerate to the speed of light inside tungsten filaments",
          "Closing the switch establishes an electric field near light speed, nudging all electrons together",
          "Conventional positive protons travel much faster than electrons through copper",
          "The switch pushes new electrons all the way from the battery instantly"
        ],
        "a": 1,
        "e": "Closing the switch sends an electric field throughout the wire near light speed, nudging all free electrons already in the filament to drift simultaneously like water in a full hose."
      },
      {
        "q": "A filament lamp carries 0.40 A at 2.0 V and 0.60 A at 6.0 V. What is its resistance at 6.0 V?",
        "o": [
          "20.0 Ω using ΔV / ΔI",
          "5.0 Ω using the initial ratio",
          "10.0 Ω using R = V / I = 6.0 / 0.60",
          "3.6 Ω using V × I"
        ],
        "a": 2,
        "e": "At 6.0 V, R = V/I = 6.0 / 0.60 = 10.0 Ω. Computing ΔV/ΔI = 4.0/0.20 = 20 Ω gives only the differential slope, not the resistance."
      }
    ]
  },
  "power": {
    "title": "B.5 Resistivity, wire scaling & power",
    "words": [
      [
        "Resistivity (ρ)",
        "Intrinsic material resistance property at fixed temperature, measured in Ω m"
      ],
      [
        "Constant-volume stretch",
        "Stretching a wire to 2L halves its area, quadrupling resistance to 4R"
      ],
      [
        "Diameter scaling",
        "Since A = πd²/4, halving wire diameter divides area by four"
      ],
      [
        "Series vs parallel power",
        "Use P = I²R in series (same I) and P = V²/R in parallel (same V)"
      ],
      [
        "Grid cable heating",
        "Stepping transmission voltage up 10× cuts current 10× and I²R loss 100×"
      ]
    ],
    "qs": [
      {
        "q": "Two resistors (4 Ω and 12 Ω) are wired in PARALLEL across a fixed 12 V supply. Which dissipates more power?",
        "o": [
          "The 4 Ω resistor, because V is constant and P = V²/R gives 36 W vs 12 W",
          "The 12 Ω resistor, because P = I²R always favours higher resistance",
          "Both dissipate identical power since they share the same 12 V supply",
          "Neither dissipates power unless wired in series"
        ],
        "a": 0,
        "e": "In parallel both resistors share the same potential difference V, so P = V²/R means the smaller resistor dissipates more power (144/4 = 36 W vs 144/12 = 12 W)."
      },
      {
        "q": "A nichrome wire of resistance 22.0 Ω is replaced by a same-alloy wire with twice the length and twice the diameter. New resistance?",
        "o": [
          "44.0 Ω",
          "22.0 Ω",
          "5.5 Ω",
          "11.0 Ω"
        ],
        "a": 3,
        "e": "Since R = ρL/A and A ∝ d², doubling length multiplies R by 2 while doubling diameter multiplies area by 4: net factor 2/4 = 1/2, so 22.0 / 2 = 11.0 Ω."
      }
    ]
  },
  "kirchhoff": {
    "title": "B.5 Kirchhoff's laws & networks",
    "words": [
      [
        "Kirchhoff's 1st Law (KCL)",
        "Sum of currents entering any junction equals sum leaving: charge conservation"
      ],
      [
        "Kirchhoff's 2nd Law (KVL)",
        "Sum of EMFs equals sum of potential drops around any closed loop"
      ],
      [
        "Ideal ammeter",
        "Zero resistance wired in series so it causes zero voltage drop"
      ],
      [
        "Ideal voltmeter",
        "Infinite resistance wired in parallel so it draws zero circuit current"
      ],
      [
        "Short-circuit switch",
        "Closing a parallel switch drops lamp voltage to 0 V, raising total I"
      ]
    ],
    "qs": [
      {
        "q": "An 18 V ideal battery drives a 3.0 Ω resistor in series with parallel 4.0 Ω and 12.0 Ω resistors. What is the current in the 12.0 Ω branch?",
        "o": [
          "3.0 A",
          "2.25 A",
          "0.75 A",
          "1.50 A"
        ],
        "a": 2,
        "e": "Parallel R_p = (4×12)/(4+12) = 3.0 Ω, R_tot = 6.0 Ω, I_tot = 18/6.0 = 3.0 A, V_p = 9.0 V, so I₁₂ = 9.0/12.0 = 0.75 A."
      },
      {
        "q": "Two 10 kΩ series resistors sit across 12.0 V. What does a non-ideal 10 kΩ voltmeter read across one resistor?",
        "o": [
          "6.0 V, because the meter does not affect the circuit",
          "4.0 V, because the parallel pair drops to 5.0 kΩ",
          "8.0 V, because the meter adds extra series resistance",
          "12.0 V, because the resistor is short-circuited"
        ],
        "a": 1,
        "e": "10 kΩ in parallel with 10 kΩ gives 5.0 kΩ, making total resistance 15 kΩ, so V_m = 12.0 × 5.0/15.0 = 4.0 V (2.0 V below unloaded 6.0 V)."
      }
    ]
  },
  "emf": {
    "title": "B.5 EMF, internal resistance & cells",
    "words": [
      [
        "Electromotive force (ε)",
        "Chemical or non-electrical energy converted to electrical energy per coulomb by source"
      ],
      [
        "Internal resistance (r)",
        "Opposition inside a real cell's electrolyte and plates causing lost volts Ir"
      ],
      [
        "Terminal p.d. (V = ε − Ir)",
        "Voltage measured across cell terminals; equals ε only at open circuit"
      ],
      [
        "V–I graph features",
        "y-intercept equals ε, gradient equals −r, and x-intercept equals short-circuit current ε/r"
      ],
      [
        "Charging a secondary cell",
        "Forcing current backwards into the + terminal makes terminal p.d. V = ε + Ir"
      ],
      [
        "Maximum power transfer",
        "Load power peaks at R = r with P_max = ε²/(4r) and 50% efficiency"
      ]
    ],
    "qs": [
      {
        "q": "A 12.6 V car battery drops to 9.6 V when the starter motor draws 150 A. What is the battery's internal resistance r?",
        "o": [
          "0.020 Ω",
          "0.064 Ω",
          "0.084 Ω",
          "50 Ω"
        ],
        "a": 0,
        "e": "Lost volts Ir = 12.6 − 9.6 = 3.0 V, so r = 3.0 / 150 = 0.020 Ω."
      },
      {
        "q": "A 12.0 V cell with internal resistance r = 1.5 Ω delivers maximum power to an external resistor R. What are R and P_max?",
        "o": [
          "R = 3.0 Ω and P_max = 12 W",
          "R = 1.5 Ω and P_max = 48 W",
          "R = 0.75 Ω and P_max = 36 W",
          "R = 1.5 Ω and P_max = 24 W"
        ],
        "a": 3,
        "e": "Maximum load power requires R = r = 1.5 Ω, giving I = 12.0/3.0 = 4.0 A and P_max = 4.0² × 1.5 = 24 W (50% efficiency)."
      }
    ]
  },
  "dividers": {
    "title": "B.5 Potential dividers, sensors & faults",
    "words": [
      [
        "Potential divider",
        "Two series resistors splitting supply voltage in proportion to resistance: V₁/V₂ = R₁/R₂"
      ],
      [
        "Potentiometer",
        "Three-terminal sliding divider varying V_out smoothly all the way from 0 V to V_in"
      ],
      [
        "NTC thermistor",
        "Semiconductor whose resistance drops sharply when heated as free carrier density surges"
      ],
      [
        "LDR (Light-Dependent Resistor)",
        "Semiconductor whose resistance falls sharply as light photons free more charge carriers"
      ],
      [
        "Loaded divider",
        "Parallel load R_L across R₂ reduces effective bottom resistance and lowers V_out"
      ],
      [
        "Open-circuit fault",
        "Zero current everywhere; voltmeter reads 0 V on intact resistors, full ε across break"
      ]
    ],
    "qs": [
      {
        "q": "A 9.0 V streetlight divider has fixed R₁ = 4.0 kΩ and an LDR (R₂). At what LDR resistance does V_out across the LDR reach 6.0 V?",
        "o": [
          "2.0 kΩ",
          "8.0 kΩ",
          "6.0 kΩ",
          "12.0 kΩ"
        ],
        "a": 1,
        "e": "V₁ = 9.0 − 6.0 = 3.0 V and V₂ = 6.0 V = 2V₁, so by V₁/V₂ = R₁/R₂ we get R₂ = 2R₁ = 8.0 kΩ."
      },
      {
        "q": "In a series circuit with an open-circuit break (blown lamp), what does an ideal voltmeter read across the open break?",
        "o": [
          "0 V because no current flows through the break",
          "Half the supply EMF",
          "The full supply EMF ε, because zero volts drop across intact resistors",
          "Infinite voltage due to infinite break resistance"
        ],
        "a": 2,
        "e": "Because I = 0 A everywhere, IR = 0 V across every intact resistor, leaving the full supply EMF ε across the open break."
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
