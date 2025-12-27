// ---------- SLIDESHOW COM TEMPO ALEATÓRIO ----------

alert("Você me ama.")
alert("tem cuzin hoje?.")
alert("Me ama de verdadi ?")


// -------- SLIDESHOW SEQUENCIAL RÁPIDO --------
const slides = document.querySelectorAll("#slideshow img");
let currentIndex = 0;

// tempo fixo (ms) — menos de 1 segundo
const TEMPO_TROCA = 300; // 0.3s (bem rápido)

// garante mostrar a primeira
function mostrarSlide(index) {
  slides.forEach(img => img.classList.remove("active"));
  slides[index].classList.add("active");
}

function proximoSlideSequencial() {
  currentIndex++;

  if (currentIndex >= slides.length) {
    currentIndex = 0; // volta pra foto 1
  }

  mostrarSlide(currentIndex);

  setTimeout(proximoSlideSequencial, TEMPO_TROCA);
}

// inicia após pequeno delay
setTimeout(proximoSlideSequencial, 500);

// -------- AUDIO --------
const music = document.getElementById("music");
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");

playBtn.addEventListener("click", async () => {
  try {
    await music.play();
  } catch (e) {
    alert("Erro ao tocar o áudio.");
    console.error(e);
  }
});

pauseBtn.addEventListener("click", () => {
  music.pause();
});
