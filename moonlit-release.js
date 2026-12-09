/* =========================================================
   SIP A TEA — MOONLIT RELEASE (drawn garden version)
   No image file needed: the Japanese garden is drawn in SVG,
   in the same soft Morandi colours as the rest of the site.
   Mood (weep / cry / sob / wail) controls how hard it rains.
   ========================================================= */
(function () {
  "use strict";

  if (document.getElementById("moonlitReleaseToken")) return;

  var css = `
    .mr-token-wrap{max-width:850px;margin:0 auto 38px;padding:0 20px;text-align:center}
    .mr-token-card{position:relative;display:flex;align-items:center;justify-content:center;gap:18px;width:100%;padding:22px 20px;border:1px solid #e2d6d8;border-radius:30px;background:linear-gradient(135deg,#f4e8e7,#efedf1 58%,#e8e9e5);color:#756657;cursor:pointer;box-shadow:0 8px 22px rgba(95,79,83,.07);transition:transform .25s ease,box-shadow .25s ease}
    .mr-token-card:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(95,79,83,.12)}
    .mr-token-card:focus-visible,.mr-close:focus-visible,.mr-mood:focus-visible,.mr-reset:focus-visible{outline:3px solid #c7a8b7;outline-offset:4px}
    .mr-token-moon{flex:0 0 54px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fffdf8 0 12%,#f3e5e7 36%,#c9c4d2 78%,#aaa5b8 100%);box-shadow:0 0 18px rgba(215,196,211,.7),inset -5px -5px 9px rgba(105,98,122,.18)}
    .mr-token-copy{text-align:left}
    .mr-token-title{display:block;font:normal 24px Georgia,serif;letter-spacing:.3px}
    .mr-token-sub{display:block;margin-top:3px;color:#938477;font-size:12px;letter-spacing:.4px}
    .mr-token-arrow{margin-left:auto;font-size:23px;color:#9a8992}

    .mr-room[hidden]{display:none!important}
    .mr-room{position:fixed;inset:0;z-index:10050;overflow-y:auto;background:#f5f0e7;color:#756657;font-family:"Trebuchet MS",Arial,sans-serif}
    .mr-room-inner{min-height:100%;padding:18px 18px 30px;background:#f5f0e7}
    .mr-topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:1000px;margin:0 auto 14px}
    .mr-brand{font:normal clamp(25px,4vw,36px) Georgia,serif;color:#756657;letter-spacing:.4px}
    .mr-close{border:1px solid #e7ded1;border-radius:30px;padding:9px 16px;background:#fffdf8;color:#756657;font:inherit;cursor:pointer}

    /* ===== 畫出嚟嘅日式庭園 ===== */
    .mr-scene{position:relative;isolation:isolate;max-width:1000px;height:min(56vh,560px);min-height:320px;margin:auto;overflow:hidden;border:1px solid #e7ded1;border-radius:38px;background:#6b6f8d;box-shadow:0 12px 30px rgba(95,79,83,.14)}
    .mr-svg{position:absolute;inset:0;width:100%;height:100%;display:block;transition:filter .9s ease}
    .mr-scene[data-rain="moderate"] .mr-svg{filter:brightness(.92)}
    .mr-scene[data-rain="heavy"] .mr-svg{filter:brightness(.82) saturate(.92)}
    .mr-moon{transition:opacity .9s ease}
    .mr-scene[data-rain="moderate"] .mr-moon{opacity:.75}
    .mr-scene[data-rain="heavy"] .mr-moon{opacity:.5}
    .mr-stars{transition:opacity .9s ease}
    .mr-scene[data-rain="moderate"] .mr-stars,.mr-scene[data-rain="heavy"] .mr-stars{opacity:0}
    .mr-cloud{animation:mr-drift 40s linear infinite alternate}
    @keyframes mr-drift{to{transform:translateX(40px)}}
    .mr-glow{animation:mr-flicker 3.6s ease-in-out infinite}
    @keyframes mr-flicker{50%{opacity:.7}}
    .mr-tw{animation:mr-tw 3s ease-in-out infinite}.mr-tw:nth-child(2n){animation-delay:1.2s}
    @keyframes mr-tw{50%{opacity:.25}}

    /* 池塘漣漪：雨愈大，漣漪愈多愈快 */
    .mr-rp{fill:none;stroke:rgba(255,255,255,.75);stroke-width:1.4;transform-box:fill-box;transform-origin:center;opacity:0;animation:mr-ripple 2.6s ease-out infinite}
    .mr-rp:nth-child(2){animation-delay:.9s}.mr-rp:nth-child(3){animation-delay:1.5s}.mr-rp:nth-child(4){animation-delay:.4s}.mr-rp:nth-child(5){animation-delay:2s}.mr-rp:nth-child(6){animation-delay:1.1s}
    .mr-rp:nth-child(n+3){display:none}
    .mr-scene[data-rain="light"] .mr-rp:nth-child(n+3):nth-child(-n+4){display:inline}
    .mr-scene[data-rain="moderate"] .mr-rp:nth-child(-n+5){display:inline}
    .mr-scene[data-rain="heavy"] .mr-rp{display:inline;animation-duration:1.5s}
    @keyframes mr-ripple{0%{opacity:.9;transform:scale(.15)}100%{opacity:0;transform:scale(1.5)}}

    /* 落雨 */
    .mr-rain-layer{position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none;opacity:.18;transition:opacity .5s ease}
    .mr-rain-layer::before,.mr-rain-layer::after{content:"";position:absolute;inset:-35% -15%;background-image:repeating-linear-gradient(105deg,transparent 0 18px,rgba(246,248,255,.72) 19px,transparent 20px 42px);background-size:42px 74px;animation:mr-rain-fall var(--mr-rain-speed,2s) linear infinite}
    .mr-rain-layer::after{background-size:68px 100px;background-position:24px 12px;opacity:.6}
    @keyframes mr-rain-fall{to{transform:translate3d(-18px,74px,0)}}
    .mr-scene[data-rain="drizzle"] .mr-rain-layer{opacity:.18;--mr-rain-speed:2s}
    .mr-scene[data-rain="light"] .mr-rain-layer{opacity:.3;--mr-rain-speed:1.3s}
    .mr-scene[data-rain="moderate"] .mr-rain-layer{opacity:.43;--mr-rain-speed:.9s}
    .mr-scene[data-rain="heavy"] .mr-rain-layer{opacity:.58;--mr-rain-speed:.55s}

    .mr-scene-caption{position:absolute;z-index:3;left:24px;top:20px;max-width:260px;color:#fff7f0;text-shadow:0 2px 12px rgba(40,40,60,.6)}
    .mr-scene-caption strong{display:block;font:italic 22px Georgia,serif;font-weight:normal}
    .mr-scene-caption span{display:block;margin-top:4px;font:italic 13px Georgia,serif}

    .mr-controls{max-width:760px;margin:20px auto 0;padding:22px 20px;border:1px solid #e7ded1;border-radius:38px;background:#fffdf8;text-align:center}
    .mr-prompt{margin:0 0 4px;color:#756657;font:normal 21px Georgia,serif}
    .mr-hint{margin:0 0 17px;color:#a39482;font-size:13px}
    .mr-zh{display:block;margin-top:2px;color:#a39482;font-size:12px}
    .mr-moods{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
    .mr-mood{min-height:84px;padding:12px 6px;border:1px solid #e7ded1;border-radius:50%;color:#756657;cursor:pointer;transition:transform .2s ease,border-color .2s ease}
    .mr-mood:nth-child(1){background:#f5e9e4}.mr-mood:nth-child(2){background:#efedf0}.mr-mood:nth-child(3){background:#edf0e7}.mr-mood:nth-child(4){background:#e9e4ed}
    .mr-mood:hover{transform:translateY(-2px)}
    .mr-mood[aria-pressed="true"]{border:2px solid #a39482}
    .mr-mood b{display:block;font:normal 19px Georgia,serif}
    .mr-mood span{display:block;margin-top:2px;color:#a39482;font-size:11px}
    .mr-message{min-height:27px;margin:17px 0 0;color:#8d7b83;font:italic 15px Georgia,serif}
    .mr-reset{margin-top:10px;border:0;background:transparent;color:#8e8293;text-decoration:underline;text-underline-offset:4px;font:inherit;font-size:12px;cursor:pointer}

    @media(max-width:650px){
      .mr-token-wrap{padding:0 14px;margin-bottom:28px}
      .mr-token-card{justify-content:flex-start;padding:18px 15px;border-radius:24px;gap:13px}
      .mr-token-moon{width:46px;height:46px;flex-basis:46px}
      .mr-token-title{font-size:21px}
      .mr-room-inner{padding:12px 10px 22px}
      .mr-brand{font-size:24px}
      .mr-close{padding:8px 11px;font-size:12px}
      .mr-scene{height:46vh;min-height:290px;border-radius:26px}
      .mr-scene-caption{left:14px;top:12px;max-width:170px}
      .mr-scene-caption strong{font-size:17px}.mr-scene-caption span{font-size:11px}
      .mr-controls{margin-top:12px;padding:16px 11px;border-radius:26px}
      .mr-moods{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      .mr-mood{min-height:72px;border-radius:36px}
    }
    @media(prefers-reduced-motion:reduce){.mr-token-card,.mr-mood,.mr-svg,.mr-moon,.mr-stars,.mr-rain-layer{transition:none!important}.mr-cloud,.mr-glow,.mr-tw,.mr-rp,.mr-rain-layer::before,.mr-rain-layer::after{animation:none!important}}
  `;

  var style = document.createElement("style");
  style.id = "moonlitReleaseStyles";
  style.textContent = css;
  document.head.appendChild(style);

  var continueSection = document.querySelector(".continue-section");
  if (!continueSection) {
    console.warn("[Moonlit Release] .continue-section was not found.");
    return;
  }

  /* 日式庭園：月、石燈籠、竹、松枝、池塘、踏腳石 */
  var GARDEN = `
    <svg class="mr-svg" viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="mrSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#596085"/><stop offset=".55" stop-color="#8c88a8"/><stop offset="1" stop-color="#dcc5cb"/></linearGradient>
        <radialGradient id="mrMoon" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fffaf6"/><stop offset=".6" stop-color="#f1d9dc"/><stop offset="1" stop-color="#cfc0d3"/></radialGradient>
        <radialGradient id="mrHalo"><stop offset="0" stop-color="#fff0f0" stop-opacity=".4"/><stop offset="1" stop-color="#fff0f0" stop-opacity="0"/></radialGradient>
        <radialGradient id="mrLamp"><stop offset="0" stop-color="#f6dca0" stop-opacity=".6"/><stop offset="1" stop-color="#f6dca0" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="600" height="340" fill="url(#mrSky)"/>
      <g class="mr-stars" fill="#fff"><circle class="mr-tw" cx="60" cy="34" r="1.3" opacity=".8"/><circle class="mr-tw" cx="132" cy="62" r="1.1" opacity=".7"/><circle class="mr-tw" cx="226" cy="26" r="1.4" opacity=".8"/><circle class="mr-tw" cx="300" cy="54" r="1.1" opacity=".6"/><circle class="mr-tw" cx="540" cy="30" r="1.3" opacity=".8"/><circle class="mr-tw" cx="90" cy="104" r="1" opacity=".6"/><circle class="mr-tw" cx="580" cy="84" r="1.1" opacity=".7"/></g>
      <g class="mr-moon"><circle cx="440" cy="84" r="70" fill="url(#mrHalo)"/><circle cx="440" cy="84" r="34" fill="url(#mrMoon)"/><g fill="#bfaec6" opacity=".28"><circle cx="430" cy="76" r="6"/><circle cx="452" cy="94" r="8"/><circle cx="446" cy="68" r="4"/></g></g>
      <g class="mr-cloud" fill="#fff" opacity=".14"><ellipse cx="380" cy="72" rx="62" ry="6"/><ellipse cx="505" cy="104" rx="52" ry="5"/><ellipse cx="250" cy="96" rx="48" ry="4"/></g>
      <path d="M0 214Q90 170 180 200T360 190T600 202V340H0Z" fill="#7a789a" opacity=".85"/>
      <path d="M0 244Q120 206 240 234T480 230T600 238V340H0Z" fill="#666c8a"/>
      <g><path d="M540 340V66M562 340V88M584 340V76" stroke="#8fa385" stroke-width="7" stroke-linecap="round"/><g stroke="#6f8266" stroke-width="2"><path d="M535 130h10M535 196h10M535 262h10M557 150h10M557 224h10M579 120h10M579 200h10M579 272h10"/></g><g fill="#7f9672"><ellipse cx="520" cy="110" rx="22" ry="4.500" transform="rotate(-24 520 110)"/><ellipse cx="610" cy="104" rx="20" ry="4" transform="rotate(20 610 104)"/><ellipse cx="528" cy="178" rx="22" ry="4.500" transform="rotate(-20 528 178)"/><ellipse cx="548" cy="96" rx="18" ry="4" transform="rotate(-30 548 96)"/></g></g>
      <g><path d="M-10 38Q70 52 156 28" fill="none" stroke="#3f4a47" stroke-width="6" stroke-linecap="round"/><g stroke="#4b5a52" stroke-width="2.200" stroke-linecap="round" fill="none"><path transform="translate(38 46)" d="M0 0l12-8M0 0l14 0M0 0l12 8M0 0l-12-8M0 0l-14 0M0 0l-12 8"/><path transform="translate(92 46)" d="M0 0l12-8M0 0l14 0M0 0l12 8M0 0l-12-8M0 0l-14 0M0 0l-12 8"/><path transform="translate(140 32)" d="M0 0l12-8M0 0l14 0M0 0l12 8M0 0l-12-8M0 0l-14 0M0 0l-12 8"/></g></g>
      <g><circle class="mr-glow" cx="190" cy="196" r="56" fill="url(#mrLamp)"/>
        <rect x="170" y="254" width="40" height="9" rx="2" fill="#8f8f96"/><rect x="183" y="218" width="14" height="38" fill="#a2a2a9"/><rect x="168" y="209" width="44" height="10" rx="2" fill="#8f8f96"/>
        <rect x="176" y="178" width="28" height="31" fill="#a9a9b0"/><rect x="182" y="184" width="16" height="19" rx="1" fill="#f6dca0"/>
        <path d="M156 180Q190 168 224 180L190 156Z" fill="#7f7f88"/><circle cx="190" cy="152" r="4.500" fill="#8f8f96"/></g>
      <path d="M0 262Q150 246 300 258T600 256V340H0Z" fill="#6f7d79"/>
      <ellipse cx="320" cy="292" rx="138" ry="25" fill="#7f89a8" stroke="#a3abc3" stroke-width="2"/>
      <ellipse cx="372" cy="288" rx="18" ry="3.500" fill="#fff0f0" opacity=".45"/>
      <g><ellipse class="mr-rp" cx="270" cy="290" rx="22" ry="6"/><ellipse class="mr-rp" cx="350" cy="298" rx="22" ry="6"/><ellipse class="mr-rp" cx="310" cy="283" rx="20" ry="5.500"/><ellipse class="mr-rp" cx="395" cy="293" rx="20" ry="5.500"/><ellipse class="mr-rp" cx="240" cy="299" rx="20" ry="5.500"/><ellipse class="mr-rp" cx="330" cy="302" rx="18" ry="5"/></g>
      <g fill="#9a9aa0" stroke="#7f7f86" stroke-width="1.500"><ellipse cx="70" cy="324" rx="22" ry="7"/><ellipse cx="118" cy="312" rx="19" ry="6.500"/><ellipse cx="162" cy="301" rx="16" ry="6"/></g>
      <path d="M0 304Q200 288 400 302T600 296V340H0Z" fill="#5d6b68"/>
    </svg>`;

  continueSection.insertAdjacentHTML("afterend", `
    <section class="mr-token-wrap" aria-label="Moonlit Release">
      <button class="mr-token-card" id="moonlitReleaseToken" type="button" aria-haspopup="dialog" aria-controls="moonlitReleaseRoom">
        <span class="mr-token-moon" aria-hidden="true"></span>
        <span class="mr-token-copy">
          <span class="mr-token-title">Moonlit Release</span>
          <span class="mr-token-sub">A little space to let your feelings flow.</span>
        </span>
        <span class="mr-token-arrow" aria-hidden="true">›</span>
      </button>
    </section>
  `);

  document.body.insertAdjacentHTML("beforeend", `
    <section class="mr-room" id="moonlitReleaseRoom" role="dialog" aria-modal="true" aria-labelledby="mrRoomTitle" hidden>
      <div class="mr-room-inner">
        <div class="mr-topbar">
          <div class="mr-brand" id="mrRoomTitle">Moonlit Release</div>
          <button class="mr-close" id="mrClose" type="button">← Back to Sip a Tea</button>
        </div>
        <div class="mr-scene" id="mrScene" data-rain="drizzle" role="img" aria-label="A quiet Japanese garden at dusk with a stone lantern, a small pond and bamboo under a pink silver moon, with rain falling">
          ${GARDEN}
          <div class="mr-scene-caption">
            <strong>Let it out.</strong>
            <span>You're safe to pause here. 喺度停一停，好安全。</span>
          </div>
          <div class="mr-rain-layer" aria-hidden="true"></div>
        </div>
        <div class="mr-controls">
          <p class="mr-prompt">What does this moment feel like?<span class="mr-zh">呢一刻係咩感覺？</span></p>
          <p class="mr-hint">Choose gently. There is no right or wrong way.<span class="mr-zh">慢慢揀，冇對錯。</span></p>
          <div class="mr-moods">
            <button class="mr-mood" type="button" data-mood="weep" aria-pressed="false"><b>Weep</b><span>A gentle flow · 輕輕流</span></button>
            <button class="mr-mood" type="button" data-mood="cry" aria-pressed="false"><b>Cry</b><span>A steady flow · 穩穩流</span></button>
            <button class="mr-mood" type="button" data-mood="sob" aria-pressed="false"><b>Sob</b><span>A stronger flow · 大啲流</span></button>
            <button class="mr-mood" type="button" data-mood="wail" aria-pressed="false"><b>Wail</b><span>Let it pour · 盡情傾盆</span></button>
          </div>
          <p class="mr-message" id="mrMessage" aria-live="polite"></p>
          <button class="mr-reset" id="mrReset" type="button">Begin another quiet moment · 再靜一靜</button>
        </div>
      </div>
    </section>
  `);

  var token = document.getElementById("moonlitReleaseToken");
  var room = document.getElementById("moonlitReleaseRoom");
  var closeButton = document.getElementById("mrClose");
  var scene = document.getElementById("mrScene");
  var message = document.getElementById("mrMessage");
  var resetButton = document.getElementById("mrReset");
  var moodButtons = Array.prototype.slice.call(room.querySelectorAll("[data-mood]"));
  var previousFocus = null;

  var DEFAULT = "Take your time. You don't need to explain anything. · 慢慢嚟，你唔使解釋任何嘢。";
  var moods = {
    weep: { rain: "drizzle",  message: "A little at a time. Let the quiet hold you. · 一啲一啲嚟，等安靜抱住你。" },
    cry:  { rain: "light",    message: "You can let the tears come. Nothing needs fixing right now. · 眼淚想落就落，而家乜都唔使修補。" },
    sob:  { rain: "moderate", message: "Breathe when you can. This moment will move through you. · 有氣就呼吸，呢一刻會慢慢流過。" },
    wail: { rain: "heavy",    message: "Let it pour, then let the stillness return. · 盡情傾盆，之後平靜自然返嚟。" }
  };

  function clearFlow() {
    moodButtons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
  }
  function openRoom() {
    previousFocus = document.activeElement;
    room.hidden = false;
    document.body.style.overflow = "hidden";
    message.textContent = DEFAULT;
    closeButton.focus();
  }
  function closeRoom() {
    room.hidden = true;
    document.body.style.overflow = "";
    clearFlow();
    scene.setAttribute("data-rain", "drizzle");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }
  function chooseMood(event) {
    var button = event.currentTarget;
    var setting = moods[button.getAttribute("data-mood")];
    clearFlow();
    button.setAttribute("aria-pressed", "true");
    scene.setAttribute("data-rain", setting.rain);
    message.textContent = setting.message;
  }

  token.addEventListener("click", openRoom);
  closeButton.addEventListener("click", closeRoom);
  resetButton.addEventListener("click", function () {
    clearFlow();
    scene.setAttribute("data-rain", "drizzle");
    message.textContent = DEFAULT;
  });
  moodButtons.forEach(function (b) { b.addEventListener("click", chooseMood); });
  document.addEventListener("keydown", function (event) {
    if (!room.hidden && event.key === "Escape") closeRoom();
  });
})();
