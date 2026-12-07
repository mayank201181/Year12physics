/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Mind the Minus, Read the Axis!",
    "words": [
      [
        "Simple Harmonic Motion (SHM)",
        "Oscillation where acceleration is proportional to displacement and directed towards equilibrium: a = −ω²x"
      ],
      [
        "Isochronous period",
        "Oscillation period stays constant regardless of amplitude x₀"
      ],
      [
        "Equal SHM energy point [HL]",
        "Kinetic equals potential energy at x = ±x₀/√2, never half amplitude"
      ],
      [
        "Wave graph horizontal axis",
        "Displacement–distance gives wavelength λ; displacement–time gives period T"
      ],
      [
        "Inverse-square law",
        "Point-source intensity falls as I ∝ 1/r² and amplitude as A ∝ 1/r"
      ]
    ],
    "qs": [
      {
        "q": "Why is an elastically bouncing superball NOT Simple Harmonic Motion?",
        "o": [
          "Its period changes every time it bounces",
          "Its mid-air acceleration is constant −g with floor impulses, not proportional to displacement",
          "It moves vertically rather than horizontally",
          "Its kinetic energy never reaches zero during a bounce"
        ],
        "a": 1,
        "e": "SHM requires a = −ω²x throughout the motion; a bouncing ball has constant acceleration −g in mid-air and a sudden floor impulse."
      },
      {
        "q": "If you double your distance from an unabsorbed isotropic point source, what happens to intensity I and wave amplitude A?",
        "o": [
          "Intensity becomes I/2 and amplitude becomes A/2",
          "Intensity becomes I/4 and amplitude becomes A/4",
          "Intensity becomes I/4 and amplitude becomes A/2",
          "Intensity becomes I/2 and amplitude stays unchanged"
        ],
        "a": 2,
        "e": "By I ∝ 1/r², doubling distance quarters intensity to I/4; since I ∝ A², amplitude drops by √4 = 2 to A/2 (A ∝ 1/r)."
      }
    ]
  },
  "shm": {
    "title": "C.1 SHM, pendulums & springs",
    "words": [
      [
        "Defining equation (a = −ω²x)",
        "Straight-line a–x graph through the origin with negative gradient −ω²"
      ],
      [
        "Angular frequency (ω)",
        "Rate of change of phase angle in radians per second: ω = 2πf = 2π/T"
      ],
      [
        "Mass–spring period",
        "T = 2π√(m/k), completely independent of amplitude x₀ and gravity g"
      ],
      [
        "Simple pendulum period",
        "T = 2π√(l/g) for small angles (θ ≤ 10°), independent of bob mass m"
      ],
      [
        "Equilibrium (x = 0)",
        "Zero net force and acceleration, maximum speed and kinetic energy, zero E_p"
      ],
      [
        "Turning points (±x₀)",
        "Momentarily zero speed and E_k, maximum restoring acceleration magnitude and E_p"
      ]
    ],
    "qs": [
      {
        "q": "A 0.25 kg block on a spring has a linear a–x graph with gradient −400 s⁻². What are its angular frequency ω and spring constant k?",
        "o": [
          "ω = 20 rad s⁻¹ and k = 100 N m⁻¹",
          "ω = 400 rad s⁻¹ and k = 100 N m⁻¹",
          "ω = 20 rad s⁻¹ and k = 5.0 N m⁻¹",
          "ω = 16 rad s⁻¹ and k = 64 N m⁻¹"
        ],
        "a": 0,
        "e": "The gradient equals −ω², so ω² = 400 s⁻² gives ω = √400 = 20 rad s⁻¹, and k = mω² = 0.25 × 400 = 100 N m⁻¹."
      },
      {
        "q": "A simple pendulum of length 1.20 m moves from Earth (g = 9.8 m s⁻²) to Mars (g = 3.7 m s⁻²). How does its period T change?",
        "o": [
          "It stays at 2.20 s because pendulum period is independent of gravity",
          "It shortens from 2.20 s to 1.35 s because the bob weighs less",
          "It increases linearly with 1/g from 2.20 s to 5.83 s",
          "It increases from 2.20 s to 3.58 s because T ∝ 1/√g"
        ],
        "a": 3,
        "e": "Using T = 2π√(l/g), T_Earth = 2.20 s and T_Mars = 2.20 × √(9.8/3.7) = 3.58 s; weaker gravity gives a smaller restoring force."
      }
    ]
  },
  "shmhl": {
    "title": "C.1 [HL] Phase, speed & energy",
    "words": [
      [
        "Phase constant (φ) [HL]",
        "Initial phase angle in radians inside x = x₀ sin(ωt + φ)"
      ],
      [
        "Velocity–displacement [HL]",
        "Time-independent speed formula v = ±ω√(x₀² − x²), with v_max = ωx₀"
      ],
      [
        "Phase lead & antiphase [HL]",
        "Velocity leads x by π/2 (T/4); acceleration is in antiphase by π (T/2)"
      ],
      [
        "Total SHM energy [HL]",
        "Constant E_T = ½mω²x₀², scaling with amplitude squared and frequency squared"
      ],
      [
        "Energy partition ratio [HL]",
        "Potential energy fraction E_p/E_T = (x/x₀)²; equal sharing at x = ±x₀/√2"
      ],
      [
        "Energy oscillation frequency [HL]",
        "Kinetic and potential energies each peak twice per cycle at frequency 2f"
      ]
    ],
    "qs": [
      {
        "q": "[HL] A particle oscillates with amplitude x₀ = 0.050 m and frequency f = 2.0 Hz (ω = 4π rad s⁻¹). What is its speed at x = 0.030 m?",
        "o": [
          "0.251 m s⁻¹",
          "0.377 m s⁻¹",
          "0.503 m s⁻¹",
          "0.628 m s⁻¹"
        ],
        "a": 2,
        "e": "|v| = ω√(x₀² − x²) = 4π√(0.050² − 0.030²) = 4π × 0.040 = 0.16π ≈ 0.503 m s⁻¹."
      },
      {
        "q": "[HL] For an SHM oscillator with amplitude x₀, at what displacement magnitude |x| is kinetic energy equal to three times potential energy (E_k = 3E_p)?",
        "o": [
          "|x| = x₀ / 4",
          "|x| = x₀ / 2",
          "|x| = x₀ / √2",
          "|x| = (√3 / 2) x₀"
        ],
        "a": 1,
        "e": "Since E_k + E_p = E_T and E_k = 3E_p, 4E_p = E_T so E_p/E_T = ¼ = (x/x₀)², giving |x| = x₀/2."
      }
    ]
  },
  "waves": {
    "title": "C.2 Waves, speed & strings",
    "words": [
      [
        "Travelling wave",
        "Transfers energy and momentum without any net transfer of medium matter"
      ],
      [
        "Transverse wave",
        "Oscillation perpendicular (90°) to energy transfer; has crests, troughs, and can polarise"
      ],
      [
        "Longitudinal wave",
        "Oscillation parallel to energy transfer; compressions and rarefactions; cannot be polarised"
      ],
      [
        "Golden boundary rule",
        "Frequency f stays fixed by source; medium sets speed v, wavelength λ adjusts"
      ],
      [
        "String wave speed",
        "v = √(F_T/μ), where F_T is tension and μ = m/L is kg m⁻¹"
      ]
    ],
    "qs": [
      {
        "q": "A 440 Hz sound wave travels in air at 330 m s⁻¹ and enters water where its speed is 1485 m s⁻¹. What happens to its frequency and wavelength?",
        "o": [
          "Frequency stays 440 Hz while wavelength stretches from 0.75 m to 3.38 m",
          "Wavelength stays 0.75 m while frequency jumps to 1980 Hz",
          "Frequency drops to 98 Hz while wavelength stays 3.38 m",
          "Both frequency and wavelength increase by a factor of 4.5"
        ],
        "a": 0,
        "e": "Frequency is set solely by the source (440 Hz stays unchanged); λ_air = 330/440 = 0.75 m and λ_water = 1485/440 = 3.38 m."
      },
      {
        "q": "A 0.80 m guitar string of mass 3.2 g is stretched to a tension of 160 N. What is the transverse wave speed on the string?",
        "o": [
          "6.3 m s⁻¹",
          "20 m s⁻¹",
          "141 m s⁻¹",
          "200 m s⁻¹"
        ],
        "a": 3,
        "e": "Convert mass first: m = 3.2 × 10⁻³ kg, μ = m/L = 4.0 × 10⁻³ kg m⁻¹, so v = √(160 / 4.0 × 10⁻³) = √40,000 = 200 m s⁻¹."
      }
    ]
  },
  "graphs": {
    "title": "C.2 Reading wave graphs",
    "words": [
      [
        "Displacement–distance (y–x)",
        "Frozen spatial snapshot of all particles; peak-to-peak distance equals wavelength λ"
      ],
      [
        "Displacement–time (y–t)",
        "Motion history of one particle; peak-to-peak interval equals period T = 1/f"
      ],
      [
        "Wave nudge method",
        "Shift y–x wave forward slightly to see whether a particle moves up or down"
      ],
      [
        "Longitudinal compression",
        "Located at y = 0 with negative gradient on y–x, never at a peak"
      ],
      [
        "Wave vs particle speed",
        "Wave profile moves at constant v = fλ; particle oscillates at v_y ≤ 2πfA"
      ]
    ],
    "qs": [
      {
        "q": "Taking positive displacement as to the right on a longitudinal displacement–distance (y–x) graph, where is a compression located?",
        "o": [
          "At a positive peak (maximum displacement y = +A)",
          "At a negative trough (minimum displacement y = −A)",
          "Where y = 0 with a negative gradient",
          "Where y = 0 with a positive gradient"
        ],
        "a": 2,
        "e": "At y = 0 with negative gradient, particles on the left shift right and particles on the right shift left, piling up into a compression."
      },
      {
        "q": "A y–x snapshot spans 2.5 wavelengths in 1.50 m, and a y–t graph for one point records 4 complete cycles in 0.080 s. What is the wave speed v?",
        "o": [
          "12 m s⁻¹",
          "30 m s⁻¹",
          "48 m s⁻¹",
          "75 m s⁻¹"
        ],
        "a": 1,
        "e": "From y–x, λ = 1.50/2.5 = 0.60 m; from y–t, T = 0.080/4 = 0.020 s so f = 50 Hz; hence v = fλ = 50 × 0.60 = 30 m s⁻¹."
      }
    ]
  },
  "emint": {
    "title": "C.2 EM spectrum & intensity",
    "words": [
      [
        "Vacuum speed of light (c)",
        "All EM waves travel at c = 3.00 × 10⁸ m s⁻¹ in vacuum"
      ],
      [
        "Visible spectrum limits",
        "Continuous narrow EM band from 400 nm (violet) to 700 nm (red)"
      ],
      [
        "X-ray vs gamma origin",
        "Overlap in wavelength; X-rays come from electrons, gamma rays from atomic nuclei"
      ],
      [
        "Wave intensity (I)",
        "Power transmitted per unit perpendicular area: I = P/A, measured in W m⁻²"
      ],
      [
        "Point-source spreading",
        "Isotropic unabsorbed source gives I = P/(4πr²), requiring non-absorbing medium"
      ],
      [
        "Intensity–amplitude law",
        "I ∝ A² from SHM energy; combined with I ∝ 1/r² gives A ∝ 1/r"
      ]
    ],
    "qs": [
      {
        "q": "A Wi-Fi router emits at f = 5.00 GHz (5.00 × 10⁹ Hz) in vacuum. What is its wavelength and EM spectrum region?",
        "o": [
          "0.0600 m (6.00 cm) — microwave region",
          "0.600 m (60.0 cm) — radio region",
          "6.00 × 10⁻⁴ m — infrared region",
          "16.7 m — radio region"
        ],
        "a": 0,
        "e": "λ = c/f = (3.00 × 10⁸)/(5.00 × 10⁹) = 0.0600 m = 6.00 cm, which lies between 10⁻³ m and 10⁻¹ m (microwave)."
      },
      {
        "q": "An isotropic loudspeaker produces intensity I₁ and amplitude A₁ at r₁ = 2.0 m. When a listener moves to r₂ = 6.0 m, what are the new intensity and amplitude?",
        "o": [
          "I₁/3 and A₁/3",
          "I₁/9 and A₁/9",
          "I₁/6 and A₁/√6",
          "I₁/9 and A₁/3"
        ],
        "a": 3,
        "e": "Tripling distance (r₂/r₁ = 3) reduces intensity by 3² = 9 to I₁/9; since I ∝ A², amplitude drops by √9 = 3 to A₁/3."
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
