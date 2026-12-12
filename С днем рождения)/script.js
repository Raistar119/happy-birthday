// ===== ПРОВЕРКА ПАРОЛЯ =====
// ЗДЕСЬ МЕНЯЕШЬ ПАРОЛЬ (напиши, что захочешь, латиницей или русскими буквами)
const SECRET_PASSWORD = 'пампусик'; 

function checkPassword() {
  const input = document.getElementById('passwordInput').value.trim().toLowerCase();
  const errorMsg = document.getElementById('errorMsg');
  
  if (input === SECRET_PASSWORD) {
    // Если пароль верный, скрываем замок и показываем сайт
    document.getElementById('lockScreen').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
  } else {
    // Если неверный — показываем ошибку
    errorMsg.style.display = 'block';
    document.getElementById('passwordInput').value = '';
  }
}

// Позволяет нажать Enter для входа
document.getElementById('passwordInput').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') checkPassword();
});
// ===== ПАДАЮЩИЕ СЕРДЕЧКИ =====
const heartsBox = document.getElementById('hearts');
const heartSymbols = ['❤️', '💖', '💕', '💗', '🌸'];
function spawnHeart() {
  const h = document.createElement('div');
  h.className = 'heart-fall';
  h.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.animationDuration = (5 + Math.random() * 5) + 's';
  h.style.fontSize = (14 + Math.random() * 16) + 'px';
  heartsBox.appendChild(h);
  setTimeout(() => h.remove(), 10000);
}
setInterval(spawnHeart, 600);

// ===== ТАЙМЕР =====
const START = new Date('2026-05-30T00:00:00');
function updateTimer() {
  const now = new Date();
  const diff = now - START;
  if (diff < 0) return;
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateTimer();
setInterval(updateTimer, 1000);

// ===== ГАЛЕРЕЯ-АДВЕНТ =====
// Подписи к фото меняй здесь (по порядку)
const moments = [
  { img: 'photo1.jpg', text: 'Здесь мы впервые, точнее ты заигрывала со мной ✨' },
  { img: 'photo2.jpg', text: 'Тот самый день, где мы были счастливы, но я уж точно 💕' },
  { img: 'photo3.jpg', text: 'Тот самый день, когда мы купались' },
  { img: 'photo4.jpg', text: 'Наш милый и сладкий день 😊' },
  { img: 'photo5.jpg', text: 'тут мы разговариваем пока ты в даге, я очень скучал(' },
  { img: 'photo6.jpg', text: 'Попик и какулька вместе спустя месяца разлуки🐾' },
  { img: 'photo7.jpg', text: 'Просто счастливы' },
  { img: 'photo8.jpg', text: 'Ещё один тёплый момент, где я сплю, а ты как всегда милая' },
  { img: 'photo9.jpg', text: 'тут мы на вайбе фотаемся' },
  { img: 'photo10.jpg', text: 'И это только начало...' },
];

const grid = document.getElementById('grid');
moments.forEach((m, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<span class="num">${i + 1}</span><span>🎁</span>`;
  card.addEventListener('click', () => openModal(m.img, m.text));
  grid.appendChild(card);
});

// ===== МОДАЛКА =====
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalText = document.getElementById('modalText');
const closeBtn = document.getElementById('closeModal');

function openModal(src, text) {
  modalImg.src = src;
  modalText.textContent = text;
  modal.classList.add('show');
}
closeBtn.addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('show');
});

// ===== МУЗЫКА =====
const musicBtn = document.getElementById('musicBtn');
const audio = document.getElementById('audio');
musicBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    musicBtn.textContent = '⏸ Пауза';
  } else {
    audio.pause();
    musicBtn.textContent = '▶ Включить песню';
  }
});
// ===== АВТОМАТИЧЕСКАЯ ДАТА СЕГОДНЯ =====
function updateTodayDate() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  
  // Формат: ДД.ММ.ГГГГ (как у тебя в других датах)
  document.getElementById('todayDate').textContent = `${day}.${month}.${year}`;
}

updateTodayDate(); 
// Если сайт будет открыт в фоне дольше суток, дата обновится при перезагрузке страницы. 
// (Можно добавить setInterval, но для сайта-подарка это не обязательно).