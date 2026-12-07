/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Climb to Iron-56!",
    "words": [
      [
        "Binding energy peak",
        "Summit of E_B/A near Fe-56 and Ni-62 (~8.8 MeV/nucleon)"
      ],
      [
        "Spontaneous decay",
        "Radioactive decay unaffected by temperature, pressure, or chemical bonding"
      ],
      [
        "Moderator",
        "Light-nucleus medium slowing fast fission neutrons to thermal speeds"
      ],
      [
        "Control rods",
        "Boron or cadmium rods absorbing neutrons to regulate fission rate"
      ],
      [
        "Inverted HR axis",
        "HR diagram surface temperature increases to the left (hot left)"
      ]
    ],
    "qs": [
      {
        "q": "Why do both light-element fusion and heavy-element fission release nuclear energy?",
        "o": [
          "Total binding energy decreases so stored energy leaks out",
          "Products have higher binding energy per nucleon and lower rest mass",
          "Heating the nuclei lowers their binding energy barrier",
          "Free neutrons gain mass when absorbed into heavy nuclei"
        ],
        "a": 1,
        "e": "Both fusion (left of Fe-56) and fission (right of Fe-56) move products upward to higher E_B/A, lowering rest mass and releasing Δm c²."
      },
      {
        "q": "How does a massive main-sequence star's lifetime compare with the Sun's?",
        "o": [
          "Much longer because it starts with far more hydrogen fuel",
          "Exactly the same because all main-sequence stars burn at one rate",
          "Much shorter because luminosity scales as M³·⁵ while fuel scales as M",
          "Infinite until a planetary nebula strips its outer envelope"
        ],
        "a": 2,
        "e": "Main-sequence lifetime scales as τ ∝ M / L ∝ M⁻²·⁵, so massive stars burn fuel furiously and die far sooner."
      }
    ]
  },
  "binding": {
    "title": "E.3 [SL] Binding energy & decay",
    "words": [
      [
        "Mass defect (Δm)",
        "Difference between separated nucleons' total mass and bound nuclear mass"
      ],
      [
        "Binding energy (E_B)",
        "Minimum work required to completely separate a nucleus into free nucleons"
      ],
      [
        "Strong nuclear force",
        "Short-range attractive force (~1–2 fm, zero past ~3 fm) binding nucleons"
      ],
      [
        "Beta-minus (β⁻) decay",
        "Neutron turns into proton, electron, and electron antineutrino (ν̄_e)"
      ],
      [
        "Half-life (T_½)",
        "Average time for half of undecayed nuclei or corrected rate to halve"
      ]
    ],
    "qs": [
      {
        "q": "A helium-4 nucleus has mass defect Δm = 0.03039 u. Using 1 u = 931.5 MeV c⁻², what is its binding energy per nucleon?",
        "o": [
          "28.3 MeV nucleon⁻¹",
          "7.08 MeV nucleon⁻¹",
          "8.79 MeV nucleon⁻¹",
          "2.24 MeV nucleon⁻¹"
        ],
        "a": 1,
        "e": "Total binding energy E_B = 0.03039 × 931.5 = 28.31 MeV; dividing by A = 4 nucleons gives 7.08 MeV nucleon⁻¹."
      },
      {
        "q": "A GM tube reads 340 counts s⁻¹ near a source (T_½ = 12 h) while background is 20 counts s⁻¹. What does it read 36 h later?",
        "o": [
          "40 counts s⁻¹",
          "42.5 counts s⁻¹",
          "60 counts s⁻¹",
          "100 counts s⁻¹"
        ],
        "a": 2,
        "e": "Subtract background first (340 − 20 = 320 s⁻¹), halve 3 times (36/12 = 3 → 40 s⁻¹), then add background back (40 + 20 = 60 counts s⁻¹)."
      }
    ]
  },
  "decayhl": {
    "title": "E.3 [HL] Decay law & neutrinos",
    "words": [
      [
        "Decay constant (λ)",
        "Probability of decay of a single nucleus per unit time [HL]"
      ],
      [
        "Activity (A = λN)",
        "Number of nuclear decays per second measured in becquerels (Bq) [HL]"
      ],
      [
        "Linearized decay",
        "Plot of ln(A) versus t giving gradient −λ and intercept ln(A₀) [HL]"
      ],
      [
        "Discrete α / γ spectra",
        "Sharp emission energies proving nuclei possess quantized energy levels [HL]"
      ],
      [
        "Electron antineutrino",
        "Third neutral particle sharing β⁻ decay energy across continuous spectrum [HL]"
      ]
    ],
    "qs": [
      {
        "q": "[HL] A student plots ln(A) against time t (in minutes) and finds gradient −0.0500 min⁻¹. What are λ and T_½?",
        "o": [
          "λ = −0.0500 min⁻¹, T_½ = 20.0 min",
          "λ = 0.0500 min⁻¹, T_½ = 13.9 min",
          "λ = 0.0500 s⁻¹, T_½ = 13.9 s",
          "λ = 0.115 min⁻¹, T_½ = 6.0 min"
        ],
        "a": 1,
        "e": "From ln(A) = ln(A₀) − λt, gradient = −λ so λ = +0.0500 min⁻¹ and T_½ = ln(2)/0.0500 = 13.9 minutes."
      },
      {
        "q": "[HL] Why did the continuous kinetic energy spectrum of β⁻ electrons provide evidence for the antineutrino?",
        "o": [
          "A two-body decay fixes both kinetic energies uniquely by conservation laws",
          "Electrons lose random energy colliding with alpha particles inside the nucleus",
          "Beta decay violates conservation of electric charge without a third particle",
          "Nuclei have continuous unquantized energy bands for beta emission"
        ],
        "a": 0,
        "e": "Conserving energy and momentum in a two-body decay allows only one electron energy; a third neutral particle (ν̄_e) shares E_max continuously."
      }
    ]
  },
  "fission": {
    "title": "E.4 [SL] Nuclear fission & reactors",
    "words": [
      [
        "Thermal neutron",
        "Slow neutron (~0.025 eV) readily captured by U-235 to induce fission"
      ],
      [
        "Critical mass",
        "Minimum fissile mass and geometry needed for self-sustaining chain reaction"
      ],
      [
        "Moderator",
        "Water or graphite slowing fast neutrons via elastic collisions with light nuclei"
      ],
      [
        "Control rods",
        "Movable boron or cadmium rods absorbing neutrons to tune reactor power"
      ],
      [
        "Heat exchanger",
        "Transfers core thermal energy to steam while isolating radioactive primary coolant"
      ]
    ],
    "qs": [
      {
        "q": "Why must a nuclear reactor moderator use light nuclei (like ¹H, ²H, or ¹²C) instead of heavy nuclei like lead?",
        "o": [
          "Light nuclei absorb all fast neutrons immediately to stop meltdowns",
          "Elastic collisions transfer maximum kinetic energy when target mass matches neutron mass",
          "Heavy nuclei turn into fissile U-235 when struck by fast neutrons",
          "Light nuclei convert thermal neutrons directly into high-voltage AC electricity"
        ],
        "a": 1,
        "e": "In a head-on elastic collision, KE transfer fraction 4mM/(m+M)² peaks when M ≈ m; heavy nuclei simply bounce neutrons back at full speed."
      },
      {
        "q": "A fission reactor generates 900 MW of electrical power at 30% overall efficiency. What thermal power must the core produce?",
        "o": [
          "270 MW",
          "630 MW",
          "2700 MW",
          "3000 MW"
        ],
        "a": 3,
        "e": "Since P_elec = η P_th, divide by efficiency: P_th = 900 / 0.30 = 3000 MW."
      }
    ]
  },
  "fusion": {
    "title": "E.5 [SL] Fusion, parallax & light",
    "words": [
      [
        "Proton–proton chain",
        "Solar core fusion converting 4 protons into He-4 plus ~26.7 MeV"
      ],
      [
        "Hydrostatic equilibrium",
        "Inward gravity balanced by outward radiation and thermal gas pressure"
      ],
      [
        "Stellar parallax (p)",
        "Half the 6-month angular shift (1 AU baseline); d(pc) = 1/p(arcsec)"
      ],
      [
        "Wien's law",
        "λ_max T = 2.90 × 10⁻³ m K linking peak wavelength to temperature"
      ],
      [
        "Stefan–Boltzmann law",
        "Stellar luminosity L = 4π R² σ T⁴ with brightness b = L/(4π d²)"
      ]
    ],
    "qs": [
      {
        "q": "Why does nuclear fusion in stellar cores require temperatures near 10⁷ K and high density?",
        "o": [
          "Protons need high KE (plus tunnelling) to beat Coulomb repulsion into strong-force range",
          "High temperature slows protons down so they can be captured like thermal neutrons",
          "Protons attract each other electrostatically only above 10⁷ K",
          "High density removes all radiation pressure from the stellar core"
        ],
        "a": 0,
        "e": "Positively charged nuclei repel electrostatically; ~10⁷ K (with quantum tunnelling) gets them within ~10⁻¹⁵ m strong-force range, while high density ensures frequent collisions."
      },
      {
        "q": "A nearby star exhibits a parallax angle p = 0.050 arcsec. What is its distance in parsecs and metres (1 pc = 3.09 × 10¹⁶ m)?",
        "o": [
          "0.050 pc (1.55 × 10¹⁵ m)",
          "10 pc (3.09 × 10¹⁷ m)",
          "20 pc (6.18 × 10¹⁷ m)",
          "40 pc (1.24 × 10¹⁸ m)"
        ],
        "a": 2,
        "e": "d = 1 / p = 1 / 0.050 = 20 pc; multiplying by 3.09 × 10¹⁶ m pc⁻¹ gives 6.18 × 10¹⁷ m."
      }
    ]
  },
  "hrstars": {
    "title": "E.5 [SL] HR diagram & star fates",
    "words": [
      [
        "HR diagram",
        "Log luminosity versus inverted log surface temperature (O–B–A–F–G–K–M)"
      ],
      [
        "Constant-radius lines",
        "Diagonal HR lines sloping down-right; larger stellar radii sit upper-right"
      ],
      [
        "Chandrasekhar limit",
        "Maximum white dwarf mass (~1.4 M_☉) supported by electron degeneracy pressure"
      ],
      [
        "Type II Supernova",
        "Core-collapse explosion past endothermic Fe-56 forging elements heavier than iron"
      ],
      [
        "Oppenheimer–Volkoff limit",
        "Maximum neutron star mass (~2–3 M_☉) before collapsing into a black hole"
      ]
    ],
    "qs": [
      {
        "q": "Red giant X has surface temperature T_X = ½ T_☉ and luminosity L_X = 100 L_☉. What is its radius ratio R_X / R_☉?",
        "o": [
          "20",
          "40",
          "100",
          "400"
        ],
        "a": 1,
        "e": "Using L_X/L_☉ = (R_X/R_☉)²(T_X/T_☉)⁴ gives 100 = (R_X/R_☉)²(1/2)⁴ = (R_X/R_☉)²/16, so (R_X/R_☉)² = 1600 and R_X/R_☉ = 40."
      },
      {
        "q": "Why does a massive red supergiant's core collapse catastrophically once silicon fuses into iron-56?",
        "o": [
          "Iron-56 has zero gravitational pull on the outer stellar layers",
          "Fusing iron-56 is endothermic past the binding-energy peak, so outward pressure vanishes",
          "Iron-56 undergoes spontaneous alpha decay into hydrogen",
          "Electron degeneracy pressure pushes the star into a planetary nebula"
        ],
        "a": 1,
        "e": "Fe-56 sits at the binding energy per nucleon peak; fusing iron absorbs energy instead of releasing it, collapsing radiation pressure instantly."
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
