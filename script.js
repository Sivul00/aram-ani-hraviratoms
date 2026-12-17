const BOT_TOKEN = "9160737076:AAGvD4nv0NreHnuG93rMWk3UiG2L4LRgVlY";
const CHAT_ID = "5113659627";

// 1. Հետհաշվարկ (Countdown) — Ամեն վայրկյան թարմացնում է ժամանակը

const weddingDate = new Date("August 20, 2027 14:30:00").getTime();

setInterval(function () {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days > 0 ? days : 0;
  document.getElementById("hours").innerText = hours > 0 ? hours : 0;
  document.getElementById("minutes").innerText = minutes > 0 ? minutes : 0;
  document.getElementById("seconds").innerText = seconds > 0 ? seconds : 0;
}, 1000);

// 2. «Բացել հրավիրատոմսը» կոճակի սահուն իջեցում ներքև
document.getElementById("openBtn").addEventListener("click", function () {
  document.getElementById("mainContent").scrollIntoView({ behavior: "smooth" });
});

// 3. RSVP ձևի ուղարկման արձագանք
document.getElementById("rsvpForm").addEventListener("submit", function (e) {
  e.preventDefault();
    const inputs = this.querySelectorAll("input, select, textarea");
  let details = "";
  inputs.forEach(el => {
    if (el.type === "radio" || el.type === "checkbox") {
      if (el.checked) details += `\n✅ ${el.value || el.name}`;
    } else if (el.value.trim() !== "") {
      details += `\n📌 ${el.placeholder || el.name || "Տվյալ"}՝ ${el.value}`;
    }
  });

      fetch("https://api." + "telegram.org/bot" + BOT_TOKEN + "/sendMessage", {


    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: `💌 Նոր պատասխան հրավիրատոմսից.${details}`
    })
  });

  alert("Շնորհակալություն։ Ձեր պատասխանը հաջողությամբ ուղարկվեց։");
  this.reset();
});


const openBtn = document.getElementById("openBtn");
const envelope = document.querySelector(".envelope");
const envelopeOverlay = document.getElementById("envelopeOverlay");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");




 openBtn.addEventListener("click", function () {
  // 1. Դանդաղ բացվում է ծրարի վերևի գլխիկը
  if (envelope) envelope.classList.add("open");

  // 2. Միանում է երաժշտությունը
  if (bgMusic) {
    bgMusic.play().catch(function () {});
  }

  // 3. 1 վայրկյան անց ծրարը սահուն սլայդով բարձրանում է վերև՝ բացելով հրավիրատոմսը
  setTimeout(function () {
    if (envelopeOverlay) {
      envelopeOverlay.classList.add("slide-up");
    }
  }, 1000);



  // 2. Միանում է երաժշտությունը
  bgMusic.play();

  // 3. Կես վայրկյան անց ծրարն անհետանում է և բացվում է հրավիրատոմսը
  setTimeout(function () {
    envelopeOverlay.classList.add("hidden");
  }, 1500);
});

// Երաժշտության միացում / անջատում
musicToggle.addEventListener("click", function () {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.innerText = "🎵";
  } else {
    bgMusic.pause();
    musicToggle.innerText = "🔇";
  }
});
