/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Real Forces Only!",
    "words": [
      [
        "Free-body diagram",
        "Isolates one object and shows only real external forces acting on it"
      ],
      [
        "Static friction ceiling",
        "Self-adjusting friction up to a maximum: F_f ≤ μ_s F_N"
      ],
      [
        "Projectile peak",
        "Vertical velocity is zero, yet horizontal u cos θ and downward g continue"
      ],
      [
        "Rebound impulse",
        "Reversing velocity flips its sign, doubling momentum change compared with stopping"
      ],
      [
        "Standard gravity (g)",
        "IB Data Booklet free-fall acceleration near Earth: 9.8 m s⁻² (9.81 in these examples)"
      ]
    ],
    "qs": [
      {
        "q": "Which arrow must NEVER appear on an IB free-body diagram of a ball swung in a circle?",
        "o": [
          "Weight mg pulling downwards",
          "Tension T pulling inward along the string",
          "An outward centrifugal force arrow",
          "Air resistance opposing instantaneous velocity"
        ],
        "a": 2,
        "e": "Only real physical forces belong on an FBD; never draw centrifugal force, centripetal force, or ma."
      },
      {
        "q": "A ball hits a wall perpendicularly and rebounds at the exact same speed. What is its momentum change Δp?",
        "o": [
          "Zero, because speed did not change",
          "Double the magnitude of its initial momentum",
          "Half its initial momentum",
          "Equal to its kinetic energy"
        ],
        "a": 1,
        "e": "Momentum is a vector: reversing direction gives Δp = m(v − (−v)) = 2mv, doubling the impulse."
      }
    ]
  },
  "kinematics": {
    "title": "A.1 Motion graphs & SUVAT",
    "words": [
      [
        "Displacement (s)",
        "Straight-line vector change in position in a specified direction, in metres"
      ],
      [
        "Velocity (v)",
        "Vector rate of change of displacement: gradient of a displacement–time graph"
      ],
      [
        "Acceleration (a)",
        "Vector rate of change of velocity: changes with speed, direction, or both"
      ],
      [
        "v–t graph area",
        "Signed area gives displacement Δs; total unsigned area gives total distance"
      ],
      [
        "SUVAT condition",
        "Uniform-acceleration equations are strictly valid only when acceleration a is constant"
      ]
    ],
    "qs": [
      {
        "q": "What do the gradient and signed area of a velocity–time (v–t) graph represent?",
        "o": [
          "Gradient = displacement; area = acceleration",
          "Gradient = instantaneous acceleration; signed area = displacement",
          "Gradient = speed; area = change in velocity",
          "Gradient = jerk; area = total distance only"
        ],
        "a": 1,
        "e": "On a v–t graph, gradient equals instantaneous acceleration a and signed area equals displacement Δs."
      },
      {
        "q": "A car moving at 24.0 m s⁻¹ brakes uniformly to rest in 72.0 m. What is its acceleration?",
        "o": [
          "−4.00 m s⁻²",
          "−3.00 m s⁻²",
          "−6.00 m s⁻²",
          "+4.00 m s⁻²"
        ],
        "a": 0,
        "e": "Missing t picks v² = u² + 2as: 0 = 24.0² + 2a(72.0) → 144a = −576 → a = −4.00 m s⁻²."
      }
    ]
  },
  "projectiles": {
    "title": "A.1 Projectiles & air resistance",
    "words": [
      [
        "Motion independence",
        "Horizontal (a_x = 0) and vertical (a_y = −g) motions share only time t"
      ],
      [
        "Horizontal component",
        "Constant horizontal projectile velocity v_x = u cos θ when drag is negligible"
      ],
      [
        "Vertical component",
        "Vertical velocity changes under gravity: v_y = u sin θ − gt"
      ],
      [
        "Air resistance effect",
        "Causes lower max height, shorter range, and an asymmetric steeper descent"
      ],
      [
        "Terminal velocity",
        "Constant falling speed reached when upward fluid drag balances downward weight"
      ]
    ],
    "qs": [
      {
        "q": "Sphere A is dropped from a balcony as Sphere B is fired horizontally at 18 m s⁻¹ (no drag). Which lands first?",
        "o": [
          "Sphere A, because it travels a shorter path",
          "Sphere B, because its horizontal speed pushes it down faster",
          "Both land at the exact same instant, t = √(2h/g)",
          "Whichever sphere has greater mass"
        ],
        "a": 2,
        "e": "Gravity acts strictly vertically; both start with u_y = 0 and fall height h with a_y = −g, so both take √(2h/g)."
      },
      {
        "q": "At the highest point of an oblique projectile's path (no air resistance), what are its velocity and acceleration?",
        "o": [
          "Velocity = 0; acceleration = 0",
          "Velocity = u sin θ upwards; acceleration = 0",
          "Velocity = 0; acceleration = 9.81 m s⁻² downwards",
          "Velocity = u cos θ horizontally; acceleration = 9.81 m s⁻² downwards"
        ],
        "a": 3,
        "e": "Only vertical velocity v_y is zero at the peak; horizontal v_x = u cos θ and downward g = 9.81 m s⁻² continue."
      }
    ]
  },
  "forces": {
    "title": "A.2 Newton's laws, FBDs & friction",
    "words": [
      [
        "Translational equilibrium",
        "Zero vector sum of forces (ΣF = 0): stationary or constant velocity"
      ],
      [
        "Newton's 3rd Law pair",
        "Equal, opposite forces of the same physical type acting on two different bodies"
      ],
      [
        "Static friction",
        "Opposes impending slipping and self-adjusts up to F_f ≤ μ_s F_N"
      ],
      [
        "Dynamic friction",
        "Opposes active sliding with constant magnitude F_f = μ_d F_N (μ_d < μ_s)"
      ],
      [
        "Inclined weight components",
        "mg sin θ pulls down the slope; mg cos θ presses into the slope"
      ],
      [
        "Stokes' viscous drag",
        "Drag on a small laminar sphere: F_d = 6πηrv; buoyancy is F_b = ρVg"
      ]
    ],
    "qs": [
      {
        "q": "A 10 kg crate rests on a 20° ramp (mg sin 20° = 33.6 N; max static friction μ_s F_N = 41.5 N). What is the friction force?",
        "o": [
          "33.6 N up the ramp",
          "41.5 N up the ramp",
          "7.9 N down the ramp",
          "98.1 N up the ramp"
        ],
        "a": 0,
        "e": "Static friction is self-adjusting (F_f ≤ μ_s F_N). Since 33.6 N < 41.5 N, friction matches 33.6 N exactly so ΣF = 0."
      },
      {
        "q": "Why are a resting book's weight W and the table's normal force F_N NOT a Newton's 3rd Law pair?",
        "o": [
          "They do not have equal magnitudes",
          "They act in the same direction",
          "Both act on the same object and are different physical force types",
          "Normal force only exists when objects accelerate"
        ],
        "a": 2,
        "e": "3rd-Law pairs act on TWO DIFFERENT objects and have the SAME force type; weight's partner is the book's pull on Earth."
      }
    ]
  },
  "momentum": {
    "title": "A.2 Momentum, impulse & collisions",
    "words": [
      [
        "Linear momentum (p)",
        "Vector quantity p = mv, measured in kg m s⁻¹ or N s"
      ],
      [
        "Impulse (J)",
        "Change in momentum J = FΔt = Δp, equal to area under an F–t graph"
      ],
      [
        "Momentum conservation",
        "Total momentum stays constant in any isolated system with ΣF_ext = 0"
      ],
      [
        "Elastic collision",
        "Isolated collision conserving both total linear momentum and total kinetic energy"
      ],
      [
        "Inelastic collision",
        "Isolated collision conserving momentum while kinetic energy transfers to heat or sound"
      ]
    ],
    "qs": [
      {
        "q": "How do car airbags and crumple zones reduce injury during a frontal collision from a fixed initial speed?",
        "o": [
          "They reduce the passenger's total momentum change Δp",
          "They increase collision duration Δt for the same Δp, lowering average force F = Δp/Δt",
          "They eliminate linear momentum before the car stops",
          "They convert the crash into an elastic collision"
        ],
        "a": 1,
        "e": "For a given initial speed stopping to rest, Δp is unchanged; stretching Δt dramatically cuts peak and average force."
      },
      {
        "q": "A 2.0 kg trolley moving right at 4.5 m s⁻¹ collides head-on and sticks to a 1.0 kg trolley moving left at 1.5 m s⁻¹. What is their final velocity?",
        "o": [
          "3.5 m s⁻¹ to the right",
          "1.5 m s⁻¹ to the right",
          "2.5 m s⁻¹ to the left",
          "2.5 m s⁻¹ to the right"
        ],
        "a": 3,
        "e": "Take right positive: p_i = (2.0)(4.5) + (1.0)(−1.5) = +7.5 kg m s⁻¹. Dividing by total mass 3.0 kg gives +2.5 m s⁻¹ right."
      }
    ]
  },
  "circular": {
    "title": "A.2 Uniform circular motion",
    "words": [
      [
        "Angular speed (ω)",
        "Rate of angle swept in rad s⁻¹: ω = Δθ/Δt = 2π/T = 2πf"
      ],
      [
        "Centripetal acceleration",
        "Inward radial acceleration a = v²/r = ω²r caused by turning velocity direction"
      ],
      [
        "Centripetal force",
        "Resultant inward pull of real forces (mv²/r), never an extra FBD arrow"
      ],
      [
        "Tangent escape",
        "If inward force vanishes, an orbiting body flies straight along the tangent"
      ],
      [
        "Minimum loop speed",
        "At a vertical loop top, losing contact (F_N = 0) gives v_min = √(gr)"
      ]
    ],
    "qs": [
      {
        "q": "Why does centripetal force do zero work on an object moving in uniform circular motion?",
        "o": [
          "Centripetal force is always perpendicular to instantaneous velocity (cos 90° = 0)",
          "The object has zero acceleration while speed is constant",
          "Mass cancels out of work calculations",
          "Displacement is always zero over any path"
        ],
        "a": 0,
        "e": "Since W = Fs cos θ and F_c is always at 90° to instantaneous velocity v, W = 0 and kinetic energy stays constant."
      },
      {
        "q": "A car rounds a flat circular bend of radius r with static friction coefficient μ_s. How does its maximum cornering speed depend on mass m?",
        "o": [
          "Heavier cars can corner much faster because friction is larger",
          "Lighter cars always corner faster because mv²/r is smaller",
          "It is independent of mass: v_max = √(μ_s g r)",
          "It depends only on kinetic friction μ_d"
        ],
        "a": 2,
        "e": "Setting mv²/r ≤ μ_s mg cancels mass m on both sides, giving v_max = √(μ_s g r) independent of mass."
      }
    ]
  },
  "energy": {
    "title": "A.3 Work, energy, power & efficiency",
    "words": [
      [
        "Mechanical work (W)",
        "W = Fs cos θ in joules; area under F–s graph for varying force"
      ],
      [
        "Kinetic energy (E_k)",
        "Energy of motion E_k = ½mv² = p²/(2m); net work equals ΔE_k"
      ],
      [
        "Elastic PE (E_H)",
        "Energy stored in a Hookean spring: E_H = ½kΔx²"
      ],
      [
        "Power (P)",
        "Rate of doing work or transferring energy: P = ΔW/Δt = Fv, in watts"
      ],
      [
        "Efficiency (η)",
        "Ratio of useful to total energy or power (≤ 1); P_in always exceeds P_out"
      ],
      [
        "Sankey diagram",
        "Energy or power flow chart whose arrow widths are strictly proportional to power"
      ]
    ],
    "qs": [
      {
        "q": "A rifle and bullet recoil from rest with equal and opposite momentum p. Which carries more kinetic energy?",
        "o": [
          "Both carry the exact same kinetic energy",
          "The lighter bullet, because E_k = p²/(2m) is inversely proportional to mass",
          "The heavier rifle, because kinetic energy is proportional to mass",
          "Neither has kinetic energy because total momentum is zero"
        ],
        "a": 1,
        "e": "With identical p² in E_k = p²/(2m), smaller mass m gives strictly larger kinetic energy (a 500× lighter bullet gets 500× more E_k)."
      },
      {
        "q": "An electric hoist of efficiency 75% delivers 2.94 kW of useful lifting power. What electrical input power does it draw?",
        "o": [
          "2.21 kW",
          "2.94 kW",
          "3.69 kW",
          "3.92 kW"
        ],
        "a": 3,
        "e": "Since η = P_out / P_in, input power is P_in = P_out / 0.75 = 2.943 / 0.75 = 3.92 kW (always larger than P_out!)."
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
