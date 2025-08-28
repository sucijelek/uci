// ====== Data: quiz / images / riddles ======
const quizQuestions = [
  {
    q: "Siapa yang paling lucu?",
    choices: ["Amran","am"],
    answer: 1
  },
  {
    q: "Sapa yang paling jelek?",
    choices: ["Suci","Icus"],
    answer: 1
  },
  {
    q: "Sapa yang ketika dapa marah pamalas babuju? ...",
    choices: ["Amran","Suci"],
    answer: 2
  }
];

// simple "images" using emoji or inline SVG names to guess
const imageItems = [
  { id: "🐷", answer: "suci" },
  { id: "🐶", answer: "Suci" },
  { id: "💩", answer: "Suci" }
];

// riddles (5)
const riddles = [
  { q: "Benda apa yang selalu bergerak tapi tidak pernah berjalan?", a: "jarum jam" },
  { q: "Saya putih di luar, kuning di dalam, rasanya manis. Saya apa?", a: "pisang" },
  { q: "Mereka punya gigi tapi tidak bisa mengunyah, apa itu?", a: "sisir" },
  { q: "Kaki saya banyak, tapi saya tidak berjalan, apa saya?", a: "meja" },
  { q: "Saya punya kunci tapi tidak bisa membuka pintu, apa saya?", a: "piano" }
];

// ====== DOM refs ======
const loginScreen = document.getElementById('login-screen');
const startBtn = document.getElementById('startBtn');
const nameInput = document.getElementById('nameInput');
const dateInput = document.getElementById('dateInput');

const main = document.getElementById('main');
const welcomeText = document.getElementById('welcomeText');
const beginGames = document.getElementById('beginGames');
const gamesSection = document.getElementById('games');

// quiz
const quizSection = document.getElementById('quizSection');
const quizArea = document.getElementById('quizArea');
const quizNext = document.getElementById('quizNext');

// image
const imageSection = document.getElementById('imageSection');
const imageCanvas = document.getElementById('imageCanvas');
const imageGuess = document.getElementById('imageGuess');
const imageCheck = document.getElementById('imageCheck');
const imageNext = document.getElementById('imageNext');
const imageFeedback = document.getElementById('imageFeedback');

// riddles
const riddleSection = document.getElementById('riddleSection');
const riddleArea = document.getElementById('riddleArea');
const riddleNext = document.getElementById('riddleNext');

// final
const finalSection = document.getElementById('finalSection');
const showHeartsBtn = document.getElementById('showHearts');

// hearts container
const heartsContainer = document.getElementById('hearts');

// state
let userName = '';
let quizIndex = 0;
let quizSelected = null;
let imageIndex = 0;
let riddleIndex = 0;

// ====== start/login ======
startBtn.addEventListener('click', () => {
  const name = (nameInput.value || '').trim();
  const date = dateInput.value;
  if (!name || !date) {
    alert('Isi nama dan tanggal jadian dulu ya.');
    return;
  }
  userName = name;
  // hide login, show main
  loginScreen.classList.add('hidden');
  main.classList.remove('hidden');

  // show the specific welcome message requested
  welcomeText.textContent = 'Welcome Suci Jelek';
});

// begin sequence
beginGames.addEventListener('click', () => {
  document.getElementById('welcome').classList.add('hidden');
  gamesSection.classList.remove('hidden');
  // start quiz
  showQuizQuestion();
});

// ====== QUIZ ======
function showQuizQuestion() {
  quizArea.innerHTML = '';
  quizSelected = null;
  const item = quizQuestions[quizIndex];
  const qEl = document.createElement('div');
  qEl.innerHTML = `<p style="font-weight:700;color:var(--blue)">${quizIndex+1}. ${item.q}</p>`;
  quizArea.appendChild(qEl);

  item.choices.forEach((c,i) => {
    const ch = document.createElement('div');
    ch.className = 'choice';
    ch.textContent = c;
    ch.addEventListener('click', () => {
      document.querySelectorAll('.choice').forEach(x=>x.classList.remove('selected'));
      ch.classList.add('selected');
      quizSelected = i;
    });
    quizArea.appendChild(ch);
  });

  quizNext.textContent = (quizIndex === quizQuestions.length-1) ? 'Selesai' : 'Next';
}
quizNext.addEventListener('click', () => {
  if (quizSelected === null) { alert('Pilih jawaban dulu.'); return; }
  // could track score if needed
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    showQuizQuestion();
  } else {
    // done quiz -> show image game
    quizSection.classList.add('hidden');
    imageSection.classList.remove('hidden');
    showImageItem();
  }
});

// ====== IMAGE GUESS ======
function showImageItem() {
  imageGuess.value = '';
  imageFeedback.textContent = '';
  imageNext.classList.add('hidden');
  const it = imageItems[imageIndex];
  // show emoji or simple svg
  imageCanvas.textContent = it.id;
}
imageCheck.addEventListener('click', () => {
  const guess = (imageGuess.value || '').trim().toLowerCase();
  if (!guess) { alert('Tebak dulu ya.'); return; }
  const correct = imageItems[imageIndex].answer.toLowerCase();
  if (guess === correct) {
    imageFeedback.textContent = 'Benar! 🎉';
    imageNext.classList.remove('hidden');
    imageCheck.classList.add('hidden');
  } else {
    imageFeedback.textContent = 'Belum tepat, coba lagi.';
  }
});
imageNext.addEventListener('click', () => {
  imageIndex++;
  imageCheck.classList.remove('hidden');
  if (imageIndex < imageItems.length) {
    showImageItem();
  } else {
    // done images -> riddles
    imageSection.classList.add('hidden');
    riddleSection.classList.remove('hidden');
    showRiddle();
  }
});

// ====== RIDDLES ======
function showRiddle() {
  riddleArea.innerHTML = '';
  const r = riddles[riddleIndex];
  const box = document.createElement('div');
  box.className = 'riddle-box';
  box.innerHTML = `<div style="font-weight:700;color:var(--blue)">${riddleIndex+1}. ${r.q}</div>
                   <input id="rAnswer" class="riddle-answer" placeholder="Tulis jawabanmu di sini">`;
  riddleArea.appendChild(box);
  riddleNext.textContent = (riddleIndex === riddles.length-1) ? 'Selesai' : 'Next';
}

riddleNext.addEventListener('click', () => {
  const input = document.getElementById('rAnswer');
  if (!input) return;
  const val = (input.value || '').trim().toLowerCase();
  if (!val) { alert('Isi jawaban dulu.'); return; }
  // optionally check correct or not, but we just move on
  riddleIndex++;
  if (riddleIndex < riddles.length) {
    showRiddle();
  } else {
    // finished all games
    riddleSection.classList.add('hidden');
    finalSection.classList.remove('hidden');
  }
});

// ====== FINAL: hearts ======
showHeartsBtn.addEventListener('click', () => {
  finalSection.classList.add('hidden');
  triggerHearts();
});

function triggerHearts() {
  heartsContainer.classList.remove('hidden');
  // create many floating hearts
  const total = 30;
  for (let i=0;i<total;i++){
    const el = document.createElement('div');
    el.className = 'heart';
    el.textContent = '❤️';
    // random horizontal position
    el.style.left = (10 + Math.random()*80) + '%';
    el.style.top = (80 + Math.random()*10) + '%';
    el.style.fontSize = (18 + Math.random()*28) + 'px';
    el.style.animationDelay = (Math.random()*0.8) + 's';
    heartsContainer.appendChild(el);
    // remove after animation
    setTimeout(()=>el.remove(), 3800);
  }
  // after a while hide hearts container
  setTimeout(()=>heartsContainer.classList.add('hidden'), 4200);
}
function showFinalEffect() {
  // munculkan love
  for (let i = 0; i < 30; i++) {
    let heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }

  // munculkan pesan
  document.getElementById("finalMessage").classList.remove("hidden");
}
