const texto = [
  "Hoje o dia ta até mais bonito...",
  "É aniversário do meu dev favorito...",
  "Nada de tristeza hoje...",
  "Tenho uma supresa para você...",
  "Você gosta de rosa?😏"
];

let i = 0;
let j = 0;

function escrever() {
  const el = document.getElementById("typing");

  if (i < texto.length) {
    if (j < texto[i].length) {
      el.innerHTML += texto[i][j];
      j++;
      setTimeout(escrever, 40);
    } else {
      el.innerHTML += "<br>";
      i++;
      j = 0;
      setTimeout(escrever, 400);
    }
  } else {
    document.getElementById("btn").classList.remove("hidden");
  }
}

escrever();

/* INICIAR PRESENTE */
function iniciar() {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("content").classList.remove("hidden");

  flash();
  startConfetti();
  playMusic();
}

/* FLASH */
function flash() {
  const f = document.querySelector(".flash");
  f.style.opacity = 1;

  setTimeout(() => {
    f.style.transition = "1s";
    f.style.opacity = 0;
  }, 100);
}

/* 🎉 CONFETES ROSA */
function startConfetti() {
  const canvas = document.createElement("canvas");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const conf = [];

  for (let i = 0; i < 180; i++) {
    conf.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      s: Math.random() * 3 + 1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff4fa3"; // ROSA

    conf.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();

      c.y += c.s;
      if (c.y > canvas.height) c.y = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/* música */
function playMusic() {
  const m = document.getElementById("music");
  if (m) {
    m.volume = 0.5;
    m.play().catch(() => {});
  }
}

/* vídeo */
function reiniciarVideo() {
  const v = document.getElementById("video");
  v.currentTime = 0;
  v.play();
}