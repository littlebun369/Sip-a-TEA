
// SIP A TEA
// 22 Major Arcana Yo-yo Cards

const tarotCards = [
  {
    number: "0",
    name: "The Fool — 愚者",
    colour: "#C7A0A0",
    symbol: "clownHat",
    english: "Every new beginning brings a little possibility. Trust yourself and take the first step.",
    chinese: "每個新開始，都藏著一點可能。相信自己，踏出第一步。"
  },
  {
    number: "I",
    name: "The Magician — 魔術師",
    colour: "#B9A6C5",
    symbol: "wand",
    english: "You already have more within you than you realise. Use what you have and create your next step.",
    chinese: "你擁有嘅，可能比自己想像中更多。善用眼前嘅力量，創造下一步。"
  },
  {
    number: "II",
    name: "The High Priestess — 女祭司",
    colour: "#A8B6B0",
    symbol: "priestess",
    english: "Quiet your thoughts and listen within. Your inner wisdom deserves your attention.",
    chinese: "讓心靜下來，聆聽內心。你內在嘅智慧，值得你細心聆聽。"
  },
  {
    number: "III",
    name: "The Empress — 皇后",
    colour: "#D0B18F",
    symbol: "crown",
    english: "Give yourself the same kindness you offer others. Good things grow with care.",
    chinese: "試著用你對待別人嘅溫柔對待自己。用心滋養，美好自然慢慢成長。"
  },
  {
    number: "IV",
    name: "The Emperor — 皇帝",
    colour: "#8797A9",
    symbol: "ring",
    english: "Build your foundations one step at a time. Stability begins with small, steady choices.",
    chinese: "一步一步建立自己嘅根基。穩定，來自每個踏實嘅小選擇。"
  },
  {
    number: "V",
    name: "The Hierophant — 教皇",
    colour: "#C5B99D",
    symbol: "cross",
    english: "Wisdom can come from learning, sharing and listening. Stay curious and keep growing.",
    chinese: "智慧可以來自學習、分享與聆聽。保持好奇，繼續成長。"
  },
  {
    number: "VI",
    name: "The Lovers — 戀人",
    colour: "#D3A7A5",
    symbol: "connectedCircles",
    english: "Choose with honesty and love. Meaningful connections begin with being true to yourself.",
    chinese: "用真誠與愛作出選擇。真正有意義嘅連結，從忠於自己開始。"
  },
  {
    number: "VII",
    name: "The Chariot — 戰車",
    colour: "#A6B3C2",
    symbol: "chariot",
    english: "Keep your direction clear. With patience and determination, you can move forward.",
    chinese: "看清自己想去嘅方向。帶住耐心與決心，繼續向前。"
  },
  {
    number: "VIII",
    name: "Strength — 力量",
    colour: "#C6A77D",
    symbol: "pyramid",
    english: "True strength can be gentle. Trust your patience, courage and kind heart.",
    chinese: "真正嘅力量，可以好溫柔。相信自己嘅耐心、勇氣與善良。"
  },
  {
    number: "IX",
    name: "The Hermit — 隱者",
    colour: "#929B8B",
    symbol: "lantern",
    english: "Take a little time for yourself. Sometimes quiet moments reveal the clearest answers.",
    chinese: "留一點時間俾自己。有時安靜下來，先會看見內心真正嘅答案。"
  },
  {
    number: "X",
    name: "Wheel of Fortune — 命運之輪",
    colour: "#B7A1A0",
    symbol: "wheel",
    english: "Life moves in seasons. Welcome change and stay open to new possibilities.",
    chinese: "人生有不同季節。接受變化，保持開放，迎接新嘅可能。"
  },
  {
    number: "XI",
    name: "Justice — 正義",
    colour: "#B6AA91",
    symbol: "scales",
    english: "Be honest with yourself and trust the value of fair choices.",
    chinese: "坦誠面對自己，相信公平與正直嘅選擇。"
  },
  {
    number: "XII",
    name: "The Hanged Man — 倒吊人",
    colour: "#A9B9B8",
    symbol: "hanged",
    english: "A pause is not a setback. A different perspective may show you a new way.",
    chinese: "停一停，唔代表退步。換個角度，可能會看見另一條路。"
  },
  {
    number: "XIII",
    name: "Death — 死神",
    colour: "#B7AA91",
    symbol: "sprout",
    english: "Let go of what has served its purpose. Make room for something new.",
    chinese: "放下已經完成使命嘅事物，為新的可能騰出空間。"
  },
  {
    number: "XIV",
    name: "Temperance — 節制",
    colour: "#C5B2A5",
    symbol: "drops",
    english: "Find your own rhythm. Balance grows when you give yourself time.",
    chinese: "找到屬於自己嘅節奏。俾自己多一點時間，平衡自然慢慢出現。"
  },
  {
    number: "XV",
    name: "The Devil — 惡魔",
    colour: "#8F8293",
    symbol: "chain",
    english: "You are allowed to choose a different path. Recognise what holds you back and reclaim your freedom.",
    chinese: "你有權選擇另一條路。看清束縛自己嘅事，重新找回自由。"
  },
  {
    number: "XVI",
    name: "The Tower — 高塔",
    colour: "#B88F83",
    symbol: "tower",
    english: "When old structures change, new foundations can begin. Give yourself space to rebuild.",
    chinese: "當舊有嘅結構改變，新嘅根基亦可以開始建立。俾自己空間重新出發。"
  },
  {
    number: "XVII",
    name: "The Star — 星星",
    colour: "#A6A9C0",
    symbol: "star",
    english: "Even a little light can guide you forward. Keep hope close to your heart.",
    chinese: "即使微小嘅光，都可以指引前路。將希望放喺心中，繼續前行。"
  },
  {
    number: "XVIII",
    name: "The Moon — 月亮",
    colour: "#8E9A9D",
    symbol: "moon",
    english: "Not everything needs to be clear today. Be gentle with yourself as you find your way.",
    chinese: "唔係所有事情都需要今日想通。慢慢探索，溫柔地陪伴自己。"
  },
  {
    number: "XIX",
    name: "The Sun — 太陽",
    colour: "#D1B58D",
    symbol: "sun",
    english: "Let yourself enjoy the good moments. You deserve warmth, joy and light.",
    chinese: "好好享受生活中嘅美好時刻。你值得擁有溫暖、喜悅與光明。"
  },
  {
    number: "XX",
    name: "Judgement — 審判",
    colour: "#B5A5A0",
    symbol: "risingLight",
    english: "Listen to the call within. You can learn from the past and answer life with a fresh heart.",
    chinese: "聆聽內心嘅呼喚。從過去學習，帶住全新嘅心重新回應生活。"
  },
  {
    number: "XXI",
    name: "The World — 世界",
    colour: "#9DADA2",
    symbol: "world",
    english: "Honour how far you have come. Every ending carries the beginning of another journey.",
    chinese: "珍惜自己走過嘅路。每一個圓滿嘅結束，都孕育住下一段旅程。"
  }
];

// Simple raised ceramic-style card symbols
function createSymbol(type) {
  const start = `
    <svg viewBox="0 0 160 160"
      xmlns="http://www.w3.org/2000/svg"
      role="img" aria-label="Tarot symbol">
      <defs>
        <linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf8"/>
          <stop offset="48%" stop-color="#eee7dc"/>
          <stop offset="100%" stop-color="#b9aa9b"/>
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0c9"/>
          <stop offset="50%" stop-color="#c4a66e"/>
          <stop offset="100%" stop-color="#8e7650"/>
        </linearGradient>
      </defs>
      <g stroke="#8b7c6b" stroke-width="3"
        stroke-linecap="round" stroke-linejoin="round"
        fill="url(#ceramic)">
  `;

  const symbols = {
    clownHat: `
      <path d="M40 112 Q80 95 120 112 L112 124 Q80 132 48 124Z"/>
      <path d="M48 106 Q45 65 65 48 Q80 65 80 90 Q85 55 105 42 Q119 76 112 106Z"/>
      <circle cx="65" cy="45" r="7" fill="url(#gold)"/>
      <circle cx="105" cy="39" r="7" fill="url(#gold)"/>
      <circle cx="80" cy="91" r="6" fill="url(#gold)"/>
    `,
   wand: `
  <path d="M48 116 L111 48" stroke="url(#gold)" stroke-width="12"/>
  <path d="M111 48 L119 29" stroke="#fffdf8" stroke-width="7"
    stroke-linecap="round"/>
  <circle cx="122" cy="25" r="5" fill="#fffdf8"/>
    `,
    priestess: `
      <path d="M80 24 Q58 42 80 58 Q102 42 80 24Z" fill="url(#gold)"/>
      <path d="M80 55 V132 M45 82 H115" stroke="url(#gold)" stroke-width="10"/>
      <circle cx="80" cy="82" r="13" fill="#7397bd" stroke="#fffdf8" stroke-width="3"/>
      <path d="M35 132 H125" stroke="url(#gold)" stroke-width="5"/>
    `,
  crown: `
  <path d="M35 112 L43 53 L72 82 L80 35
    L91 82 L119 53 L125 112Z"
    fill="url(#gold)"/>
  <path d="M42 120 H118"
    stroke="url(#gold)" stroke-width="9"/>
  <circle cx="43" cy="48" r="7" fill="#fffdf8"/>
  <circle cx="80" cy="29" r="7" fill="#fffdf8"/>
  <circle cx="120" cy="48" r="7" fill="#fffdf8"/>
    `,
    ring: `
      <ellipse cx="80" cy="94" rx="39" ry="25" fill="none"
        stroke="url(#gold)" stroke-width="12"/>
      <path d="M80 24 L99 43 L80 63 L61 43Z"
        fill="#547ba4" stroke="#e9e4d9" stroke-width="4"/>
    `,
    cross: `
      <path d="M68 30 H92 V66 H122 V88 H92 V130 H68 V88 H38 V66 H68Z"
        fill="url(#gold)"/>
    `,
    connectedCircles: `
      <circle cx="58" cy="80" r="30"/>
      <circle cx="102" cy="80" r="30"/>
      <path d="M75 80 H85" stroke="url(#gold)" stroke-width="7"/>
    `,
    chariot: `
      <path d="M42 75 H118 L108 112 H52Z"/>
      <circle cx="57" cy="119" r="12" fill="url(#gold)"/>
      <circle cx="103" cy="119" r="12" fill="url(#gold)"/>
      <path d="M80 28 V75 M61 42 H99" stroke="url(#gold)" stroke-width="7"/>
    `,
    pyramid: `
      <path d="M80 25 L132 125 H28Z" fill="url(#gold)"/>
      <path d="M80 25 L80 125 M28 125 H132" fill="none"/>
    `,
    lantern: `
      <path d="M59 43 H101 L110 112 H50Z"/>
      <path d="M65 43 Q80 17 95 43" fill="none" stroke="url(#gold)" stroke-width="7"/>
      <path d="M80 57 Q62 81 80 100 Q98 81 80 57Z" fill="url(#gold)"/>
    `,
    wheel: `
      <circle cx="80" cy="80" r="52" fill="none" stroke="url(#gold)" stroke-width="9"/>
      <circle cx="80" cy="80" r="13" fill="url(#gold)"/>
      <path d="M80 28 V132 M28 80 H132 M43 43 L117 117 M117 43 L43 117"
        fill="none" stroke="url(#gold)" stroke-width="5"/>
    `,
    scales: `
      <path d="M80 32 V125 M48 125 H112 M43 49 H117"
        fill="none" stroke="url(#gold)" stroke-width="7"/>
      <path d="M43 49 L25 91 H61Z M117 49 L99 91 H135Z"/>
      <path d="M25 91 Q43 108 61 91 M99 91 Q117 108 135 91"
        fill="none" stroke="url(#gold)" stroke-width="4"/>
    `,
    hanged: `
  <path d="M35 35 H125" stroke="url(#gold)" stroke-width="9"/>
  <path d="M80 35 V53" stroke="url(#gold)" stroke-width="6"/>
  <g transform="rotate(180 80 92)">
    <circle cx="80" cy="69" r="12"/>
    <path d="M80 81 L80 111 M80 91 L57 106
      M80 91 L103 106 M80 111 L62 133
      M80 111 L98 133"
      fill="none" stroke="url(#gold)" stroke-width="8"/>
  </g>
    `,
    sprout: `
      <path d="M80 130 V69" stroke="#8b9b78" stroke-width="8"/>
      <path d="M80 91 Q37 91 43 51 Q78 48 80 91Z" fill="#a9b99a"/>
      <path d="M80 75 Q83 35 119 36 Q123 72 80 75Z" fill="#8fa987"/>
      <path d="M45 132 H115" stroke="url(#gold)" stroke-width="5"/>
    `,
    drops: `
      <path d="M55 30 C55 30 28 65 28 83 A27 27 0 0 0 82 83 C82 65 55 30 55 30Z"/>
      <path d="M105 66 C105 66 80 98 80 113 A25 25 0 0 0 130 113 C130 98 105 66 105 66Z"
        fill="#c4d3d0"/>
    `,
    chain: `
      <path d="M69 48 L53 32 A18 18 0 0 0 28 57 L54 83"
        fill="none" stroke="url(#gold)" stroke-width="12"/>
      <path d="M91 112 L107 128 A18 18 0 0 0 132 103 L106 77"
        fill="none" stroke="url(#gold)" stroke-width="12"/>
      <path d="M60 100 L100 60" stroke="url(#gold)" stroke-width="12"/>
    `,
    tower: `
      <path d="M48 43 H112 V130 H48Z"/>
      <path d="M40 43 L80 20 L120 43" fill="url(#gold)"/>
      <path d="M64 61 V80 M96 61 V80" stroke="url(#gold)" stroke-width="7"/>
      <path d="M80 20 V4" stroke="url(#gold)" stroke-width="5"/>
    `,
    star: `
      <path d="M80 18 L93 64 L139 80 L93 94 L80 142 L66 94 L21 80 L66 64Z"
        fill="url(#gold)"/>
    `,
    moon: `
      <path d="M105 25 A57 57 0 1 0 120 119 A47 47 0 0 1 105 25Z"
        fill="url(#gold)"/>
    `,
    sun: `
      <circle cx="80" cy="80" r="29" fill="url(#gold)"/>
      <path d="M80 17 V39 M80 121 V143 M17 80 H39 M121 80 H143
        M35 35 L51 51 M109 109 L125 125 M125 35 L109 51 M51 109 L35 125"
        stroke="url(#gold)" stroke-width="8"/>
    `,
    risingLight: `
      <path d="M80 132 V60" stroke="url(#gold)" stroke-width="8"/>
      <path d="M45 91 L80 26 L115 91" fill="none"
        stroke="url(#gold)" stroke-width="9"/>
      <path d="M55 111 L80 72 L105 111" fill="none"
        stroke="url(#gold)" stroke-width="6"/>
    `,
    world: `
      <circle cx="80" cy="80" r="52" fill="none"
        stroke="url(#gold)" stroke-width="10"/>
      <path d="M80 28 C48 52 48 108 80 132 M80 28 C112 52 112 108 80 132
        M29 80 H131 M43 52 H117 M43 108 H117"
        fill="none" stroke="url(#gold)" stroke-width="5"/>
    `
  };

  return start + (symbols[type] || symbols.star) + "</g></svg>";
}

// Card drawing
const continueBtn = document.getElementById("continueBtn");
const drawAgainBtn = document.getElementById("drawAgainBtn");
const selectionMessage = document.getElementById("selectionMessage");

const drawStage = document.getElementById("drawStage");
const magicMoment = document.getElementById("magicMoment");
const cardResult = document.getElementById("cardResult");

const tarotCard = document.getElementById("tarotCard");
const tarotNumber = document.getElementById("tarotNumber");
const tarotName = document.getElementById("tarotName");
const tarotSymbol = document.getElementById("tarotSymbol");
const tarotEnglish = document.getElementById("tarotEnglish");
const tarotChinese = document.getElementById("tarotChinese");

let previousCardIndex = -1;
let isDrawing = false;

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function drawCard() {
  if (isDrawing) return;

  isDrawing = true;

  if (continueBtn) continueBtn.disabled = true;
  if (drawAgainBtn) drawAgainBtn.disabled = true;

  if (cardResult) cardResult.hidden = true;
  if (drawStage) drawStage.hidden = false;

  if (selectionMessage) {
    selectionMessage.textContent = "A little moment is finding its way to you.";
  }

  if (magicMoment) {
    magicMoment.classList.remove("show-pearl", "show-star");
    void magicMoment.offsetWidth;
    magicMoment.classList.add("show-pearl");
  }

  // First: the pearl-like light
  await wait(1600);

  // Then: the blue star
  if (magicMoment) {
    magicMoment.classList.remove("show-pearl");
    magicMoment.classList.add("show-star");
  }

  await wait(1500);

  // Choose one of the 22 cards
  let cardIndex;

  do {
    cardIndex = Math.floor(Math.random() * tarotCards.length);
  } while (cardIndex === previousCardIndex && tarotCards.length > 1);

  previousCardIndex = cardIndex;

  const card = tarotCards[cardIndex];

  // Fill the selected card
  if (tarotCard) {
    tarotCard.style.setProperty("--card-colour", card.colour);
  }

  if (tarotNumber) tarotNumber.textContent = card.number;
  if (tarotName) tarotName.textContent = card.name;
  if (tarotSymbol) tarotSymbol.innerHTML = createSymbol(card.symbol);
  if (tarotEnglish) tarotEnglish.textContent = card.english;
  if (tarotChinese) tarotChinese.textContent = card.chinese;

  // Reveal the card
  await wait(500);

  if (drawStage) drawStage.hidden = true;
  if (cardResult) cardResult.hidden = false;

  if (selectionMessage) {
    selectionMessage.textContent = "Your little moment is here.";
  }

  if (continueBtn) continueBtn.disabled = false;
  if (drawAgainBtn) drawAgainBtn.disabled = false;

  isDrawing = false;
}

if (continueBtn) {
  continueBtn.addEventListener("click", drawCard);
}

if (drawAgainBtn) {
  drawAgainBtn.addEventListener("click", drawCard);
}

// Gentle rain sound — keep existing functionality
const rainSound = document.getElementById("rainSound");
const soundToggle = document.getElementById("soundToggle");

if (rainSound && soundToggle) {
  soundToggle.addEventListener("click", () => {
    if (rainSound.paused) {
      rainSound.volume = 0.2;

      rainSound.play().then(() => {
        soundToggle.textContent = "Sound On";
      }).catch(() => {
        soundToggle.textContent = "Sound Off";
      });
    } else {
      rainSound.pause();
      soundToggle.textContent = "Sound Off";
    }
  });
}

// Random little surprises in the tea and cake scenes

function showRandomSurprise(ids) {
  const delay = 4000 + Math.random() * 8000;

  setTimeout(() => {
    const availableItems = ids
      .map(id => document.getElementById(id))
      .filter(item => item);

    if (availableItems.length === 0) return;

    // Show one surprise at a time
    const item = availableItems[
      Math.floor(Math.random() * availableItems.length)
    ];

    item.classList.remove("pop-in");
    void item.offsetWidth;
    item.classList.add("pop-in");

    // Remove the animation after it finishes
    setTimeout(() => {
      item.classList.remove("pop-in");

      // Randomly show another little surprise later
      showRandomSurprise(ids);
    }, 2800);

  }, delay);
}

// Tea area: tea bag or lemon
showRandomSurprise(["teaBag", "lemonSlice"]);

// Cake area: chef hat or cherry
showRandomSurprise(["chefHat", "cherry"]);
