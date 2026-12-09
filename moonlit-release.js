
/* =========================================================
   SIP A TEA — MOONLIT RELEASE
   Background image:
   moonlit-release-scene.png
   ========================================================= */
(function () {
  "use strict";

  if (document.getElementById("moonlitReleaseToken")) return;

  var css = `
    .mr-token-wrap{max-width:850px;margin:0 auto 38px;padding:0 20px;text-align:center}
    .mr-token-card{position:relative;display:flex;align-items:center;justify-content:center;gap:18px;width:100%;padding:22px 20px;border:1px solid #e2d6d8;border-radius:30px;background:linear-gradient(135deg,#f4e8e7,#efedf1 58%,#e8e9e5);color:#756657;cursor:pointer;box-shadow:0 8px 22px rgba(95,79,83,.07);transition:transform .25s ease,box-shadow .25s ease}
    .mr-token-card:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(95,79,83,.12)}
    .mr-token-card:focus-visible,.mr-close:focus-visible,.mr-mood:focus-visible{outline:3px solid #c7a8b7;outline-offset:4px}
    .mr-token-moon{flex:0 0 54px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fffdf8 0 12%,#f3e5e7 36%,#c9c4d2 78%,#aaa5b8 100%);box-shadow:0 0 18px rgba(215,196,211,.7),inset -5px -5px 9px rgba(105,98,122,.18)}
    .mr-token-copy{text-align:left}
    .mr-token-title{display:block;font:normal 24px Georgia,serif;letter-spacing:.3px}
    .mr-token-sub{display:block;margin-top:3px;color:#938477;font-size:12px;letter-spacing:.4px}
    .mr-token-arrow{margin-left:auto;font-size:23px;color:#9a8992}
    .mr-room[hidden]{display:none!important}
    .mr-room{position:fixed;inset:0;z-index:10050;overflow-y:auto;background:#242c3c;color:#fff9f1;font-family:"Trebuchet MS",Arial,sans-serif}
    .mr-room-inner{min-height:100%;padding:18px 18px 30px;background:radial-gradient(ellipse at 50% 0%,rgba(199,173,193,.2),transparent 55%),#252d3c}
    .mr-topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:1180px;margin:0 auto 14px}
    .mr-brand{font:normal clamp(25px,4vw,38px) Georgia,serif;color:#f4dfe0;letter-spacing:.4px}
    .mr-close{border:1px solid rgba(255,245,235,.4);border-radius:30px;padding:9px 16px;background:rgba(255,248,240,.13);color:#fff9f1;font:inherit;cursor:pointer}
    .mr-scene{position:relative;isolation:isolate;max-width:1180px;height:min(63vh,690px);min-height:390px;margin:auto;overflow:hidden;border:1px solid rgba(255,255,255,.2);border-radius:24px;background:#384052 url("moonlit-release-scene.png") center 54%/cover no-repeat;box-shadow:0 18px 45px rgba(0,0,0,.28)}
    .mr-scene:after{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,rgba(20,27,43,.05),transparent 48%,rgba(20,25,36,.14));pointer-events:none}
    .mr-scene-caption{position:absolute;z-index:3;left:24px;top:22px;max-width:260px;color:#fff5ee;text-shadow:0 2px 12px rgba(25,28,42,.55)}
    .mr-scene-caption strong{display:block;font:italic 22px Georgia,serif;font-weight:normal}
    .mr-scene-caption span{display:block;margin-top:5px;font:italic 13px Georgia,serif}
    
/* Moonlit garden rain */
.mr-rain-layer {
  position:absolute;
  inset:0;
  z-index:2;
  overflow:hidden;
  pointer-events:none;
  opacity:.18;
  transition:opacity .4s ease;
}

.mr-rain-layer::before,
.mr-rain-layer::after {
  content:"";
  position:absolute;
  inset:-35% -15%;
  background-image:repeating-linear-gradient(
    105deg,
    transparent 0 18px,
    rgba(246,248,255,.72) 19px,
    transparent 20px 42px
  );
  background-size:42px 74px;
  animation:mr-rain-fall var(--mr-rain-speed, 2s) linear infinite;
}

.mr-rain-layer::after {
  background-size:68px 100px;
  background-position:24px 12px;
  opacity:.6;
}

@keyframes mr-rain-fall {
  to { transform:translate3d(-18px,74px,0); }
}

.mr-scene[data-rain="drizzle"] .mr-rain-layer {
  opacity:.18;
  --mr-rain-speed:2s;
}

.mr-scene[data-rain="light"] .mr-rain-layer {
  opacity:.3;
  --mr-rain-speed:1.3s;
}

.mr-scene[data-rain="moderate"] .mr-rain-layer {
  opacity:.43;
  --mr-rain-speed:.9s;
}

.mr-scene[data-rain="heavy"] .mr-rain-layer {
  opacity:.58;
  --mr-rain-speed:.55s;
}

    .mr-controls{max-width:900px;margin:20px auto 0;padding:20px;border:1px solid rgba(255,255,255,.17);border-radius:22px;background:rgba(255,255,255,.08);backdrop-filter:blur(8px);text-align:center}
    .mr-prompt{margin:0 0 5px;color:#f5e8e6;font:normal 21px Georgia,serif}
    .mr-hint{margin:0 0 17px;color:#d4cbd0;font-size:13px}
    .mr-moods{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
    .mr-mood{min-height:76px;padding:12px 8px;border:1px solid rgba(255,255,255,.3);border-radius:18px;background:rgba(244,231,232,.13);color:#fff8f2;cursor:pointer;transition:background .2s ease,transform .2s ease,border-color .2s ease}
    .mr-mood:hover{transform:translateY(-2px);background:rgba(244,231,232,.23)}
    .mr-mood[aria-pressed="true"]{background:rgba(222,190,202,.3);border-color:#e8cbd5;box-shadow:inset 0 0 0 1px rgba(255,255,255,.15)}
    .mr-mood b{display:block;font:normal 20px Georgia,serif}
    .mr-mood span{display:block;margin-top:4px;color:#e0d6d8;font-size:11px}
    .mr-message{min-height:27px;margin:17px 0 0;color:#f2dfe0;font:italic 15px Georgia,serif}
    .mr-reset{margin-top:10px;border:0;background:transparent;color:#d9cbd1;text-decoration:underline;text-underline-offset:4px;font:inherit;font-size:12px;cursor:pointer}
   /* Moonlit Release — Sip a Tea soft style */
.mr-room {
  background: #f5f0e7;
  color: #756657;
  font-family: "Trebuchet MS", Arial, sans-serif;
}

.mr-room-inner {
  background: #f5f0e7;
}

.mr-brand {
  color: #756657;
}

.mr-close {
  border: 1px solid #e7ded1;
  background: #fffdf8;
  color: #756657;
}

.mr-controls {
  background: #fffdf8;
  border: 1px solid #e7ded1;
  border-radius: 38px;
}

.mr-prompt {
  color: #756657;
}

.mr-hint,
.mr-mood span {
  color: #a39482;
}

.mr-mood {
  border: 1px solid #e7ded1;
  border-radius: 50%;
  color: #756657;
  background: #faf8f5;
}

.mr-mood:nth-child(1) { background: #f5e9e4; }
.mr-mood:nth-child(2) { background: #efedf0; }
.mr-mood:nth-child(3) { background: #edf0e7; }
.mr-mood:nth-child(4) { background: #e9e4ed; }

.mr-mood[aria-pressed="true"] {
  border: 2px solid #a39482;
  box-shadow: none;
}

.mr-message {
  color: #8d7b83;
}

.mr-reset {
  color: #8e8293;
}

.mr-shower-head {
  position: absolute;
  z-index: 4;
  top: 12%;
  left: 65%;
  width: 130px;
}

.mr-shower-head svg {
  display: block;
  width: 100%;
}

.mr-shower-stream {
  top: 21%;
  left: 70%;
}

@media(max-width:650px) {
  .mr-shower-head {
    top: 12%;
    left: 61%;
    width: 100px;
  }

  .mr-shower-stream {
    top: 22%;
    left: 68%;
  }
}

.mr-rain-controls {
  margin:0 0 22px;
}

.mr-rain-title {
  margin:0 0 10px;
  color:#e9dfe0;
  font:normal 16px Georgia,serif;
}

.mr-rain-options {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:8px;
}

.mr-rain-choice {
  padding:10px 5px;
  border:1px solid rgba(255,255,255,.25);
  border-radius:20px;
  background:rgba(255,255,255,.07);
  color:#f5eeee;
  font:12px Georgia,serif;
  cursor:pointer;
}

.mr-rain-choice[aria-pressed="true"] {
  background:rgba(222,190,202,.3);
  border-color:#e8cbd5;
}

@media(max-width:650px) {
  .mr-rain-options {
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
}

@media (min-width: 651px) {
  .mr-scene {
    background-position: center 35%;
  }
}
    @media(max-width:650px){
      .mr-token-wrap{padding:0 14px;margin-bottom:28px}
      .mr-token-card{justify-content:flex-start;padding:18px 15px;border-radius:24px;gap:13px}
      .mr-token-moon{width:46px;height:46px;flex-basis:46px}
      .mr-token-title{font-size:21px}
      .mr-room-inner{padding:12px 10px 22px}
      .mr-topbar{margin-bottom:10px}
      .mr-brand{font-size:25px}
      .mr-close{padding:8px 11px;font-size:12px}
      .mr-scene{height:48vh;min-height:310px;border-radius:17px;background-position:54% center}
      .mr-scene-caption{left:13px;top:12px;max-width:155px}
      .mr-scene-caption strong{font-size:17px}
      .mr-scene-caption span{font-size:11px}

      .mr-controls{margin-top:12px;padding:15px 11px;border-radius:17px}
      .mr-moods{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      .mr-mood{min-height:67px}
    }
    @media(prefers-reduced-motion:reduce){.mr-token-card,.mr-mood,.mr-shower-stream{transition:none!important;animation:none!important}}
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
        <div class="mr-scene" id="mrScene" data-rain="drizzle" role="img" aria-label="A warm wooden soaking tub in a quiet Japanese stone garden under a pink silver full moon">
          <div class="mr-scene-caption">
            <strong>Let it out.</strong>
            <span>You're safe to pause here.</span>
          </div>
  
<div class="mr-rain-layer" aria-hidden="true"></div>
        </div>
        <div class="mr-controls">
          <p class="mr-prompt">What does this moment feel like?</p>
          <p class="mr-hint">Choose gently. There is no right or wrong way.</p>
          
<div class="mr-rain-controls">
  <p class="mr-rain-title">Rain in the garden</p>
  <div class="mr-rain-options">
    <button class="mr-rain-choice" data-rain-choice="drizzle" aria-pressed="true" type="button">Drizzle</button>
    <button class="mr-rain-choice" data-rain-choice="light" aria-pressed="false" type="button">Light</button>
    <button class="mr-rain-choice" data-rain-choice="moderate" aria-pressed="false" type="button">Moderate</button>
    <button class="mr-rain-choice" data-rain-choice="heavy" aria-pressed="false" type="button">Downpour</button>
  </div>
</div>

          <div class="mr-moods">
            <button class="mr-mood" type="button" data-mood="weep" aria-pressed="false"><b>Weep</b><span>A gentle flow</span></button>
            <button class="mr-mood" type="button" data-mood="cry" aria-pressed="false"><b>Cry</b><span>A steady flow</span></button>
            <button class="mr-mood" type="button" data-mood="sob" aria-pressed="false"><b>Sob</b><span>A stronger flow</span></button>
            <button class="mr-mood" type="button" data-mood="wail" aria-pressed="false"><b>Wail</b><span>Let it pour</span></button>
          </div>
          <p class="mr-message" id="mrMessage" aria-live="polite">Take your time. You don't need to explain anything.</p>
          <button class="mr-reset" id="mrReset" type="button">Begin another quiet moment</button>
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
   var rainButtons = Array.prototype.slice.call(room.querySelectorAll("[data-rain-choice]"));
  var finishTimer = null;
  var previousFocus = null;

var moods = {
  weep: {
    rain: "drizzle",
    message: "A little at a time. Let the quiet hold you."
  },
  cry: {
    rain: "light",
    message: "You can let the tears come. Nothing needs fixing right now."
  },
  sob: {
    rain: "moderate",
    message: "Breathe when you can. This moment will move through you."
  },
  wail: {
    rain: "heavy",
    message: "Let it pour, then let the stillness return."
  }
};

  function clearFlow() {
  scene.classList.remove("is-running");
  scene.removeAttribute("data-mood");

  moodButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", "false");
  });
}

  function openRoom() {
    previousFocus = document.activeElement;
    room.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeRoom() {
    room.hidden = true;
    document.body.style.overflow = "";
    clearFlow();
    message.textContent = "Take your time. You don't need to explain anything.";
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  function chooseMood(event) {
    var button = event.currentTarget;
    var mood = button.getAttribute("data-mood");
    var setting = moods[mood];

    clearFlow();
    button.setAttribute("aria-pressed", "true");
    scene.setAttribute("data-mood", mood);
    scene.style.setProperty("--mr-stream-width", setting.width);
    scene.classList.add("is-running");
    message.textContent = "The water is flowing…";

    finishTimer = window.setTimeout(function () {
      scene.classList.remove("is-running");
      message.textContent = setting.message + " The bath is warm and waiting.";
      finishTimer = null;
    }, 4200);
  }

  token.addEventListener("click", openRoom);
  closeButton.addEventListener("click", closeRoom);

  resetButton.addEventListener("click", function () {
    clearFlow();
    message.textContent = "Take your time. You don't need to explain anything.";
  });

  moodButtons.forEach(function (button) {
    button.addEventListener("click", chooseMood);
  });
   rainButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var rain = button.getAttribute("data-rain-choice");

    scene.setAttribute("data-rain", rain);

    rainButtons.forEach(function (item) {
      item.setAttribute(
        "aria-pressed",
        item === button ? "true" : "false"
      );
    });
  });
});

  document.addEventListener("keydown", function (event) {
    if (!room.hidden && event.key === "Escape") closeRoom();
  });
})();
