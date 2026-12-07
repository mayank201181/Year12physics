/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Always Use Kelvin!",
    "words": [
      [
        "Kelvin scale (K)",
        "Absolute temperature T(K) = t(°C) + 273.15, mandatory for radiation and gas laws"
      ],
      [
        "Phase-change energy",
        "Supplied heat raises intermolecular potential energy while average kinetic energy stays constant"
      ],
      [
        "Albedo (α)",
        "Fraction of incoming radiation reflected to space; absorbed fraction is 1 − α"
      ],
      [
        "IB First Law (Q = ΔU + W)",
        "Work done BY gas during expansion is +W; compression ON gas is −W"
      ],
      [
        "Adiabatic heating [HL]",
        "Rapid Q = 0 compression has W < 0, forcing ΔU = −W > 0"
      ]
    ],
    "qs": [
      {
        "q": "An object warms from 20 °C (293 K) to 40 °C (313 K). Roughly how much does its Stefan–Boltzmann radiated power increase?",
        "o": [
          "It increases by 16 times, because 40 is double 20",
          "It increases by about 30%, since (313 / 293)⁴ ≈ 1.30",
          "It doubles, because radiated power is linear in Celsius",
          "It stays unchanged because emissivity is constant"
        ],
        "a": 1,
        "e": "Stefan–Boltzmann L = σAT⁴ requires Kelvin: (313/293)⁴ ≈ 1.30 (+30%), not 2⁴ = 16."
      },
      {
        "q": "In the IB Physics sign convention Q = ΔU + W, what happens when a gas is compressed adiabatically (Q = 0)?",
        "o": [
          "W > 0 and ΔU < 0, so the gas cools down",
          "W = 0 and ΔU = 0, so temperature stays constant",
          "W < 0 and ΔU = −W > 0, so the gas heats up",
          "Q becomes negative and internal energy drops to zero"
        ],
        "a": 2,
        "e": "Compression means work is done ON the gas (W < 0); with Q = 0, ΔU = −W > 0 so temperature rises."
      }
    ]
  },
  "thermal": {
    "title": "B.1 Internal energy & latent heat",
    "words": [
      [
        "Internal energy (U)",
        "Total random kinetic energy plus total intermolecular potential energy of all particles"
      ],
      [
        "Temperature (T)",
        "Proportional to average random translational kinetic energy: E_k = (3/2) k_B T"
      ],
      [
        "Specific heat capacity (c)",
        "Energy needed to raise 1 kg of a substance by 1 K: Q = mcΔT"
      ],
      [
        "Specific latent heat (L)",
        "Energy to change phase of 1 kg at constant temperature: Q = mL"
      ],
      [
        "Conduction rate",
        "Steady-state heat flow ΔQ/Δt = kA(ΔT/Δx) via phonons and metal electrons"
      ]
    ],
    "qs": [
      {
        "q": "Why is the specific latent heat of vaporisation (L_v) always much larger than that of fusion (L_f) for the same substance?",
        "o": [
          "Boiling increases average molecular kinetic energy much faster than melting",
          "Vaporisation completely separates molecules against attraction AND pushes back the atmosphere",
          "Liquids have a lower thermal conductivity than solids",
          "Temperature rises more rapidly during boiling than during melting"
        ],
        "a": 1,
        "e": "Melting only loosens rigid lattice bonds, whereas boiling completely separates molecules and does expansion work against atmospheric pressure."
      },
      {
        "q": "0.20 kg of ice at 0.0 °C is added to 1.00 kg of water at 40.0 °C (c_w = 4200 J kg⁻¹ K⁻¹, L_f = 3.34 × 10⁵ J kg⁻¹). Which energy term must be included alongside m_i L_f on the heat-gained side?",
        "o": [
          "m_i c_w (T_f − 0) for warming the melted ice water up to T_f",
          "m_w L_f for freezing the warm water",
          "m_i c_w (40.0 − 0) before the ice melts",
          "No extra term is needed once the ice melts"
        ],
        "a": 0,
        "e": "After absorbing m_i L_f = 66 800 J to melt, the 0.20 kg of 0 °C meltwater warms to T_f = 20.1 °C via m_i c_w T_f."
      }
    ]
  },
  "radiation": {
    "title": "B.1 Blackbodies, Wien & luminosity",
    "words": [
      [
        "Ideal black body",
        "Absorbs 100% of incident radiation at all wavelengths; most efficient thermal emitter"
      ],
      [
        "Stefan–Boltzmann law",
        "Radiated luminosity L = σAT⁴ (or P = eσAT⁴) with T in Kelvin"
      ],
      [
        "Wien's displacement law",
        "Peak emission wavelength obeys λ_max T = 2.90 × 10⁻³ m K"
      ],
      [
        "Luminosity (L)",
        "Total electromagnetic power emitted by a star across all directions, in watts"
      ],
      [
        "Apparent brightness (b)",
        "Received intensity at distance d: b = L / (4πd²), in W m⁻²"
      ]
    ],
    "qs": [
      {
        "q": "A blackbody filament's Kelvin temperature triples from 1000 K to 3000 K. How do its radiated power and peak wavelength λ_max change?",
        "o": [
          "Power increases 9× and λ_max triples",
          "Power increases 81× and λ_max becomes one-third as large",
          "Power increases 3× and λ_max stays constant",
          "Power increases 27× and λ_max becomes one-ninth as large"
        ],
        "a": 1,
        "e": "By Stefan–Boltzmann L ∝ T⁴, tripling T multiplies power by 3⁴ = 81; by Wien's law λ_max ∝ 1/T, peak wavelength divides by 3."
      },
      {
        "q": "A blackbody star has peak wavelength λ_max = 500 nm (5.00 × 10⁻⁷ m). What is its surface temperature T?",
        "o": [
          "2900 K",
          "5800 K",
          "1450 K",
          "580 K"
        ],
        "a": 1,
        "e": "Using Wien's law T = (2.90 × 10⁻³) / (5.00 × 10⁻⁷) = 5800 K."
      }
    ]
  },
  "greenhouse": {
    "title": "B.2 Albedo & the greenhouse effect",
    "words": [
      [
        "Solar constant (S)",
        "Top-of-atmosphere solar intensity perpendicular to beam at Earth: 1360 W m⁻²"
      ],
      [
        "Factor of 1/4",
        "Intercepted circular disc πR² divided by full radiating sphere 4πR² gives S/4"
      ],
      [
        "Emissivity (e)",
        "Ratio of emitted thermal intensity to an ideal black body: e = I/(σT⁴)"
      ],
      [
        "Vibrational resonance",
        "Greenhouse gases (H₂O, CO₂, CH₄, N₂O) absorb ~10 μm IR via dipole vibration"
      ],
      [
        "Ice-albedo feedback",
        "Melting bright ice exposes darker ocean, lowering α and amplifying warming"
      ]
    ],
    "qs": [
      {
        "q": "Why do N₂ and O₂ (99% of dry air) NOT act as atmospheric greenhouse gases?",
        "o": [
          "They reflect all incoming visible sunlight back to space",
          "They are symmetric diatomic molecules whose vibrations produce zero dipole moment change",
          "They are too heavy to exist in the troposphere",
          "They only absorb ultraviolet photons in the ozone layer"
        ],
        "a": 1,
        "e": "Resonant infrared absorption requires molecular vibrations that change electric dipole moment; symmetric N₂ and O₂ have zero dipole at all bond lengths."
      },
      {
        "q": "In Earth's global radiative energy balance (340 W m⁻² incoming, α = 0.30), how much average solar intensity is absorbed by Earth?",
        "o": [
          "102 W m⁻²",
          "340 W m⁻²",
          "238 W m⁻²",
          "952 W m⁻²"
        ],
        "a": 2,
        "e": "Absorbed intensity is I_abs = (1 − α)S/4 = 0.70 × (1360/4) = 0.70 × 340 = 238 W m⁻²."
      }
    ]
  },
  "gases": {
    "title": "B.3 Ideal gases & kinetic theory",
    "words": [
      [
        "Ideal gas equation",
        "PV = nRT = Nk_B T with Pa, m³, and Kelvin temperature"
      ],
      [
        "Kinetic model assumptions",
        "Random point particles, negligible volume, zero forces except elastic collisions"
      ],
      [
        "Real-to-ideal conditions",
        "Real gases behave most like ideal gases at low pressure and high temperature"
      ],
      [
        "Kinetic pressure",
        "P = (1/3)ρv_rms², where 1/3 reflects random 3D motion along x, y, z"
      ],
      [
        "Monatomic internal energy",
        "Zero intermolecular PE gives U = (3/2)Nk_B T = (3/2)nRT = (3/2)PV"
      ]
    ],
    "qs": [
      {
        "q": "When a fixed mass of ideal gas is compressed isothermally (constant T), why does pressure increase microscopically?",
        "o": [
          "Molecules move faster and hit the walls harder AND more often",
          "Molecules travel shorter distances between walls, increasing collision frequency at unchanged average speed",
          "Intermolecular attraction increases the force on the walls",
          "Total molecular kinetic energy increases during compression"
        ],
        "a": 1,
        "e": "At constant T (Boyle's law), average speed and momentum change per hit stay constant; pressure rises ONLY because wall collision frequency increases."
      },
      {
        "q": "A sealed flask holds an equal-temperature mixture of light helium (4 g mol⁻¹) and heavy nitrogen (28 g mol⁻¹). How do their average translational kinetic energies and rms speeds compare?",
        "o": [
          "Both have the same average KE, while lighter helium has a much higher v_rms",
          "Heavy nitrogen has greater average KE and higher v_rms",
          "Helium has greater average KE because it moves faster",
          "Both have the same v_rms because they share the same temperature"
        ],
        "a": 0,
        "e": "Average translational KE depends ONLY on Kelvin T (E_k = 3/2 k_B T); equal KE forces lighter helium to move faster (v_rms ∝ 1/√m)."
      }
    ]
  },
  "firstlaw": {
    "title": "B.4 First law & p–V processes [HL]",
    "words": [
      [
        "First Law [HL]",
        "Q = ΔU + W: heat TO gas equals ΔU rise plus work BY gas"
      ],
      [
        "Isobaric process",
        "Constant pressure P: work W = PΔV and monatomic Q = (5/2)PΔV"
      ],
      [
        "Isovolumetric (isochoric)",
        "Constant volume V: zero work W = 0, so Q = ΔU"
      ],
      [
        "Isothermal process",
        "Constant temperature T (PV = const): ΔU = 0, so Q = W"
      ],
      [
        "Adiabatic process",
        "No heat flow (Q = 0): PV^(5/3) = const, ΔU = −W; steeper than isotherm"
      ]
    ],
    "qs": [
      {
        "q": "An ideal monatomic gas expands isobarically at P = 2.0 × 10⁵ Pa from 0.025 m³ to 0.045 m³. What are W, ΔU, and Q?",
        "o": [
          "W = +4000 J, ΔU = 0 J, Q = +4000 J",
          "W = +4000 J, ΔU = +6000 J, Q = +10 000 J",
          "W = −4000 J, ΔU = +6000 J, Q = +2000 J",
          "W = +6000 J, ΔU = +4000 J, Q = +10 000 J"
        ],
        "a": 1,
        "e": "W = PΔV = (2.0×10⁵)(0.020) = +4000 J; ΔU = (3/2)PΔV = +6000 J; First Law Q = ΔU + W = +10 000 J."
      },
      {
        "q": "Why is an adiabatic expansion curve always steeper than an isothermal curve starting from the same P–V state?",
        "o": [
          "Heat enters the gas during adiabatic expansion",
          "Work done is zero during an adiabatic expansion",
          "Adiabatic expansion lowers both temperature T and pressure P simultaneously (PV^(5/3) = const)",
          "Pressure stays constant during an isothermal expansion"
        ],
        "a": 2,
        "e": "With Q = 0, expansion gives W > 0 so ΔU = −W < 0; temperature drops alongside growing V, making pressure fall faster than at constant T."
      }
    ]
  },
  "carnot": {
    "title": "B.4 Carnot engines & entropy [HL]",
    "words": [
      [
        "Thermal efficiency (η)",
        "η = W_net/Q_H = 1 − Q_C/Q_H using total heat INPUT Q_H only"
      ],
      [
        "Carnot efficiency [HL]",
        "Maximum theoretical efficiency η_Carnot = 1 − T_C/T_H using Kelvin temperatures"
      ],
      [
        "Clausius entropy",
        "Macroscopic entropy change for reversible isothermal heat flow: ΔS = ΔQ/T"
      ],
      [
        "Boltzmann entropy",
        "Microscopic statistical entropy S = k_B ln Ω counting accessible microstates Ω"
      ],
      [
        "Second Law [HL]",
        "Total entropy of an isolated system never decreases: ΔS_total ≥ 0"
      ]
    ],
    "qs": [
      {
        "q": "A Carnot engine absorbs 1200 J from a 600 K reservoir and rejects waste heat to a 300 K reservoir. What are its efficiency and net work output?",
        "o": [
          "η = 50% and W_net = 600 J",
          "η = 100% and W_net = 1200 J",
          "η = 33% and W_net = 400 J",
          "η = 67% and W_net = 800 J"
        ],
        "a": 0,
        "e": "η_Carnot = 1 − 300/600 = 0.50 (50%), giving W_net = 0.50 × 1200 = 600 J and Q_C = 600 J (ΔS_total = 0)."
      },
      {
        "q": "Water freezing inside a refrigerator experiences a decrease in entropy. Why does this NOT violate the Second Law of Thermodynamics?",
        "o": [
          "Freezing is an adiabatic process with zero heat transfer",
          "The Second Law applies only to ideal gases, not liquids",
          "Rejected heat plus compressor work increases surrounding entropy by more, so ΔS_universe > 0",
          "Ice actually has more microstates than liquid water"
        ],
        "a": 2,
        "e": "The Second Law requires ΔS_total ≥ 0 for the isolated universe; heat dumped into the room raises surrounding entropy more than the ice loses."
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
