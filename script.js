const card = document.getElementById("card");
const timelineSection = document.getElementById("timelineSection");
const slider = document.getElementById("monthSlider");
const typingText = document.getElementById("typingText");
const testButton = document.getElementById("testButton");
const returnMessage = document.getElementById("returnMessage");
const videoSection = document.getElementById("videoSection");
const funVideo = document.getElementById("funVideo");
const finalMessage = document.getElementById("finalMessage");

// ---------------- Card Flip ----------------
card.addEventListener("click", () => {
  card.classList.toggle("flipped");
  if (card.classList.contains("flipped")) {
    launchHeavyConfetti();
    setTimeout(() => {
      timelineSection.classList.add("visible");
    }, 2000);
  }
});

// ---------------- Timeline Slider ----------------
slider.addEventListener("input", () => {
  if (slider.value == 6) {
    launchHeavyConfetti();
    showTyping();
  }
});

// ---------------- First Typing Effect ----------------
function showTyping() {
  const message = `You top both sections every time—
marks, ranks, records, all conquered like a pro.
But I still bet you can’t score a perfect 10/10
in my Valentine test 😌

Because this one isn’t about books or answers—
it’s about smiles under pressure,
showing up despite rules,
climbing floors like it’s a mission,
and winning hearts without even trying.

Dare accepted? 😉

— Yours Madam Ji...`;

  typingText.innerHTML = "";
  let i = 0;
  const interval = setInterval(() => {
    typingText.innerHTML += message.charAt(i);
    i++;
    if (i >= message.length) {
      clearInterval(interval);
      testButton.style.display = "block";
    }
  }, 50);
}

// ---------------- Confetti ----------------
function launchHeavyConfetti() {
  for (let i = 0; i < 150; i++) createConfetti();
}
function createConfetti() {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = Math.random() * window.innerWidth + "px";
  confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
  confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 5000);
}

// Valentine button opens form + confetti
document.getElementById("valentineBtn").addEventListener("click", () => {
  launchHeavyConfetti();
  window.open("https://forms.gle/4tAnYSA5XcvdBLrj9", "_blank");
});

// ---------------- Return Typing + Video ----------------
window.addEventListener("focus", () => {
  showReturnMessage();
});

function showReturnMessage() {
  const message = `Feeling tired 😅
Go watch this video and have fun, Bhondu 😊

— Yours Sundari...`;

  returnMessage.innerHTML = "";
  let i = 0;
  const interval = setInterval(() => {
    returnMessage.innerHTML += message.charAt(i);
    i++;
    if (i >= message.length) {
      clearInterval(interval);
      videoSection.style.display = "flex";
      videoSection.classList.add("visible");
    }
  }, 50);
}

// ---------------- Final Typing After Video ----------------
funVideo.addEventListener("ended", () => {
  setTimeout(() => {
    showFinalMessage();
  }, 2000); // 2s delay
});

function showFinalMessage() {
  const message = `That’s all for now 💛
Thanks for scrolling, smiling, and being part of this little Valentine moment.
Sometimes it’s not about big words—
just small feelings, soft music, and memories that stay.

Happy Valentine’s Day 😊
— Yours Madam Ji.`;

  finalMessage.innerHTML = "";
  let i = 0;
  const interval = setInterval(() => {
    finalMessage.innerHTML += message.charAt(i);
    i++;
    if (i >= message.length) clearInterval(interval);
  }, 50);
  // Show disclaimer pop notification after page loads
window.addEventListener("load", () => {
  const pop = document.getElementById("popNotification");
  setTimeout(() => {
    pop.classList.add("show");
    // Hide after 8 seconds
    setTimeout(() => {
      pop.classList.remove("show");
    }, 8000);
  }, 2000); // delay before showing
});
}