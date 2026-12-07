/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Bend to the Normal, Mind the Shift!",
    "words": [
      [
        "Normal line",
        "Reference line perpendicular to a boundary where all refraction angles are measured"
      ],
      [
        "Constant frequency (f)",
        "Wave frequency stays unchanged across boundaries; only speed and wavelength scale"
      ],
      [
        "Single-slit first minimum [HL]",
        "θ = λ/b gives half-width of central maximum in radians, not degrees"
      ],
      [
        "Open–closed pipe harmonics",
        "Closed node and open antinode permit odd harmonics only: 1, 3, 5"
      ],
      [
        "Approaching source sign [HL]",
        "Use v − u_s in the denominator to produce a higher observed frequency"
      ]
    ],
    "qs": [
      {
        "q": "When monochromatic light enters glass from air, which wave property stays strictly constant?",
        "o": [
          "Wavelength λ",
          "Wave speed v",
          "Frequency f",
          "Angle to the normal θ"
        ],
        "a": 2,
        "e": "Frequency f is fixed by the source and never changes across a boundary; speed v and wavelength λ decrease proportionally in glass."
      },
      {
        "q": "What is the distance between two adjacent nodes on a standing wave?",
        "o": [
          "One full wavelength λ",
          "Half a wavelength (λ/2)",
          "One quarter of a wavelength (λ/4)",
          "Two wavelengths (2λ)"
        ],
        "a": 1,
        "e": "One full wavelength contains two loops (three nodes), so adjacent nodes are always separated by λ/2."
      }
    ]
  },
  "refract": {
    "title": "C.3 Refraction, Snell's law & TIR",
    "words": [
      [
        "Wavefront and ray",
        "Wavefronts join points in phase; rays show energy flow perpendicular to wavefronts"
      ],
      [
        "Snell's law",
        "n₁ sin θ₁ = n₂ sin θ₂ linking refractive indices and normal angles"
      ],
      [
        "Critical angle (θ_c)",
        "Incidence angle where refracted ray skims boundary at 90°: sin θ_c = n₂/n₁"
      ],
      [
        "Total Internal Reflection (TIR)",
        "100% internal reflection requiring n₁ > n₂ and incidence angle θ₁ > θ_c"
      ],
      [
        "Diffraction",
        "Wave spreading past apertures strongest when b ≈ λ; v, f, λ unchanged"
      ]
    ],
    "qs": [
      {
        "q": "An optical fibre has core n₁ = 1.52 and cladding n₂ = 1.44. What is the critical angle θ_c at the core–cladding boundary?",
        "o": [
          "41.8°",
          "71.3°",
          "18.7°",
          "TIR cannot occur"
        ],
        "a": 1,
        "e": "Because n₁ = 1.52 > n₂ = 1.44, sin θ_c = 1.44 / 1.52 = 0.9474, giving θ_c = 71.3°."
      },
      {
        "q": "When a wave diffracts through a narrow aperture of width b ≈ λ, which wave properties change?",
        "o": [
          "Speed v decreases while frequency f stays constant",
          "Wavelength λ increases to fill the geometric shadow",
          "Only wavefront direction spreads; v, f, and λ remain unchanged",
          "Both frequency f and speed v decrease"
        ],
        "a": 2,
        "e": "Diffraction changes neither wave speed, frequency, nor wavelength—only the direction and shape of the wavefronts spread."
      }
    ]
  },
  "slits": {
    "title": "C.3 Superposition & double-slit",
    "words": [
      [
        "Principle of superposition",
        "Resultant displacement at overlap equals the vector sum of individual displacements"
      ],
      [
        "Coherent sources",
        "Waves maintaining a constant phase difference, which requires identical frequency"
      ],
      [
        "Constructive interference",
        "Path difference Δ = nλ (phase 2πn) producing bright interference maxima"
      ],
      [
        "Destructive interference",
        "Path difference Δ = (n + ½)λ (odd π phase) producing dark minima"
      ],
      [
        "Fringe spacing (s = λD/d)",
        "Uniform double-slit bright fringe separation valid when D ≫ d"
      ]
    ],
    "qs": [
      {
        "q": "In Young's double-slit experiment (λ = 632 nm, d = 0.40 mm, D = 2.50 m), what is the distance from the central bright fringe to the 4th bright fringe?",
        "o": [
          "3.95 mm",
          "11.85 mm",
          "15.8 mm",
          "19.75 mm"
        ],
        "a": 2,
        "e": "One spacing is s = (632×10⁻⁹ × 2.50)/(0.40×10⁻³) = 3.95 mm. From 0th (central) to 4th bright fringe spans 4s = 15.8 mm."
      },
      {
        "q": "What happens to Young's double-slit fringe spacing s if you increase slit separation d, or submerge the setup in water (n = 1.33)?",
        "o": [
          "Both changes make the fringes narrower and closer together",
          "Both changes make the fringes wider apart",
          "Increasing d widens fringes; water narrows them",
          "Submerging in water has no effect since frequency stays fixed"
        ],
        "a": 0,
        "e": "In s = λD/d, increasing d reduces s inversely, while water shrinks λ to λ/n, making fringes tighter in both cases."
      }
    ]
  },
  "grating": {
    "title": "C.3 [HL] Single-slit & gratings",
    "words": [
      [
        "Single-slit first minimum [HL]",
        "θ ≈ λ/b in radians; central maximum has full angular width 2λ/b"
      ],
      [
        "Double-slit modulation [HL]",
        "Fine interference fringes multiplied by the overarching single-slit diffraction envelope"
      ],
      [
        "Missing orders [HL]",
        "Double-slit maxima extinguished on single-slit minima where n/m = d/b"
      ],
      [
        "Diffraction grating law [HL]",
        "Principal maxima at nλ = d sin θ with d = 1/(lines per metre)"
      ],
      [
        "Maximum observable order [HL]",
        "Highest visible integer order n_max = floor(d/λ), always rounded down"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Two slits have width b = 0.080 mm and centre-to-centre separation d = 0.32 mm. Which is the first missing interference order, and how many bright fringes lie inside the central diffraction envelope?",
        "o": [
          "Order n = 3 missing; 5 fringes inside",
          "Order n = 4 missing; 7 fringes inside",
          "Order n = 4 missing; 8 fringes inside",
          "Order n = 2 missing; 3 fringes inside"
        ],
        "a": 1,
        "e": "d/b = 0.32 / 0.080 = 4, so the 4th double-slit maximum lands on the 1st single-slit minimum (missing n = 4), leaving 2(4) − 1 = 7 bright fringes (−3 to +3)."
      },
      {
        "q": "[HL] A diffraction grating with 600 lines mm⁻¹ is illuminated normally by 500 nm light. What is the highest observable order n_max and the total number of bright maxima?",
        "o": [
          "n_max = 4; 9 bright maxima",
          "n_max = 3; 6 bright maxima",
          "n_max = 3; 7 bright maxima",
          "n_max = 2; 5 bright maxima"
        ],
        "a": 2,
        "e": "d = 1/(6.00×10⁵) = 1.667×10⁻⁶ m, so d/λ = 3.33. Rounding down gives n_max = 3, and total maxima across both sides plus n = 0 is 2(3) + 1 = 7."
      }
    ]
  },
  "standing": {
    "title": "C.4 Standing waves & resonance",
    "words": [
      [
        "Standing wave",
        "Superposition of identical opposite progressive waves transferring zero net energy"
      ],
      [
        "Node and antinode",
        "Points of permanent zero displacement (N) and maximum oscillation amplitude (A)"
      ],
      [
        "Loop phase rule",
        "Points between adjacent nodes oscillate in phase; across a node, antiphase (π)"
      ],
      [
        "Open–closed harmonics",
        "Odd harmonics only: λ = 4L/(2k−1) and f = (2k−1)v/(4L)"
      ],
      [
        "Critical damping",
        "Returns an oscillator to equilibrium in minimum time without overshooting"
      ],
      [
        "Forced resonance",
        "Maximum energy transfer and peak amplitude when driving frequency equals f₀"
      ]
    ],
    "qs": [
      {
        "q": "Two consecutive resonant frequencies of a mystery air pipe are 420 Hz and 700 Hz (v = 340 m s⁻¹). What type of pipe is it, and what is its fundamental frequency f₁?",
        "o": [
          "Open–open pipe; f₁ = 280 Hz",
          "Open–closed pipe; f₁ = 280 Hz",
          "Open–closed pipe; f₁ = 140 Hz",
          "Open–open pipe; f₁ = 140 Hz"
        ],
        "a": 2,
        "e": "The ratio 420/700 = 3/5 shows consecutive odd harmonics (open–closed pipe). Spacing Δf = 2f₁ = 280 Hz gives f₁ = 140 Hz (and L = 0.607 m)."
      },
      {
        "q": "How does increasing damping affect a forced oscillator's resonance amplitude–frequency curve?",
        "o": [
          "Raises the peak amplitude and narrows the curve at f₀",
          "Lowers the peak, broadens the curve, and shifts the peak slightly below f₀",
          "Lowers the peak and shifts the resonant frequency above f₀",
          "Keeps peak amplitude unchanged while widening the base"
        ],
        "a": 1,
        "e": "Adding damping lowers peak amplitude, broadens and flattens the resonance curve, and shifts the peak frequency slightly below natural frequency f₀."
      }
    ]
  },
  "doppler": {
    "title": "C.5 Doppler effect (SL & HL)",
    "words": [
      [
        "Moving source wave shift",
        "Source chases its own wavefronts, changing both wavelength λ' and frequency f'"
      ],
      [
        "Moving observer wave shift",
        "Medium wavelength λ stays unchanged; observer sweeps wavefronts at v ± u_o"
      ],
      [
        "EM redshift and blueshift",
        "Δλ/λ ≈ Δf/f ≈ v/c; receding galaxies redshift, approaching stars blueshift"
      ],
      [
        "Moving source equation [HL]",
        "f' = f · v/(v ∓ u_s): minus for approach, plus for recession"
      ],
      [
        "Moving observer equation [HL]",
        "f' = f · (v ± u_o)/v: plus for approach, minus for recession"
      ],
      [
        "Double Doppler shift [HL]",
        "Reflected radar or blood-flow ultrasound shifts twice: Δf/f ≈ 2u/v (or 2v/c)"
      ]
    ],
    "qs": [
      {
        "q": "In a distant galaxy spectrum, the hydrogen-alpha line shifts from rest wavelength 656.3 nm to 669.4 nm. What does this tell us?",
        "o": [
          "Galaxy is approaching at 5.99 × 10⁶ m s⁻¹ (blueshift)",
          "Galaxy is receding at 5.99 × 10⁶ m s⁻¹ (redshift)",
          "Galaxy is receding at 1.31 × 10⁷ m s⁻¹",
          "Galaxy is stationary because light speed c never changes"
        ],
        "a": 1,
        "e": "Longer λ' > λ₀ indicates redshift (receding). Δλ = 13.1 nm gives v = (13.1 / 656.3) × 3.00×10⁸ = 5.99 × 10⁶ m s⁻¹ (~2% of c)."
      },
      {
        "q": "[HL] An ambulance sounds a 680 Hz siren while moving at 20 m s⁻¹ in 340 m s⁻¹ air. What frequency does a stationary pedestrian hear as it APPROACHES?",
        "o": [
          "642 Hz using v + u_s in the denominator",
          "720 Hz using (v + u_s)/v",
          "723 Hz using v / (v − u_s) = 680 × 340/320",
          "640 Hz using (v − u_s)/v"
        ],
        "a": 2,
        "e": "Approaching moving source requires minus in the denominator for a higher pitch: f' = 680 × 340 / (340 − 20) = 680 × 340/320 = 722.5 ≈ 723 Hz."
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
