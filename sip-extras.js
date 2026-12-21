/* =========================================================
   Sip a Tea extras
   1. Floating ice cubes (penguin + Susu)
   2. Have a Cuppa  -> white tea cup with one tea-leaf pattern
   3. Make a Treat  -> glass jar of tsujiura senbei (辻占煎餅)
   One file: adds its own CSS + HTML. Load with:
   <script src="sip-extras.js" charset="utf-8"></script>
   ========================================================= */
(function () {
  "use strict";

  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 內容 ---------- */

  var PATTERNS = [
    { id: "circle", en: "Circle", zh: "圓圈", meanEn: "Wholeness", meanZh: "圓滿",
      readEn: "Something is slowly coming full circle.",
      readZh: "事情慢慢走到完整，唔使心急。" },
    { id: "heart", en: "Heart", zh: "心形", meanEn: "Love & connection", meanZh: "愛與連結",
      readEn: "Someone is thinking of you. Be a little kinder to yourself too.",
      readZh: "有人記掛住你，你都值得多疼自己啲。" },
    { id: "bird", en: "Bird", zh: "小鳥", meanEn: "Good news", meanZh: "好消息",
      readEn: "Good news is on its way. Wait gently.",
      readZh: "好消息正喺路上，輕輕等一等。" },
    { id: "star", en: "Star", zh: "星星", meanEn: "Hope", meanZh: "希望",
      readEn: "A small light is waiting far ahead. Keep walking.",
      readZh: "遠處有粒小光，慢慢行就到。" },
    { id: "anchor", en: "Anchor", zh: "船錨", meanEn: "Stability", meanZh: "安穩",
      readEn: "You have a safe place to rest.",
      readZh: "你有個地方可以安穩停低。" }
  ];

  var SHAPES = {
    circle: '<circle cx="50" cy="50" r="22"/>',
    heart:  '<path d="M50 72C28 56 22 45 28 36 34 28 45 31 50 39 55 31 66 28 72 36 78 45 72 56 50 72Z"/>',
    bird:   '<path d="M22 56Q37 34 50 52Q63 34 78 56"/><path d="M50 52V60"/>',
    star:   '<polygon points="50,24 57,43 77,43 61,55 67,75 50,63 33,75 39,55 23,43 43,43"/>',
    anchor: '<circle cx="50" cy="27" r="6"/><path d="M50 33V73M40 44H60M27 58Q31 76 50 76 69 76 73 58M27 58L23 65M73 58L77 65"/>'
  };

  var FORTUNES = [
    { jp: "一期一会", en: "Every meeting happens only once.", zh: "每次相遇都只有一次，好好珍惜。" },
    { jp: "七転び八起き", en: "Fall seven times, rise eight.", zh: "跌七次，第八次企返起身。" },
    { jp: "笑う門には福来る", en: "Fortune comes to the home that laughs.", zh: "笑口常開，福氣自然嚟。" },
     { jp: "これからよくなる", en: "Things will get better from here.", zh: "現在開始，情況好轉。" },
    { jp: "継続は力なり", en: "Persistence becomes power.", zh: "一步一步，積少成多。" },
     { jp: "水に流す", en: "Let it flow in the water Forgive and forget", zh: "讓它隨水流去吧。" },
     { jp: "苦は楽の種", en: "Hardship is the seed of comfort No pain, no gain", zh: "不經一番寒徹骨，焉得梅花撲鼻香。" },
    { jp: "花より団子", en: "Dumplings over flowers.", zh: "食飽飽，比賞花更幸福。" }
  ];

  /* ---------- CSS ---------- */

  var CSS = [
    /* 冰塊 */
    ".sipx-ice{margin:26px auto;max-width:360px;padding:0 12px}",
    ".sipx-ice-tray{display:flex;justify-content:center;gap:34px;padding:10px 16px}",
    ".sipx-cube{position:relative;width:84px;height:84px;border-radius:18px;background:linear-gradient(135deg,rgba(255,255,255,.8),rgba(190,214,222,.5));border:2px solid rgba(255,255,255,.85);box-shadow:inset -5px -6px 10px rgba(130,165,175,.25),inset 4px 4px 8px rgba(255,255,255,.7),0 6px 10px rgba(90,110,115,.15);animation:sipx-float 4.6s ease-in-out infinite}",
    ".sipx-cube::before{content:'';position:absolute;left:10px;top:9px;width:22px;height:7px;border-radius:6px;background:rgba(255,255,255,.85);transform:rotate(-24deg)}",
    ".sipx-cube-b{animation-duration:5.4s;animation-delay:-2s}",
    "@keyframes sipx-float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}",
    ".sipx-head{position:absolute;left:50%;top:50%;width:46px;height:42px;margin:-19px 0 0 -23px}",
    /* 企鵝 */
    ".sipx-pen .pen-head{position:absolute;inset:0;background:#5f6b75;border-radius:50% 50% 46% 46%}",
    ".sipx-pen .pen-face{position:absolute;left:7px;right:7px;top:12px;bottom:2px;background:#f5f1ea;border-radius:50% 50% 44% 44%}",
    ".sipx-pen .pen-eye{position:absolute;top:16px;width:6px;height:7px;background:#26292d;border-radius:50%}",
    ".sipx-pen .pen-eye::after{content:'';position:absolute;left:1px;top:1px;width:2px;height:2px;background:#fff;border-radius:50%}",
    ".sipx-pen .pen-l{left:13px}.sipx-pen .pen-r{right:13px}",
    ".sipx-pen .pen-beak{position:absolute;left:50%;top:23px;margin-left:-5px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid #d9a97c}",
    ".sipx-pen .pen-cheek{position:absolute;top:25px;width:7px;height:4px;background:#e3a9a0;opacity:.6;border-radius:50%}",
    ".sipx-pen .pen-cl{left:8px}.sipx-pen .pen-cr{right:8px}",
    /* 蘇蘇 */
    ".sipx-susu .s-ear{position:absolute;top:-8px;width:16px;height:16px;background:#fffdf8;clip-path:polygon(50% 0,100% 100%,0 100%)}",
    ".sipx-susu .s-el{left:3px;transform:rotate(-14deg)}.sipx-susu .s-er{right:3px;transform:rotate(14deg)}",
    ".sipx-susu .s-head{position:absolute;inset:0;background:#fffdf8;border:2px solid #c8c0b5;border-radius:50% 50% 46% 46%}",
    ".sipx-susu .s-patch{position:absolute;top:1px;right:7px;width:13px;height:9px;background:#4d4945;border-radius:50%;transform:rotate(-20deg)}",
    ".sipx-susu .s-eye{position:absolute;top:19px;width:5px;height:6px;background:#302d29;border-radius:50%}",
    ".sipx-susu .s-l{left:11px}.sipx-susu .s-r{right:11px}",
    ".sipx-susu .s-nose{position:absolute;left:50%;top:27px;margin-left:-3px;width:6px;height:4px;background:#d99b9b;border-radius:50%}",

    /* 可撳嘅盒 */
    ".sipx-trigger{cursor:pointer}",
    ".sipx-trigger:focus-visible{outline:2px solid #92775d;outline-offset:3px}",

    /* 彈窗共用 */
    ".sipx-overlay{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-start;justify-content:center;padding:18px 14px;overflow-y:auto;background:rgba(120,107,94,.45)}",
    ".sipx-overlay[hidden]{display:none}",
    ".sipx-box{width:100%;max-width:340px;margin:auto;padding:22px 20px 20px;background:#fffaf2;border:1px solid #dfd2bd;border-radius:14px;text-align:center;color:#786b5e;box-shadow:0 10px 24px rgba(75,55,38,.2);animation:sipx-in .5s cubic-bezier(.3,1.3,.5,1)}",
    "@keyframes sipx-in{from{opacity:0;transform:translateY(22px) scale(.94)}to{opacity:1;transform:none}}",
    ".sipx-title{margin:0 0 12px;font-size:13px;letter-spacing:1px;color:#a19487}",
    ".sipx-title span{display:block}",
    ".sipx-name{margin:12px 0 4px;font-size:19px;font-weight:600}",
    ".sipx-mean{margin:0 0 6px;font-size:13px;font-weight:600;color:#92775d}",
    ".sipx-en,.sipx-zh{margin:6px 0;font-size:14px;line-height:1.7}",
    ".sipx-zh{color:#9b8c7d}",
    ".sipx-note{margin:12px 0 0;font-size:11px;color:#a19487;line-height:1.6}",
    ".sipx-note span{display:block}",
    ".sipx-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-top:16px}",
    ".sipx-btn{padding:8px 18px;background:#fffdf8;color:#786b5e;border:1px solid #c9b79f;border-radius:22px;font:inherit;font-size:13px;cursor:pointer;box-shadow:0 3px 0 #d6c6b1}",
    ".sipx-btn:hover{background:#f3eadc}",
    ".sipx-btn:focus-visible{outline:2px solid #92775d;outline-offset:2px}",
    ".sipx-btn span{margin-left:4px;color:#a19487}",

    /* 白茶杯 */
    ".sipx-cup{position:relative;width:210px;height:210px;margin:0 auto}",
    ".sipx-saucer{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,#faf7f1 55%,#ece6da);border:1px solid #e0d9cc;box-shadow:0 8px 12px rgba(75,55,38,.12)}",
    ".sipx-handle{position:absolute;right:6px;top:80px;width:34px;height:46px;border:8px solid #fff;border-left:0;border-radius:0 24px 24px 0;box-shadow:2px 3px 4px rgba(75,55,38,.12)}",
    ".sipx-rim{position:absolute;left:21px;top:21px;width:168px;height:168px;border-radius:50%;background:#fff;border:3px solid #ece6da;box-shadow:0 4px 8px rgba(75,55,38,.12)}",
    ".sipx-tea{position:absolute;left:14px;top:14px;width:134px;height:134px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#dccaa3,#c2a67e);box-shadow:inset 0 4px 10px rgba(110,85,55,.3)}",
    ".sipx-tea svg{position:absolute;inset:0;width:100%;height:100%}",
    ".sipx-dust{fill:#4e4639}",
    ".sipx-tea.is-in svg{animation:sipx-fade .7s ease both}",
    "@keyframes sipx-fade{from{opacity:0;transform:scale(.88) rotate(-6deg)}to{opacity:1;transform:none}}",

    /* 玻璃罐 */
    ".sipx-jar-wrap{width:190px;margin:0 auto;cursor:pointer}",
    ".sipx-jar-wrap svg{display:block;width:100%;height:auto;filter:drop-shadow(0 8px 6px rgba(75,55,38,.15))}",
    ".sipx-lid{transform-box:fill-box;transform-origin:center bottom;transition:transform .35s ease}",
    ".sipx-jar-wrap.is-open .sipx-lid{transform:translateY(-12px) rotate(-7deg)}",
    ".sipx-hint{margin:6px 0 0;font-size:12px;color:#a19487}",
    ".sipx-hint span{display:block}",
    ".sipx-result{display:flex;justify-content:center;align-items:center;gap:20px;margin:16px 0 4px}",
    ".sipx-result[hidden]{display:none}",
    ".sipx-cookie{width:92px;transform:rotate(-8deg)}",
    ".sipx-cookie svg{display:block;width:100%;height:auto}",
    ".sipx-paper{position:relative;display:flex;flex-direction:column;align-items:center;min-height:128px;padding:12px 9px;background:#fffdf8;border:1px solid #dccfb8;border-radius:2px;box-shadow:0 3px 6px rgba(75,55,38,.12);font-family:'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP','Noto Serif TC',serif;font-size:19px;line-height:1.22;color:#4e4639}",
    ".sipx-seal{position:absolute;left:-8px;bottom:-8px;width:22px;height:22px;display:grid;place-items:center;background:#c99a96;color:#fffdf8;font-size:12px;letter-spacing:0;border-radius:4px;transform:rotate(-8deg)}",
    ".sipx-jp{display:flex;flex-direction:column;align-items:center}",
    ".sipx-result.is-in .sipx-cookie,.sipx-result.is-in .sipx-paper{animation:sipx-pop .55s cubic-bezier(.3,1.4,.5,1) both}",
    ".sipx-result.is-in .sipx-paper{animation-delay:.12s}",
    "@keyframes sipx-pop{from{opacity:0;transform:translateY(16px) scale(.8)}to{opacity:1;transform:none}}",

    "@media (prefers-reduced-motion:reduce){.sipx-cube,.sipx-box,.sipx-tea.is-in svg,.sipx-result.is-in .sipx-cookie,.sipx-result.is-in .sipx-paper{animation:none}.sipx-lid{transition:none}}"
  ].join("\n");

  /* ---------- 小工具 ---------- */

  function el(html) {
    var d = document.createElement("div");
    d.innerHTML = html.trim();
    return d.firstChild;
  }
  function pickNew(list, lastIndex) {
    var i;
    do { i = Math.floor(Math.random() * list.length); } while (list.length > 1 && i === lastIndex);
    return i;
  }

  /* 用字眼搵返兩個盒（唔使知你嘅 class 名） */
  function findBox(label, others) {
    var all = document.body.querySelectorAll("*");
    var seed = null;
    for (var i = 0; i < all.length; i++) {
      var node = all[i];
      if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.tagName)) continue;
      if (node.closest(".sipx-overlay, .sipx-ice")) continue;
      if ((node.textContent || "").indexOf(label) === -1) continue;
      var childHas = false;
      for (var c = 0; c < node.children.length; c++) {
        if ((node.children[c].textContent || "").indexOf(label) !== -1) { childHas = true; break; }
      }
      if (!childHas) { seed = node; break; }
    }
    if (!seed) return null;
    var box = seed;
    while (box.parentElement && box.parentElement !== document.body) {
      var pt = box.parentElement.textContent || "";
      var blocked = others.some(function (o) { return pt.indexOf(o) !== -1; });
      if (blocked) break;
      box = box.parentElement;
    }
    return box;
  }

  function bind(box, fn) {
    box.classList.add("sipx-trigger");
    box.setAttribute("role", "button");
    box.setAttribute("tabindex", "0");
    box.addEventListener("click", fn);
    box.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); }
    });
  }

  /* ---------- 彈窗開關 ---------- */

  var openOverlay = null;
  var lastFocus = null;

  function show(overlay) {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    openOverlay = overlay;
    var close = overlay.querySelector("[data-close]");
    if (close) close.focus();
  }
  function hide() {
    if (!openOverlay) return;
    openOverlay.hidden = true;
    openOverlay = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function makeOverlay(label, inner) {
    var o = el('<div class="sipx-overlay" hidden role="dialog" aria-modal="true" aria-label="' + label + '"><div class="sipx-box">' + inner + '</div></div>');
    o.addEventListener("click", function (e) { if (e.target === o) hide(); });
    o.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", hide); });
    document.body.appendChild(o);
    return o;
  }

  /* ---------- 冰塊 ---------- */

  function buildIce() {
    return el(
      '<div class="sipx-ice" aria-hidden="true"><div class="sipx-ice-tray">' +
        '<div class="sipx-cube"><div class="sipx-head sipx-pen">' +
          '<span class="pen-head"></span><span class="pen-face"></span>' +
          '<span class="pen-eye pen-l"></span><span class="pen-eye pen-r"></span>' +
          '<span class="pen-beak"></span><span class="pen-cheek pen-cl"></span><span class="pen-cheek pen-cr"></span>' +
        '</div></div>' +
        '<div class="sipx-cube sipx-cube-b"><div class="sipx-head sipx-susu">' +
          '<span class="s-ear s-el"></span><span class="s-ear s-er"></span>' +
          '<span class="s-head"></span><span class="s-patch"></span>' +
          '<span class="s-eye s-l"></span><span class="s-eye s-r"></span><span class="s-nose"></span>' +
        '</div></div>' +
      '</div></div>'
    );
  }

  function placeIce(strip, a, b) {
    var spot = document.getElementById("ice-spot");
    if (spot) { spot.appendChild(strip); return; }
    if (!a && !b) { (document.querySelector("main") || document.body).appendChild(strip); return; }
    var later = a && b
      ? ((a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? b : a)
      : (a || b);
    var anchor = later;
    var parent = later.parentElement;
    if (a && b && a.parentElement === b.parentElement && parent &&
        /grid|flex/.test(getComputedStyle(parent).display)) {
      anchor = parent;
    }
    anchor.parentNode.insertBefore(strip, anchor.nextSibling);
  }

  /* ---------- Have a Cuppa ---------- */

  var teaOverlay, teaSvgHost, teaLast = -1;

  function buildTea() {
    teaOverlay = makeOverlay("Tea leaves 茶葉",
      '<p class="sipx-title">Your cup today<span>今日嘅茶杯</span></p>' +
      '<div class="sipx-cup"><div class="sipx-saucer"></div><div class="sipx-handle"></div>' +
        '<div class="sipx-rim"><div class="sipx-tea" id="sipxTea"></div></div></div>' +
      '<h3 class="sipx-name" id="sipxTeaName"></h3>' +
      '<p class="sipx-mean" id="sipxTeaMean"></p>' +
      '<p class="sipx-en" id="sipxTeaEn"></p>' +
      '<p class="sipx-zh" id="sipxTeaZh"></p>' +
      '<p class="sipx-note">Just for fun, not a prediction.<span>純粹玩下，唔係預言。</span></p>' +
      '<div class="sipx-actions">' +
        '<button type="button" class="sipx-btn" id="sipxTeaAgain">Another cup<span>再倒一杯</span></button>' +
        '<button type="button" class="sipx-btn" data-close>Close<span>收好</span></button>' +
      '</div>');
    teaSvgHost = teaOverlay.querySelector("#sipxTea");
    teaOverlay.querySelector("#sipxTeaAgain").addEventListener("click", drawTea);
  }

  /* 幼粉：沿住圖案線條灑好多細點，邊緣自然散開 */
  function powder(shapeHtml) {
    var NS = "http://www.w3.org/2000/svg";
    var probe = document.createElementNS(NS, "svg");
    probe.setAttribute("viewBox", "0 0 100 100");
    probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
    probe.innerHTML = shapeHtml;
    document.body.appendChild(probe);

    var out = "";
    probe.querySelectorAll("*").forEach(function (g) {
      if (!g.getTotalLength) return;
      var len = g.getTotalLength();
      var n = Math.round(len * 5);
      for (var i = 0; i < n; i++) {
        var pt = g.getPointAtLength(Math.random() * len);
        var ang = Math.random() * Math.PI * 2;
        var d = Math.random() * Math.random() * 3.4;
        var x = pt.x + Math.cos(ang) * d;
        var y = pt.y + Math.sin(ang) * d;
        var r = 0.35 + Math.random() * 0.75;
        out += '<circle class="sipx-dust" cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) +
               '" r="' + r.toFixed(2) + '" fill-opacity="' + (0.5 + Math.random() * 0.5).toFixed(2) + '"/>';
      }
    });
    document.body.removeChild(probe);
    return out;
  }

  /* 茶面零星嘅散粉 */
  function specks() {
    var out = "";
    for (var i = 0; i < 46; i++) {
      var ang = Math.random() * Math.PI * 2;
      var r = 30 + Math.random() * 16;
      out += '<circle class="sipx-dust" cx="' + (50 + Math.cos(ang) * r).toFixed(2) +
             '" cy="' + (50 + Math.sin(ang) * r).toFixed(2) +
             '" r="' + (0.3 + Math.random() * 0.5).toFixed(2) +
             '" fill-opacity="' + (0.35 + Math.random() * 0.4).toFixed(2) + '"/>';
    }
    return out;
  }

  function drawTea() {
    var i = pickNew(PATTERNS, teaLast);
    teaLast = i;
    var p = PATTERNS[i];
    teaSvgHost.classList.remove("is-in");
    teaSvgHost.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + specks() +
      powder(SHAPES[p.id]) + '</svg>';
    void teaSvgHost.offsetWidth;
    teaSvgHost.classList.add("is-in");
    teaOverlay.querySelector("#sipxTeaName").textContent = p.en + " " + p.zh;
    teaOverlay.querySelector("#sipxTeaMean").textContent = p.meanEn + " · " + p.meanZh;
    teaOverlay.querySelector("#sipxTeaEn").textContent = p.readEn;
    teaOverlay.querySelector("#sipxTeaZh").textContent = p.readZh;
  }

  function openTea() { drawTea(); show(teaOverlay); }

  /* ---------- Make a Treat ---------- */

  var cookieOverlay, cookieLast = -1, jarWrap, resultBox;

  function buildCookie() {
    var jar =
      '<svg viewBox="0 0 200 240" aria-hidden="true">' +
        '<g class="sipx-lid"><rect x="50" y="12" width="100" height="26" rx="8" fill="#b99b7c"/>' +
        '<rect x="88" y="3" width="24" height="11" rx="5" fill="#a08266"/></g>' +
        '<rect x="58" y="38" width="84" height="14" rx="4" fill="rgba(255,255,255,.55)" stroke="#b9c4c6" stroke-width="2"/>' +
        '<path d="M40 52H160Q176 58 176 92V205Q176 230 150 230H50Q24 230 24 205V92Q24 58 40 52Z" fill="rgba(255,255,255,.5)" stroke="#aebdc0" stroke-width="3"/>' +
        '<use href="#sipxCookie" x="34" y="170" width="58" height="41" transform="rotate(-14 63 190)"/>' +
        '<use href="#sipxCookie" x="92" y="184" width="58" height="41" transform="rotate(10 121 204)"/>' +
        '<use href="#sipxCookie" x="122" y="158" width="52" height="36" transform="rotate(22 148 176)"/>' +
        '<use href="#sipxCookie" x="52" y="200" width="54" height="38" transform="rotate(6 79 219)"/>' +
        '<use href="#sipxCookie" x="76" y="150" width="54" height="38" transform="rotate(-6 103 169)"/>' +
        '<rect x="62" y="96" width="76" height="70" rx="4" fill="#fffdf8" stroke="#d6c6b1" stroke-width="1.5"/>' +
        '<text x="100" y="136" text-anchor="middle" font-size="30" fill="#786b5e" font-family="Hiragino Mincho ProN,Yu Mincho,Noto Serif JP,serif">辻占</text>' +
        '<text x="100" y="154" text-anchor="middle" font-size="9" letter-spacing="1" fill="#a19487">tsujiura</text>' +
        '<circle cx="128" cy="108" r="4" fill="#c99a96"/>' +
        '<path d="M40 74V190" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '</svg>';

    cookieOverlay = makeOverlay("Tsujiura senbei 辻占煎餅",
      '<p class="sipx-title">Tsujiura Senbei<span>辻占煎餅</span></p>' +
      '<div class="sipx-jar-wrap" id="sipxJar" role="button" tabindex="0" aria-label="Take a senbei 攞一塊煎餅">' + jar + '</div>' +
      '<p class="sipx-hint" id="sipxHint">Tap the jar.<span>撳一下玻璃罐。</span></p>' +
      '<div class="sipx-result" id="sipxResult" hidden>' +
        '<div class="sipx-cookie"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#sipxCookie"/></svg></div>' +
        '<div class="sipx-paper"><div id="sipxJp" class="sipx-jp" aria-label=""></div><span class="sipx-seal" aria-hidden="true">占</span></div>' +
      '</div>' +
      '<p class="sipx-en" id="sipxCookieEn"></p>' +
      '<p class="sipx-zh" id="sipxCookieZh"></p>' +
      '<p class="sipx-note">Little fortune crackers from Japan.<span>日本嘅小籤語煎餅。</span></p>' +
      '<div class="sipx-actions">' +
        '<button type="button" class="sipx-btn" id="sipxTake">Take one<span>攞一塊</span></button>' +
        '<button type="button" class="sipx-btn" data-close>Close<span>收好</span></button>' +
      '</div>');

    jarWrap = cookieOverlay.querySelector("#sipxJar");
    resultBox = cookieOverlay.querySelector("#sipxResult");
    jarWrap.addEventListener("click", takeCookie);
    jarWrap.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); takeCookie(); }
    });
    cookieOverlay.querySelector("#sipxTake").addEventListener("click", takeCookie);
  }

  function setPaper(text) {
    var box = cookieOverlay.querySelector("#sipxJp");
    box.setAttribute("aria-label", text);
    box.innerHTML = "";
    Array.from(text).forEach(function (ch) {
      var c = document.createElement("span");
      c.setAttribute("aria-hidden", "true");
      c.textContent = ch;
      box.appendChild(c);
    });
  }

  function takeCookie() {
    var i = pickNew(FORTUNES, cookieLast);
    cookieLast = i;
    var f = FORTUNES[i];
    setPaper(f.jp);
    cookieOverlay.querySelector("#sipxCookieEn").textContent = f.en;
    cookieOverlay.querySelector("#sipxCookieZh").textContent = f.zh;
    cookieOverlay.querySelector("#sipxHint").hidden = true;

    jarWrap.classList.add("is-open");
    if (!REDUCE) setTimeout(function () { jarWrap.classList.remove("is-open"); }, 700);

    resultBox.hidden = false;
    resultBox.classList.remove("is-in");
    void resultBox.offsetWidth;
    resultBox.classList.add("is-in");
  }

  function openCookie() {
    resultBox.hidden = true;
    setPaper("");
    cookieOverlay.querySelector("#sipxCookieEn").textContent = "";
    cookieOverlay.querySelector("#sipxCookieZh").textContent = "";
    cookieOverlay.querySelector("#sipxHint").hidden = false;
    jarWrap.classList.remove("is-open");
    show(cookieOverlay);
  }

  /* ---------- 開始 ---------- */

  function init() {
    var boxCup = findBox("Have a Cuppa", ["Make a Treat", "Pick a Card"]);
    var boxTreat = findBox("Make a Treat", ["Have a Cuppa", "Pick a Card"]);

    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    document.body.appendChild(el(
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
        '<symbol id="sipxCookie" viewBox="0 0 100 70">' +
          '<path d="M8 40Q8 12 50 10Q92 12 92 40Q70 60 50 38Q30 60 8 40Z" fill="#e2c59e" stroke="#c1a176" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M50 38Q46 24 50 12" fill="none" stroke="#c1a176" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
          '<path d="M24 30Q34 18 46 16" fill="none" stroke="#f3e2c4" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
        '</symbol></defs></svg>'
    ));

    buildTea();
    buildCookie();

    if (boxCup) bind(boxCup, openTea); else console.warn("[sip-extras] Have a Cuppa box not found");
    if (boxTreat) bind(boxTreat, openCookie); else console.warn("[sip-extras] Make a Treat box not found");

    placeIce(buildIce(), boxCup, boxTreat);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") hide();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
