const video = document.getElementById("gameboy-video");
const gameboyWrapper = document.getElementById("gameboy-wrapper");
const screenLight = document.getElementById("screen-light");
const titleWrap = document.getElementById("title-wrap");
const promptWrap = document.getElementById("prompt-wrap");
const stage = document.getElementById("stage");
const portfolioContent = document.getElementById("portfolio-content");

let canTilt = false;
let canProceed = false;
let hasTriggered = false;

// WAIT FOR THE VIDEO TO FINISH
video.addEventListener("ended", startWelcomeSequence);

// Preview to override the video ending event for testing purposes
 setTimeout(startWelcomeSequence, 800);

function startWelcomeSequence() {
  // Turn on the mouse-following angle effect
  canTilt = true;

  // Fade in the huge "Welcome to Rei's Portfolio"
  titleWrap.classList.add("visible");

  // Wait and then fade in "[Press anywhere to begin reading]"
  setTimeout(() => {
    promptWrap.classList.add("visible");
    canProceed = true;
    document.body.style.cursor = "pointer";
  }, 1400);
}

// TILT THE GAME BOY TOWARD THE MOUSE
window.addEventListener("mousemove", (event) => {
  if (!canTilt || hasTriggered) return;

  // Convert mouse position into a range from -1 to +1 from center of screen
  const xPercent = (event.clientX / window.innerWidth - 0.5) * 2;
  const yPercent = (event.clientY / window.innerHeight - 0.5) * 2;

  const maxTilt = 12; // Increase for more rotation, decrease for subtler movement
  const rotateY = xPercent * maxTilt;
  const rotateX = -yPercent * maxTilt;

  gameboyWrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

// CLICK OR PRESS ANY KEY -> SCREEN SHINES WHITE & CONSUMES THE PAGE
function triggerLightConsume() {
  if (!canProceed || hasTriggered) return;
  hasTriggered = true;

  // Center the Game Boy straight ahead and hide the text as the light blooms
  gameboyWrapper.style.transform = "rotateX(0deg) rotateY(0deg)";
  titleWrap.classList.remove("visible");
  promptWrap.classList.remove("visible");

  // Expand the white glow from the Game Boy screen
  screenLight.classList.add("consume");

  // Once the white light fills the viewport (1.6s), switch to main portfolio
  setTimeout(() => {
    stage.classList.add("hidden");
    portfolioContent.classList.remove("hidden");
    document.body.style.cursor = "default";
  }, 1600);
}

window.addEventListener("click", triggerLightConsume);
window.addEventListener("keydown", triggerLightConsume);