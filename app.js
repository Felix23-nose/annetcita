const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const loveButton = document.getElementById('loveButton');
const body = document.body;
const floatingWords = document.getElementById('floatingWords'); // 👈 añadimos esta línea

// --- hacer que cada palabra comience en una posición aleatoria ---
const words = floatingWords.querySelectorAll('span');
words.forEach(word => {
  word.style.top = Math.random() * 100 + 'vh';
  word.style.left = Math.random() * 100 + 'vw';
  word.style.animationDuration = (15 + Math.random() * 15) + 's';
  word.style.animationDelay = (Math.random() * 5) + 's';
});

// --- Abrir sobre ---
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  setTimeout(() => {
    letter.classList.remove('hidden');
    letter.classList.add('show');
    body.style.background = "radial-gradient(circle at center, #e1bee7, #b39ddb)";
    createStars(40);
  }, 1000);
});

// --- Efecto de estrellas ---
function createStars(count) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.innerHTML = '✦';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = '60vh';
    star.style.animationDuration = (1 + Math.random() * 2) + 's';
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 2000);
  }
}

// --- Botón final ---
loveButton.addEventListener('click', () => {
  createStars(60);
  alert("💙 MyIsabel, eres mi universo. Te amo con todo mi corazón 💙");
});