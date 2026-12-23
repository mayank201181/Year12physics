/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Change It or Lose It!",
    "words": [
      [
        "Electromagnetic induction [HL]",
        "Generating an electromotive force by changing magnetic flux through a conductor"
      ],
      [
        "Zero static EMF [HL]",
        "A steady magnetic field induces zero EMF no matter how strong B is"
      ],
      [
        "Area normal angle (θ) [HL]",
        "Angle between magnetic field B and the normal perpendicular to the coil face"
      ],
      [
        "Lenz’s law [HL]",
        "Induced EMF and current always oppose the change in magnetic flux producing them"
      ],
      [
        "Eddy-current terminal speed [HL]",
        "Velocity-proportional braking locks a slow fall speed instead of hovering still"
      ]
    ],
    "qs": [
      {
        "q": "A stationary 500-turn copper coil sits inside a completely steady 10 T MRI magnetic field. What is the induced EMF?",
        "o": [
          "10 V",
          "5000 V",
          "0 V",
          "Depends on coil resistance"
        ],
        "a": 2,
        "e": "Faraday’s law states ε = −N ΔΦ/Δt; a completely steady magnetic field has ΔΦ/Δt = 0 and induces strictly zero EMF."
      },
      {
        "q": "A coil perpendicular to uniform B is flipped completely over through 180°. What is the magnitude of the change in flux linkage?",
        "o": [
          "0",
          "NBA",
          "2NBA",
          "4NBA"
        ],
        "a": 2,
        "e": "Flux is signed relative to the normal: flipping from θ = 0° (+NBA) to θ = 180° (−NBA) gives |Δ(NΦ)| = |−NBA − NBA| = 2NBA."
      }
    ]
  },
  "flux": {
    "title": "D.4 [HL] Magnetic flux & linkage",
    "words": [
      [
        "Magnetic flux (Φ) [HL]",
        "Field threading a flat surface: Φ = B A cos θ, unit weber"
      ],
      [
        "Magnetic flux linkage (NΦ) [HL]",
        "Single-turn flux multiplied by N coil turns: NΦ = N B A cos θ"
      ],
      [
        "Weber (Wb) [HL]",
        "SI unit of magnetic flux: 1 Wb equals 1 T m² or 1 V s"
      ],
      [
        "N-C-N rule [HL]",
        "Use cosine with the normal angle θ, converting plane angle α via 90° − α"
      ],
      [
        "Gauss’s law for magnetism [HL]",
        "Net magnetic flux leaving any closed 3D surface is zero because monopoles do not exist"
      ]
    ],
    "qs": [
      {
        "q": "A 120-turn rectangular coil of dimensions 5.0 cm × 8.0 cm lies in a uniform 0.50 T field with its plane at 30° to the field lines. What is its magnetic flux linkage?",
        "o": [
          "0.12 Wb",
          "0.21 Wb",
          "0.24 Wb",
          "12 Wb"
        ],
        "a": 0,
        "e": "Area A = 0.050 × 0.080 = 4.0 × 10⁻³ m² and normal angle θ = 90° − 30° = 60°, so NΦ = 120 × 0.50 × 4.0 × 10⁻³ × cos 60° = 0.12 Wb."
      },
      {
        "q": "Which area conversion is correct when computing magnetic flux Φ = B A cos θ in SI units?",
        "o": [
          "1 cm² = 10⁻² m²",
          "1 cm² = 10⁻³ m²",
          "1 cm² = 10⁻⁴ m²",
          "1 cm² = 10⁻⁶ m²"
        ],
        "a": 2,
        "e": "Because 1 cm = 10⁻² m, squaring both sides gives 1 cm² = (10⁻² m)² = 10⁻⁴ m² (divide by 10,000, not 100)."
      }
    ]
  },
  "faraday": {
    "title": "D.4 [HL] Faraday's & Lenz's laws",
    "words": [
      [
        "Faraday’s law [HL]",
        "Induced EMF equals negative rate of change of flux linkage: ε = −N ΔΦ/Δt"
      ],
      [
        "Open vs closed coil [HL]",
        "Changing flux induces EMF in open coils, while current requires a closed circuit"
      ],
      [
        "Area under ε–t graph [HL]",
        "Equals magnitude of total magnetic flux-linkage change: |Δ(NΦ)| = N|ΔΦ|"
      ],
      [
        "Lenz’s law & energy [HL]",
        "Opposing the flux change requires mechanical work, guaranteeing conservation of energy"
      ],
      [
        "C-O-G chain [HL]",
        "Spot flux Change, draw induced B to Oppose it, then use right-hand Grip"
      ]
    ],
    "qs": [
      {
        "q": "A 300-turn coil of area 2.0 × 10⁻³ m² sits perpendicular to a uniform magnetic field that decreases linearly from 0.80 T to 0.20 T in 0.12 s. What is the magnitude of the induced EMF?",
        "o": [
          "0.36 V",
          "1.5 V",
          "3.0 V",
          "6.0 V"
        ],
        "a": 2,
        "e": "By Faraday’s law, |ε| = N A |ΔB| / Δt = 300 × 2.0 × 10⁻³ × (0.80 − 0.20) / 0.12 = 0.36 / 0.12 = 3.0 V."
      },
      {
        "q": "A bar magnet’s North pole is pushed toward an open (disconnected) coil of wire. What happens across the coil?",
        "o": [
          "Neither an EMF nor a current is induced",
          "An EMF is induced across the ends, while induced current is zero",
          "Both an EMF and a large braking current are induced",
          "Only a current flows with zero potential difference"
        ],
        "a": 1,
        "e": "Changing flux always induces an EMF across open terminals, but an induced current (I = ε/R) and braking force require a complete closed circuit."
      }
    ]
  },
  "eddy": {
    "title": "D.4 [HL] Falling magnets & eddy currents",
    "words": [
      [
        "Falling-magnet double pulse [HL]",
        "Exit EMF pulse has opposite polarity, taller peak, narrower width, and equal area"
      ],
      [
        "Equal pulse areas [HL]",
        "Flux rises 0 to NΦ_max then back to 0, so |A₁| = |A₂|"
      ],
      [
        "Eddy currents [HL]",
        "Swirling closed current loops induced inside bulk metal conductors by changing flux"
      ],
      [
        "Copper-pipe energy transfer [HL]",
        "At constant terminal velocity, lost gravitational potential energy becomes Joule heat I²R"
      ],
      [
        "Vertical slit vs rings [HL]",
        "A vertical cut breaks the loops round the pipe and weakens the braking; stacked horizontal rings keep it"
      ]
    ],
    "qs": [
      {
        "q": "When a bar magnet drops vertically through a coil, how does the exit EMF pulse compare with the entry pulse?",
        "o": [
          "Same polarity, taller, narrower, larger area",
          "Opposite polarity, same height, same width, equal area",
          "Opposite polarity, taller, narrower, exact same enclosed area",
          "Opposite polarity, shorter, wider, smaller area"
        ],
        "a": 2,
        "e": "Gravity accelerates the magnet so it exits faster (steeper ΔΦ/Δt → taller, shorter Δt → narrower) with opposite sign, while both enclose area NΦ_max."
      },
      {
        "q": "Why does cutting a full-length vertical slit down a copper pipe weaken the magnetic braking, whereas slicing it into horizontal washers hardly changes it?",
        "o": [
          "Copper becomes magnetic only in horizontal rings",
          "Eddy currents circulate horizontally around the wall, so a vertical slit breaks every loop that goes right round",
          "Horizontal washers increase the magnet’s weight",
          "Vertical slits eliminate gravity inside the tube"
        ],
        "a": 1,
        "e": "Induced eddy currents flow horizontally around the circumference; a vertical cut breaks every path that goes right round the pipe (only smaller loops in the wall remain, so the braking is weaker), whereas horizontal cuts leave each ring’s path intact."
      }
    ]
  },
  "motional": {
    "title": "D.4 [HL] Motional EMF & sliding rails",
    "words": [
      [
        "Motional EMF (ε = BvL) [HL]",
        "Voltage induced across a rod cutting perpendicular field lines; oblique gives BvL sin φ"
      ],
      [
        "Two derivations of BvL [HL]",
        "Faraday swept area ΔA = LvΔt or electron force balance eE = evB"
      ],
      [
        "Magnetic braking force [HL]",
        "Opposing rail drag F_B = B I L = B² L² v / R"
      ],
      [
        "Power conservation [HL]",
        "Mechanical pulling power F_app v equals electrical heating I²R = B² L² v² / R"
      ],
      [
        "Loop wholly inside uniform B [HL]",
        "Leading and trailing edges induce opposing BvL EMFs, giving zero net EMF"
      ]
    ],
    "qs": [
      {
        "q": "A rod of length L slides at constant speed v along conducting rails connected to resistor R in perpendicular field B. If B is doubled while L, v, and R stay constant, what happens to the magnetic braking force F_B?",
        "o": [
          "Remains unchanged",
          "Doubles (2×)",
          "Quadruples (4×)",
          "Halves (0.5×)"
        ],
        "a": 2,
        "e": "Because F_B = B² L² v / R, doubling B doubles both ε (hence I) and the motor force BIL, multiplying F_B by 2² = 4."
      },
      {
        "q": "An aircraft of wingspan 32 m flies horizontally at 250 m s⁻¹ where Earth’s vertical magnetic field component is 5.0 × 10⁻⁵ T. What EMF is induced between its wingtips?",
        "o": [
          "0.040 V",
          "0.40 V",
          "4.0 V",
          "0 V"
        ],
        "a": 1,
        "e": "The wings cut Earth’s vertical field component perpendicularly: ε = B_V v L = 5.0 × 10⁻⁵ × 250 × 32 = 0.40 V."
      }
    ]
  },
  "acgen": {
    "title": "D.4 [HL] AC generators & phase shift",
    "words": [
      [
        "AC generator peak EMF [HL]",
        "ε₀ = N B A ω = 2π f N B A (NBA-ω)"
      ],
      [
        "90° (π/2 rad) phase shift [HL]",
        "Peak EMF occurs at zero flux (plane parallel to B); zero EMF at max flux"
      ],
      [
        "Doubling spin rate (f → 2f) [HL]",
        "Simultaneously doubles peak EMF (2ε₀) and halves period (T/2) with fixed NBA"
      ],
      [
        "Slip rings vs commutator [HL]",
        "Two slip rings deliver alternating AC; split-ring commutator rectifies to pulsating DC"
      ],
      [
        "Generator load torque [HL]",
        "Drawing load current creates opposing Lenz torque; higher resistance makes turning easier"
      ]
    ],
    "qs": [
      {
        "q": "A rotating AC generator coil starts perpendicular to uniform B. At which orientation is the induced EMF magnitude at its maximum ε₀?",
        "o": [
          "Plane perpendicular to B (θ = 0°), when flux linkage is maximum",
          "Plane parallel to B (θ = 90°), when flux linkage passes through zero",
          "Plane at 45° to B, when flux equals half maximum",
          "Induced EMF is constant at all orientations"
        ],
        "a": 1,
        "e": "Since ε = −d(NΦ)/dt and NΦ = NBA cos(ωt), induced EMF peaks where the cosine slope is steepest — precisely when flux crosses zero (plane parallel to B)."
      },
      {
        "q": "A generator coil with 100 turns and area 0.020 m² rotates at angular speed ω = 25 rad s⁻¹ in a 0.40 T field. What is its peak induced EMF ε₀?",
        "o": [
          "2.0 V",
          "10 V",
          "20 V",
          "126 V"
        ],
        "a": 2,
        "e": "Using ε₀ = N B A ω (with ω already in rad s⁻¹): ε₀ = 100 × 0.40 × 0.020 × 25 = 20 V."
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
