/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Negative Wells, Zero Work!",
    "words": [
      [
        "Orbital free fall",
        "Astronauts float because station and crew fall around Earth together, not zero gravity"
      ],
      [
        "Gravitational potential well [HL]",
        "V_g = −GM/r is always negative with zero reference placed at infinity"
      ],
      [
        "Magnetic zero work",
        "Magnetic force stays perpendicular to velocity, changing direction only without altering speed"
      ],
      [
        "Electron left-hand flip",
        "Point your Fleming left-hand second finger opposite to a negative charge’s velocity"
      ],
      [
        "Parallel currents rule",
        "Same-direction parallel currents attract while opposite-direction currents repel with equal third-law forces"
      ]
    ],
    "qs": [
      {
        "q": "Why do astronauts float weightlessly aboard the International Space Station at 400 km altitude?",
        "o": [
          "Earth’s gravitational field drops to zero above the atmosphere",
          "Gravity is still ~89% as strong; both station and crew are in continuous free fall",
          "Centrifugal force cancels gravity completely in outer space",
          "Magnetic fields from Earth levitate the station"
        ],
        "a": 1,
        "e": "At 400 km altitude, g is still ~89% of surface strength; weightlessness is continuous free fall with zero normal contact force."
      },
      {
        "q": "How does a static uniform magnetic field affect a proton moving perpendicular to the field lines?",
        "o": [
          "Increases its speed and kinetic energy continuously",
          "Decreases its speed until it comes to rest",
          "Changes its velocity direction only while doing zero work",
          "Accelerates it along the magnetic field lines"
        ],
        "a": 2,
        "e": "Because F = qvB sin θ is always perpendicular to velocity, W = Fs cos 90° = 0: speed and kinetic energy stay constant."
      }
    ]
  },
  "gravity": {
    "title": "D.1 Gravitation, orbits & Kepler",
    "words": [
      [
        "Gravitational field strength (g)",
        "Gravitational force per unit mass: g = F/m = GM/r², pointing radially inward"
      ],
      [
        "Centre-to-centre distance (r)",
        "Always measure r from planet centre using r = R + h for altitude h"
      ],
      [
        "Circular orbital speed",
        "v = √(GM/r), independent of satellite mass; higher orbits always move slower"
      ],
      [
        "Kepler’s Third Law",
        "T² = (4π²/GM) r³ so T² ∝ r³ for satellites orbiting the same mass"
      ],
      [
        "Geostationary orbit",
        "Period 24 hours, directly above equator, moving west-to-east at r = 4.22 × 10⁷ m"
      ]
    ],
    "qs": [
      {
        "q": "Moon A orbits a gas giant at radius 2.0 × 10⁵ km with period 3.0 days. What is the period of Moon B orbiting the same planet at 8.0 × 10⁵ km?",
        "o": [
          "6.0 days",
          "12 days",
          "24 days",
          "48 days"
        ],
        "a": 2,
        "e": "Radius increases by 4×, so by Kepler’s Third Law (T_B/T_A)² = 4³ = 64, giving T_B/T_A = 8 and T_B = 8 × 3.0 = 24 days."
      },
      {
        "q": "Which three conditions must a geostationary satellite satisfy to stay fixed above one spot on Earth?",
        "o": [
          "Period 12 h, polar orbit, moving east-to-west",
          "Period 24 h, directly above the equator, moving west-to-east",
          "Period 24 h, directly above the equator, moving east-to-west",
          "Period 92.4 min, low altitude 400 km, circular orbit"
        ],
        "a": 1,
        "e": "A geostationary satellite matches Earth’s spin with T = 24 h (86 400 s), orbiting west-to-east directly above the equator."
      }
    ]
  },
  "potentials": {
    "title": "D.1–D.2 [HL] Potentials & escape",
    "words": [
      [
        "Gravitational potential (V_g) [HL]",
        "Work per unit mass from infinity: scalar V_g = −GM/r, always negative"
      ],
      [
        "Total orbital energy [HL]",
        "E_T = −GMm/(2r) < 0; drag lowers E_T, shrinks r, and increases speed"
      ],
      [
        "Escape velocity [HL]",
        "v_esc = √(2GM/r) = √2 · v_orb, independent of mass and launch direction"
      ],
      [
        "Electric potential (V_e) [HL]",
        "Work per unit positive charge from infinity: scalar V_e = kq/r carrying charge sign"
      ],
      [
        "Potential gradient [HL]",
        "g = −ΔV_g/Δr and E = −ΔV_e/Δr; fields point downhill perpendicular to equipotentials"
      ],
      [
        "Equipotential surface [HL]",
        "Points of identical potential; zero work along surface, wider gaps where field weakens"
      ]
    ],
    "qs": [
      {
        "q": "[HL] When atmospheric drag removes total mechanical energy from an orbiting satellite, what happens to its orbital radius r and speed v?",
        "o": [
          "r decreases and v decreases",
          "r decreases and v increases",
          "r increases and v decreases",
          "r stays constant while v decreases"
        ],
        "a": 1,
        "e": "Making E_T = −GMm/(2r) more negative forces r to shrink; since v = √(GM/r) and E_k = +GMm/(2r), the satellite speeds up."
      },
      {
        "q": "[HL] Point charges +4.0 μC and −2.0 μC sit 0.60 m apart. What is the electric potential at their midpoint (r = 0.30 m)?",
        "o": [
          "+6.0 × 10⁴ V",
          "−6.0 × 10⁴ V",
          "+1.8 × 10⁵ V",
          "0 V"
        ],
        "a": 0,
        "e": "Potential is a scalar: V_e = k(q₁ + q₂)/r = (8.99 × 10⁹ × +2.0 × 10⁻⁶) / 0.30 ≈ +6.0 × 10⁴ V."
      }
    ]
  },
  "elecfields": {
    "title": "D.2 Coulomb, Millikan & B-fields",
    "words": [
      [
        "Coulomb’s Law",
        "F = kq₁q₂/r²; equal-magnitude Newton third-law forces on both charges regardless of size"
      ],
      [
        "Electric field strength (E)",
        "Force per unit positive test charge: E = F/q, uniform E = V/d between plates"
      ],
      [
        "Charge quantization",
        "All free charges occur in integer multiples of elementary charge e = 1.60 × 10⁻¹⁹ C"
      ],
      [
        "Millikan oil-drop balance",
        "Hovering droplet obeys qV/d = mg, revealing q = ne across hundreds of drops"
      ],
      [
        "Right-Hand Grip Rule",
        "Wire: thumb = current, fingers = circular B; solenoid: fingers = current, thumb = North"
      ]
    ],
    "qs": [
      {
        "q": "A tiny oil drop hovers motionless between horizontal plates where the upper plate is +981 V and the lower plate is 0 V. What is the sign of the drop’s charge?",
        "o": [
          "Positive, because E points downward",
          "Negative, because upward electric force opposes downward E",
          "Neutral, because weight balances air pressure",
          "Either sign works at 981 V"
        ],
        "a": 1,
        "e": "E points downward from +981 V to 0 V; to exert an upward force balancing weight mg, the drop must be negatively charged."
      },
      {
        "q": "Two positive charges q₁ = +3.0 μC and q₂ = +12.0 μC are fixed 0.30 m apart. How far from q₁ is the net electric field zero?",
        "o": [
          "0.06 m",
          "0.10 m",
          "0.15 m",
          "0.20 m"
        ],
        "a": 1,
        "e": "Setting ((0.30 − x)/x)² = 12/3 = 4 and taking the square root gives (0.30 − x)/x = 2, so 3x = 0.30 and x = 0.10 m."
      }
    ]
  },
  "cyclotron": {
    "title": "D.3 Charges in B & mass spec",
    "words": [
      [
        "Lorentz magnetic force",
        "F = qvB sin θ, perpendicular to both v and B; zero if stationary"
      ],
      [
        "Fleming’s Left-Hand Rule (FBI)",
        "Thumb = Force, First = B-field, Second = positive current (reverse for electrons)"
      ],
      [
        "Cyclotron radius & period",
        "r = mv/(qB) and T = 2πm/(qB), with lap period completely independent of speed"
      ],
      [
        "Crossed-field velocity selector",
        "Opposite forces qE = qvB pass only speed v = E/B regardless of q, m"
      ],
      [
        "Spectrometer detector separation",
        "Semicircular paths hit at diameter 2r, so isotope gap equals Δd = 2(r₂ − r₁)"
      ]
    ],
    "qs": [
      {
        "q": "A proton enters uniform B at speed v and completes one circle in period T. A second proton enters at 2v. What are its radius and period?",
        "o": [
          "Radius 2r and period 2T",
          "Radius 2r and period T (unchanged)",
          "Radius 4r and period 2T",
          "Radius r/2 and period T/2"
        ],
        "a": 1,
        "e": "Since r = mv/(qB), doubling v doubles radius to 2r and circumference to 4πr, so T = 2πm/(qB) stays completely unchanged."
      },
      {
        "q": "How do the paths differ for a positive ion entering perpendicular to a uniform E-field versus a uniform B-field?",
        "o": [
          "Both follow circular paths at constant speed",
          "E-field gives a parabola with rising E_k; B-field gives a circle at constant E_k",
          "E-field gives a circle at constant E_k; B-field gives a parabola with rising E_k",
          "Both follow straight lines undeflected"
        ],
        "a": 1,
        "e": "Uniform E exerts a constant-direction force (parabola, speed rises); uniform B exerts force always perpendicular to v (circle, zero work)."
      }
    ]
  },
  "wires": {
    "title": "D.3 Currents & parallel wires",
    "words": [
      [
        "Force on a current wire",
        "F = BIL sin θ, derived by summing Lorentz forces on all drifting electrons"
      ],
      [
        "Parallel wire force per length",
        "F/L = μ₀I₁I₂/(2πr), with μ₀/(2π) = 2.00 × 10⁻⁷ N A⁻²"
      ],
      [
        "Same-direction attraction",
        "Parallel currents in the same direction attract; opposite-direction currents repel"
      ],
      [
        "Equal third-law cable forces",
        "Even when I₁ ≠ I₂, both parallel cables feel equal-magnitude opposite magnetic forces"
      ]
    ],
    "qs": [
      {
        "q": "Two long parallel cables 0.10 m apart carry 5.0 A and 8.0 A in the SAME direction. What is the magnetic force on a 2.0 m length of the 8.0 A cable?",
        "o": [
          "1.6 × 10⁻⁴ N repulsive",
          "1.6 × 10⁻⁴ N attractive toward the 5.0 A cable",
          "8.0 × 10⁻⁵ N attractive toward the 5.0 A cable",
          "3.2 × 10⁻⁴ N repulsive"
        ],
        "a": 1,
        "e": "F/L = (2.00 × 10⁻⁷ × 5.0 × 8.0)/0.10 = 8.0 × 10⁻⁵ N m⁻¹; multiplying by 2.0 m gives 1.6 × 10⁻⁴ N, attractive because currents flow in the same direction."
      },
      {
        "q": "If Wire 1 carries 5.0 A and parallel Wire 2 carries 20.0 A in the opposite direction, how do the magnetic forces on the two wires compare?",
        "o": [
          "Wire 2 feels four times more force than Wire 1, attracting",
          "Wire 1 feels four times more force than Wire 2, repelling",
          "Both wires feel equal-magnitude repulsive forces",
          "Both wires feel equal-magnitude attractive forces"
        ],
        "a": 2,
        "e": "Opposite currents repel, and by Newton’s Third Law and symmetry of μ₀I₁I₂/(2πr), both wires experience equal-magnitude opposite forces."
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
