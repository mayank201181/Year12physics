/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "One Photon, One Electron!",
    "words": [
      [
        "α-particle (+2e)",
        "Helium-4 nucleus roughly 7300 times more massive than an electron"
      ],
      [
        "Atomic nucleus",
        "Tiny, dense, positively charged centre holding nearly all atomic mass"
      ],
      [
        "Photon (E = hf)",
        "Indivisible quantum packet of electromagnetic radiation energy"
      ],
      [
        "One photon, one electron",
        "Each photoelectron absorbs one single photon instantaneously in photoelectric emission"
      ],
      [
        "de Broglie wavelength",
        "Matter wavelength λ = h/p applying to particles with rest mass"
      ]
    ],
    "qs": [
      {
        "q": "Why do α-particles NOT bounce straight back when they encounter orbiting atomic electrons?",
        "o": [
          "Electrons carry a positive charge that pulls α-particles forward",
          "An α-particle is about 7300 times more massive than an electron",
          "Electrons sit outside the vacuum chamber",
          "Orbiting electrons move faster than the speed of light"
        ],
        "a": 1,
        "e": "An α-particle is ~7300× heavier than an electron (bowling ball vs ping-pong ball), so only a heavy positive nucleus backscatters it."
      },
      {
        "q": "Which formula applies strictly to massless photons and must NOT be used for non-relativistic electrons?",
        "o": [
          "λ = h / p",
          "E_k = p² / (2m)",
          "E = hc / λ",
          "λ = h / √(2mE_k)"
        ],
        "a": 2,
        "e": "E = hc/λ applies strictly to massless photons moving at speed c; massive particles use de Broglie λ = h/p = h/√(2mE_k)."
      }
    ]
  },
  "rutherford": {
    "title": "E.1 [SL] Rutherford α-scattering",
    "words": [
      [
        "Plum pudding model",
        "Thomson's overturned model with smeared positive charge across the whole atom"
      ],
      [
        "Mostly empty space",
        "Concluded because over 99% of α-particles pass straight through gold foil"
      ],
      [
        "Backscatter (θ > 90°)",
        "Roughly 1 in 8000 α-particles rebound, proving a tiny dense massive nucleus"
      ],
      [
        "Thin gold foil",
        "Malleable gold hammered a few hundred atoms thick minimizes multiple scattering"
      ],
      [
        "Evacuated chamber",
        "Vacuum prevents α-particles losing energy by ionizing air molecules"
      ]
    ],
    "qs": [
      {
        "q": "In the Geiger–Marsden experiment, what conclusion follows from over 99% of α-particles passing straight through gold foil?",
        "o": [
          "The atom is mostly empty space compared with its tiny nucleus",
          "Gold nuclei are negatively charged",
          "Orbiting electrons deflect all incoming α-particles",
          "Positive charge is spread uniformly across the atom"
        ],
        "a": 0,
        "e": "Over 99% passing straight through shows the nucleus (~10⁻¹⁵ m) occupies a minuscule fraction of the atom (~10⁻¹⁰ m)."
      },
      {
        "q": "Why was the Geiger–Marsden gold-foil experiment performed inside an evacuated vacuum chamber?",
        "o": [
          "To make the gold foil glow brightly on its own",
          "To give α-particles extra kinetic energy from air pressure",
          "To stop α-particles losing energy by ionizing air molecules",
          "To prevent electrons from escaping the zinc sulfide screen"
        ],
        "a": 2,
        "e": "α-particles strongly ionize air; a vacuum prevents them losing energy before reaching the gold foil or ZnS detector."
      }
    ]
  },
  "spectra": {
    "title": "E.1 [SL] Energy levels & spectra",
    "words": [
      [
        "Ground state (n = 1)",
        "Lowest discrete energy level an atomic bound electron can occupy"
      ],
      [
        "Negative bound energy",
        "Bound states lie below E = 0 at n = ∞ because work ionizes electrons"
      ],
      [
        "Emission line spectrum",
        "Hot low-pressure gas producing bright sharp coloured lines on dark background"
      ],
      [
        "Absorption line spectrum",
        "Cool gas creating dark lines on a rainbow at identical wavelengths"
      ],
      [
        "Isotropic re-emission",
        "Absorbed photons are re-emitted randomly across all 4π steradians"
      ],
      [
        "Lyman, Balmer, Paschen",
        "Hydrogen drops to n = 1 (UV), n = 2 (visible), n = 3 (IR)"
      ]
    ],
    "qs": [
      {
        "q": "A hydrogen electron drops from n = 3 (−1.51 eV) to n = 2 (−3.40 eV). What is ΔE in eV, and how is λ found?",
        "o": [
          "ΔE = 1.89 eV; convert to joules first, then use λ = hc / ΔE",
          "ΔE = 4.91 eV; plug eV directly into λ = hc / ΔE",
          "ΔE = −1.89 eV; bigger ΔE produces a longer wavelength",
          "ΔE = 1.89 eV; divide by c to obtain wavelength directly"
        ],
        "a": 0,
        "e": "ΔE = −1.51 − (−3.40) = 1.89 eV; always convert eV to J (× 1.60 × 10⁻¹⁹) before substituting into λ = hc/ΔE."
      },
      {
        "q": "Hydrogen atoms are excited up to the n = 4 level. How many distinct emission lines can appear, and which gives the longest wavelength?",
        "o": [
          "4 lines; n = 4 → n = 1",
          "6 lines; n = 4 → n = 3",
          "6 lines; n = 4 → n = 1",
          "12 lines; n = 2 → n = 1"
        ],
        "a": 1,
        "e": "Pair-counting gives N(N−1)/2 = 4(3)/2 = 6 lines; since λ = hc/ΔE, the smallest top gap (4 → 3) emits the longest wavelength."
      }
    ]
  },
  "nucleus": {
    "title": "E.1 [HL] Nuclear radius & Bohr",
    "words": [
      [
        "Closest approach (d)",
        "Head-on α turning distance E_k = 2Zke²/d giving an upper radius bound"
      ],
      [
        "Strong nuclear force",
        "Short-range attractive force (~10⁻¹⁵ m) causing high-energy α-scattering deviations"
      ],
      [
        "Electron diffraction",
        "Lepton probe (sin θ ≈ λ/D) unaffected by the strong nuclear force"
      ],
      [
        "Nuclear radius law",
        "R = R₀A¹/³ with Fermi radius R₀ = 1.20 fm"
      ],
      [
        "Constant nuclear density",
        "A cancels in ρ = M/V ≈ 2.3 × 10¹⁷ kg m⁻³ for all nuclei"
      ],
      [
        "Bohr quantization",
        "Stable hydrogen orbits obey mvr = nh/(2π) and E_n = −13.6/n² eV"
      ]
    ],
    "qs": [
      {
        "q": "Using R = R₀A¹/³ (R₀ = 1.20 fm), what is the nuclear radius of copper-64 (A = 64), and how does its density compare with helium-4?",
        "o": [
          "R = 4.80 fm; same density (~2.3 × 10¹⁷ kg m⁻³)",
          "R = 4.80 fm; 16 times denser than helium-4",
          "R = 9.60 fm; 4 times denser than helium-4",
          "R = 76.8 fm; same density as helium-4"
        ],
        "a": 0,
        "e": "64¹/³ = 4, so R = 1.20 × 4 = 4.80 fm; A cancels in ρ = M/V, giving the same ~2.3 × 10¹⁷ kg m⁻³ density for all nuclei."
      },
      {
        "q": "Why does a 5.00 MeV α-particle's distance of closest approach on gold (45.5 fm) only give an UPPER BOUND on the nuclear radius?",
        "o": [
          "The α-particle penetrates right through the centre of the gold nucleus",
          "Coulomb repulsion turns the α-particle back well outside the nuclear surface",
          "Gold nuclei are smaller than 10⁻²⁰ m",
          "The α-particle charge is +e instead of +2e"
        ],
        "a": 1,
        "e": "At 5.00 MeV, electrostatic repulsion stops the α-particle at 45.5 fm — about 6.5× outside gold-197's true 6.98 fm radius."
      }
    ]
  },
  "photoelec": {
    "title": "E.2 [HL] Photoelectric effect",
    "words": [
      [
        "Work function (Φ)",
        "Minimum energy needed to release an electron from a metal surface"
      ],
      [
        "Threshold frequency (f₀)",
        "Minimum light frequency (Φ/h) needed for photoelectric emission at any intensity"
      ],
      [
        "Einstein's equation",
        "Maximum photoelectron kinetic energy E_(k,max) = hf − Φ"
      ],
      [
        "Stopping potential (V_s)",
        "Reverse voltage stopping the fastest photoelectrons: e V_s = E_(k,max)"
      ],
      [
        "Millikan V_s–f graph",
        "Parallel lines for all metals with universal gradient h/e and y-intercept −Φ/e"
      ]
    ],
    "qs": [
      {
        "q": "Above threshold frequency f₀, you double the intensity of monochromatic light hitting a metal surface. What happens?",
        "o": [
          "Both photocurrent and maximum kinetic energy E_(k,max) double",
          "Stopping potential V_s doubles while photocurrent stays constant",
          "Photocurrent doubles while E_(k,max) and V_s remain unchanged",
          "Neither photocurrent nor E_(k,max) changes"
        ],
        "a": 2,
        "e": "Higher intensity sends twice as many photons per second (doubling photocurrent), while each photon keeps the same hf (unchanged E_(k,max) and V_s)."
      },
      {
        "q": "What are the gradient and vertical intercept of a stopping potential V_s versus frequency f graph?",
        "o": [
          "Gradient = h; y-intercept = −Φ",
          "Gradient = h/e; y-intercept = −Φ/e",
          "Gradient = e/h; y-intercept = +Φ/e",
          "Gradient = Φ/h; y-intercept = −h/e"
        ],
        "a": 1,
        "e": "Rearranging eV_s = hf − Φ gives V_s = (h/e)f − Φ/e: universal gradient h/e and vertical intercept −Φ/e."
      }
    ]
  },
  "compton": {
    "title": "E.2 [HL] Compton scattering",
    "words": [
      [
        "Compton scattering",
        "X-rays scattered off free electrons emerge with a longer wavelength λ_f > λ_i"
      ],
      [
        "Photon momentum",
        "Massless photons carry linear momentum p = E/c = h/λ"
      ],
      [
        "Compton shift (Δλ)",
        "Δλ = (h / m_e c)(1 − cos θ), depending solely on scattering angle θ"
      ],
      [
        "Compton wavelength",
        "Constant h / (m_e c) ≈ 2.43 pm (2.43 × 10⁻¹² m) for an electron"
      ],
      [
        "Maximum shift (180°)",
        "Head-on backscatter gives Δλ_max = 2h/(m_e c) ≈ 4.85 pm and maximum recoil"
      ]
    ],
    "qs": [
      {
        "q": "An X-ray photon of wavelength 0.0500 nm Compton-scatters through θ = 60° (h/(m_e c) = 0.00243 nm). What is its scattered wavelength λ_f?",
        "o": [
          "0.0488 nm",
          "0.0500 nm",
          "0.0512 nm",
          "0.0524 nm"
        ],
        "a": 2,
        "e": "Δλ = 0.00243(1 − cos 60°) = 0.00243 × 0.500 = 0.00122 nm, so λ_f = 0.0500 + 0.00122 = 0.0512 nm."
      },
      {
        "q": "What determines the magnitude of the Compton wavelength shift Δλ = λ_f − λ_i for a photon scattering off a free electron?",
        "o": [
          "Only the scattering angle θ, independent of incident wavelength λ_i",
          "Only the incident wavelength λ_i, independent of scattering angle θ",
          "The intensity of the incident X-ray beam",
          "The work function Φ of the graphite target"
        ],
        "a": 0,
        "e": "In Δλ = (h/m_e c)(1 − cos θ), h/(m_e c) is constant, so Δλ depends strictly on θ and NOT on λ_i."
      }
    ]
  },
  "matterwaves": {
    "title": "E.2 [HL] de Broglie & matter waves",
    "words": [
      [
        "de Broglie wavelength",
        "All moving matter has wave nature with λ = h/p = h/(mv)"
      ],
      [
        "Voltage scaling",
        "Accelerated from rest: λ = h/√(2mqV), so λ ∝ 1/√V"
      ],
      [
        "Electron diffraction rings",
        "Concentric interference rings through graphite proving wave behaviour of matter"
      ],
      [
        "Wave–particle duality",
        "Waves govern propagation and interference; particles govern localized clicks and exchanges"
      ],
      [
        "Circular standing wave",
        "Closed orbit 2πr = nλ avoids destructive interference and yields mvr = nh/(2π)"
      ]
    ],
    "qs": [
      {
        "q": "In an electron diffraction tube, you quadruple the accelerating potential V from 1000 V to 4000 V. What happens to λ and the concentric rings?",
        "o": [
          "λ doubles and the diffraction rings expand",
          "λ halves (× 0.5) and the diffraction rings shrink",
          "λ quarters (× 0.25) and the rings stay unchanged",
          "λ stays constant because electron mass does not change"
        ],
        "a": 1,
        "e": "Since λ = h/√(2meV), λ ∝ 1/√V: quadrupling V halves λ (1/√4 = 0.5), reducing diffraction angle θ so rings shrink."
      },
      {
        "q": "How does de Broglie's matter-wave hypothesis derive Bohr's orbital angular momentum quantization mvr = nh/(2π)?",
        "o": [
          "By equating E = hc/λ to kinetic energy ½mv²",
          "By setting orbital circumference 2πr equal to an integer number of wavelengths nλ",
          "By assuming the nucleus has constant density",
          "By setting the Compton shift equal to zero"
        ],
        "a": 1,
        "e": "A closed standing wave around the orbit requires 2πr = nλ = n(h/mv), rearranging directly to mvr = nh/(2π)."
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
