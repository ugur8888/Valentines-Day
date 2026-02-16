const bear = document.getElementById("bear");
const envelope = document.getElementById("envelope");
const specialBear = document.getElementById("specialBear");
const letterText = document.getElementById("letterText");
const dust = document.getElementById("dust");

const pinkMusic = document.getElementById("pinkMusic");
const letterSound = document.getElementById("letterSound");
const chainSound = document.getElementById("chainSound");

/* ---------- SES ---------- */
pinkMusic.volume = 0;
letterSound.volume = 0.6;
chainSound.volume = 0.7;

let fadeInterval = null;

function stopAllSounds() {
  clearInterval(fadeInterval);
  pinkMusic.pause();
  pinkMusic.currentTime = 0;
  letterSound.pause();
  letterSound.currentTime = 0;
}

function fadeInPink() {
  clearInterval(fadeInterval);
  pinkMusic.volume = 0;
  pinkMusic.play();
  fadeInterval = setInterval(() => {
    pinkMusic.volume = Math.min(pinkMusic.volume + 0.02, 0.4);
    if (pinkMusic.volume >= 0.4) clearInterval(fadeInterval);
  }, 40);
}

/* ---------- METİNLER ---------- */
const messages = [
  "Sevgililer günün kutlu olsun sevgilim.",
  "Umarım begenirsin.",
  "1 ayı da tamamlamış olduk .",
  "Hayatımın en önemli şeyi sensin.",
  "Bu ilk denemem aynı zamanda kutladığım ilk sefer seninle bir ömür kutlarız umarım sevgilim.",
  "Benim için her zaman mükemmelsin bebeğim.",
  "BÖÖÖÖÖÖÖÖÖÖ.",
  "🌸 Bizim şarkımızı da koydum çiçeğimm  🌸 .",
  "Devamında farklı bişey var dikkat et(:.",
  "SENİ SONSUZA KADAR SEVİCEĞİM BİTANEMMM.",
  "MMMMUUUUUUUAAAAAAAAAHHHHHHHHH.",
  "İlkim ve sonum seni ccuuuuuuuuuuuuuuuuuukkkkkk seviyorummmm.",
  "Umarım beğenmişsindir :).",
  "Sonlara yaklaşıyoruz."
];

const lockedMessages = [
  "...",
  "şuan değil.",
  "biraz daha sabır.",
  "şuan değil demiştim muahh."
];

/* ---------- STATE ---------- */
let letterIndex = 0;
let isEnvelopeOpen = false;
let lockedClickCount = 0;
let locked = false;

let bearClickCount = 0;
let escapeMode = false;
let escapeClicks = 0;
let escapeUsed = false;

const ESCAPE_TRIGGER = 10;
const MAX_ESCAPE = 10;

/* ---------- YAZI ---------- */
let typingInterval;
function typeText(text) {
  clearInterval(typingInterval);
  letterText.textContent = "";
  letterText.style.opacity = "1";
  let i = 0;
  typingInterval = setInterval(() => {
    letterText.textContent += text[i++];
    if (i >= text.length) clearInterval(typingInterval);
  }, 45);
}

/* ---------- AYI TIK ---------- */
bear.addEventListener("click", () => {

  if (escapeMode) {
    escapeClicks++;

    const pos = {
      x: Math.random() * 70 + 20,
      y: Math.random() * 70 + 20
    };

    bear.style.left = pos.x + "%";
    bear.style.top = pos.y + "%";

    if (escapeClicks >= MAX_ESCAPE) {
      escapeMode = false;
      escapeClicks = 0;
      bear.style.left = "50%";
      bear.style.top = "50%";
      bear.style.transform = "translate(-50%, -50%)";
    }

    return;
  }

  bearClickCount++;

  if (bearClickCount >= ESCAPE_TRIGGER && !escapeUsed) {
    escapeMode = true;
    escapeUsed = true;
    return;
  }

  // normal zarf açma
  bear.style.display = "none";
  envelope.style.display = "block";
  envelope.classList.remove("open");
  isEnvelopeOpen = false;

  letterText.textContent = "";
  letterText.style.opacity = "0";

  if (letterIndex >= messages.length) {
    envelope.src = "images/chained.letter.closed.png";
  } 
  else if (letterIndex === 6) {
    envelope.src = "images/spider.close.png";
  } 
  else if (letterIndex === 7) {
    envelope.src = "images/pink.letter.close.png";
  } 
  else {
    envelope.src = "images/close.letter.png";
  }
});


/* ---------- ZARF TIK ---------- */
envelope.addEventListener("click", () => {

  if (locked) return;

  if (letterIndex >= messages.length) {
    chainSound.currentTime = 0;
    chainSound.play();

    const msg =
      lockedClickCount < lockedMessages.length
        ? lockedMessages[lockedClickCount++]
        : "...";

    typeText(msg);
    return;
  }

  /* AÇ */
  if (!isEnvelopeOpen) {
    isEnvelopeOpen = true;

    if (letterIndex === 6)
      envelope.src = "images/spider.open.png";
    else if (letterIndex === 7)
      envelope.src = "images/pink.letter.open.png";
    else
      envelope.src = "images/open.letter.png";

    envelope.classList.add("open");

    if (letterIndex === 7) fadeInPink();
    else {
      letterSound.currentTime = 0;
      letterSound.play();
    }

    typeText(messages[letterIndex]);
    return;
  }

  /* KAPA */
  isEnvelopeOpen = false;
  envelope.classList.remove("open");
  stopAllSounds();

  letterText.textContent = "";
  letterText.style.opacity = "0";

  envelope.style.display = "none";
  bear.style.display = "block";

  /* ---------- SPIDER SONRASI ÖZEL AYI ---------- */
  if (letterIndex === 6) {
    locked = true;

    // başlangıç pozisyonu (geriden)
    specialBear.style.opacity = "0";
    specialBear.style.transform =
      "translate(-145%, -50%) translateX(-600px)";
    specialBear.style.display = "block";

    setTimeout(() => {

      // yavaşça ortaya gelsin
      specialBear.style.opacity = "1";
      specialBear.style.transform =
        "translate(-145%, -50%) translateX(0px)";

      setTimeout(() => {

        // yavaşça sağa kayarak gitsin
        specialBear.style.opacity = "0";
        specialBear.style.transform =
          "translate(-145%, -50%) translateX(600px)";

        setTimeout(() => {
          specialBear.style.display = "none";
          locked = false;
        }, 1200);

      }, 2500);

    }, 100);
  }

  letterIndex++;
});
