console.log("Portfolio cargado");

/* =========================
   ESTADO ELECTRICO
========================= */
let electricMode = false;
let lightningEnabled = true; // rayo activable/desactivable

/* =========================
   CURSOR EFFECT (CHISPAS SOLO EN MODO RAYO)
========================= */
document.addEventListener("mousemove", (e) => {
  if (!electricMode) return;
  if (Math.random() > 0.7) {
    createSpark(e.clientX, e.clientY);
  }
});

/* =========================
   TYPING EFFECT
========================= */
const words = ["Developer", "QA Tester", "Frontend", "Software Student"];
let wordIndex = 0;
let letterIndex = 0;
const typing = document.getElementById("typing");

function typeEffect() {
  if (letterIndex < words[wordIndex].length) {
    typing.textContent += words[wordIndex][letterIndex];
    letterIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(deleteEffect, 1500);
  }
}

const btnProjects = document.getElementById("btn-projects");
const projectsSection = document.getElementById("proyectos"); // Asegúrate que tu sección proyectos tenga id="projects"

btnProjects.addEventListener("click", () => {
  projectsSection.scrollIntoView({ behavior: "smooth" });
});

function deleteEffect() {
  if (letterIndex > 0) {
    typing.textContent = words[wordIndex].substring(0, letterIndex - 1);
    letterIndex--;
    setTimeout(deleteEffect, 50);
  } else {
    wordIndex++;
    if (wordIndex >= words.length) wordIndex = 0;
    setTimeout(typeEffect, 300);
  }
}

typeEffect();

/* =========================
   REVEAL SCROLL
========================= */
function revealSections() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const revealTop = element.getBoundingClientRect().top;
    const revealPoint = 100;
    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealSections);
revealSections();

/* =========================
   NAVBAR SCROLL
========================= */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* =========================
   LIGHTNING SVG
========================= */
const lightning = document.querySelector(".lightning");
const svg = document.querySelector(".lightning-svg");

// PRELOAD AUDIO
const thunder = new Audio("audio/thunder.mp3");
thunder.volume = 0.4;

/* =========================
   CREATE LIGHTNING ALEATORIO
========================= */
function createLightning() {
  if (!lightningEnabled) return;

  const width = window.innerWidth;
  const randomX = Math.random() * width;
  createLightningAt(randomX);
}

/* =========================
   CREATE LIGHTNING EN POSICION (CLICK MODO DIOS)
========================= */
function createLightningAt(xPos) {
  if (!lightningEnabled) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  svg.innerHTML = "";

  let currentX = xPos;
  let currentY = 0;
  let path = `M ${currentX} 0`;

  while (currentY < height) {
    currentX += (Math.random() - 0.5) * 80;
    currentY += Math.random() * 60 + 20;
    path += ` L ${currentX} ${currentY}`;

    if (Math.random() > 0.7) {
      const branch = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      const branchX = currentX + (Math.random() - 0.5) * 200;
      const branchY = currentY + Math.random() * 120;

      branch.setAttribute(
        "d",
        `M ${currentX} ${currentY} L ${branchX} ${branchY}`,
      );
      branch.setAttribute("class", "lightning-path active");
      svg.appendChild(branch);
    }
  }

  const bolt = document.createElementNS("http://www.w3.org/2000/svg", "path");
  bolt.setAttribute("d", path);
  bolt.setAttribute("class", "lightning-path active");
  svg.appendChild(bolt);

  // FLASH & EFECTO
  lightning.classList.add("flash");
  document.body.classList.add("lightning-active");
  electricMode = true;

  // AUDIO SINCRONIZADO
  thunder.currentTime = 0;
  thunder.play();

  setTimeout(() => {
    lightning.classList.remove("flash");
    svg.innerHTML = "";
  }, 500);

  setTimeout(() => {
    document.body.classList.remove("lightning-active");
    electricMode = false;
  }, 1400);
}

/* =========================
   RANDOM LIGHTNING LOOP
========================= */
function randomLightning() {
  const nextStrike = Math.random() * 6000 + 2000;
  setTimeout(() => {
    if (lightningEnabled) {
      createLightning();
      // doble rayo ocasional
      if (Math.random() > 0.7) {
        setTimeout(
          () => {
            if (lightningEnabled) createLightning();
          },
          150 + Math.random() * 300,
        );
      }
    }
    randomLightning();
  }, nextStrike);
}
randomLightning();

/* =========================
   SPARK EFFECT
========================= */
function createSpark(x, y) {
  const spark = document.createElement("div");
  spark.classList.add("spark");
  const rotate = Math.random() * 360;
  spark.style.setProperty("--rotate", `${rotate}deg`);
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 400);
}

/* =========================
   MENSAJE ACTIVACION/DESACTIVACION
========================= */
const lightningMessage = document.createElement("div");
lightningMessage.id = "lightning-message";
document.body.appendChild(lightningMessage);

function showLightningMessage(text) {
  lightningMessage.textContent = text;
  lightningMessage.classList.add("show");
  setTimeout(() => lightningMessage.classList.remove("show"), 2000);
}

// TECLA L PARA TOGGLE
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "l") {
    lightningEnabled = !lightningEnabled;
    showLightningMessage(
      lightningEnabled
        ? "Modo tormenta ACTIVADO ⚡"
        : "Rayo DESACTIVADO. Presiona L para volver a activar ⚡",
    );
  }
});

/* =========================
   CLICK MODO DIOS
========================= */
document.addEventListener("click", (e) => {
  if (!lightningEnabled) return;
  createLightningAt(e.clientX);
});

/* =========================
   SECTION MOUSE GLOW
========================= */
const sections = document.querySelectorAll("section");
sections.forEach((section) => {
  section.addEventListener("mousemove", (e) => {
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    section.style.setProperty("--x", `${x}px`);
    section.style.setProperty("--y", `${y}px`);
  });
});

/* =========================
   SMART CARD EFFECT
========================= */
const cards = document.querySelectorAll(".skill-card, .project-card, .cv-card");
cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 12;
    const rotateY = (x - centerX) / 12;
    card.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-6px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
    `;
  });
});

/* =========================
   HERO MOUSE LIGHT
========================= */

const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", (e) => {
  const rect = hero.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  hero.style.setProperty("--mouse-x", `${x}px`);

  hero.style.setProperty("--mouse-y", `${y}px`);
});

/* =========================
   LIVE SKILL GLOW
========================= */

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    card.style.setProperty("--x", `${x}px`);

    card.style.setProperty("--y", `${y}px`);
  });
});

/* =========================
   INTRO SCREEN
========================= */

const intro = document.querySelector(".intro-screen");

intro.addEventListener("click", () => {
  intro.classList.add("hide");

  createLightning(window.innerWidth / 2);
});

const mobileBtn = document.getElementById("toggle-lightning");

mobileBtn.addEventListener("click", () => {
  lightningEnabled = !lightningEnabled;

  showLightningMessage(
    lightningEnabled ? "Modo tormenta ACTIVADO ⚡" : "Rayo DESACTIVADO ⚡",
  );

  // Cambiar color del botón según estado
  if (lightningEnabled) {
    mobileBtn.style.background = "rgba(0,0,0,0.8)";
    mobileBtn.style.color = "#78b4ff";
  } else {
    mobileBtn.style.background = "#222";
    mobileBtn.style.color = "#555";
  }
});

const btnIG = document.getElementById("btn-ig");

btnIG.addEventListener("click", () => {
  window.open("https://instagram.com/martttin_48", "_blank");
});
