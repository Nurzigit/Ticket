const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.18 });

revealItems.forEach((item) => observer.observe(item));

const yesButton = document.getElementById('yesButton');
const personalButton = document.getElementById('personalButton');
const answer = document.getElementById('answer');
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicText = document.getElementById('musicText');
const musicIcon = document.getElementById('musicIcon');

music.volume = 0.34;

async function tryAutoplay() {
  try {
    await music.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false, true);
  }
}

function setMusicState(isPlaying, blocked = false) {
  musicIcon.textContent = isPlaying ? '♫' : '♪';
  musicText.textContent = isPlaying ? 'Музыка играет' : 'Включить музыку';
  musicToggle.classList.toggle('waiting', blocked);
}

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      setMusicState(true);
    } catch (error) {
      setMusicState(false, true);
    }
  } else {
    music.pause();
    setMusicState(false);
  }
});

window.addEventListener('load', tryAutoplay);

// Если браузер запрещает autoplay со звуком, первый жест пользователя запускает музыку.
function startMusicOnFirstInteraction() {
  if (music.paused) {
    music.play().then(() => setMusicState(true)).catch(() => {});
  }
  document.removeEventListener('pointerdown', startMusicOnFirstInteraction);
  document.removeEventListener('keydown', startMusicOnFirstInteraction);
}

document.addEventListener('pointerdown', startMusicOnFirstInteraction, { once: true });
document.addEventListener('keydown', startMusicOnFirstInteraction, { once: true });

yesButton.addEventListener('click', () => {
  answer.textContent = 'Тогда этот вечер уже стал для меня особенным ♡';
  answer.classList.add('show');
  hearts();
});

personalButton.addEventListener('click', () => {
  answer.textContent = 'Хорошо. Тогда я буду ждать твой ответ лично :)';
  answer.classList.add('show');
});

function hearts() {
  const symbols = ['♡', '♥', '✦', '✧'];

  for (let i = 0; i < 42; i++) {
    const item = document.createElement('span');
    item.className = 'petal';
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = Math.random() * 100 + 'vw';
    item.style.fontSize = 14 + Math.random() * 18 + 'px';
    item.style.animationDuration = 3 + Math.random() * 3 + 's';
    item.style.animationDelay = Math.random() * 0.7 + 's';
    document.body.appendChild(item);

    setTimeout(() => item.remove(), 7000);
  }
}
