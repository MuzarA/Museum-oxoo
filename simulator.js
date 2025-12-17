// simulator.js
// Данные — здесь легко редактировать: темы и шаги
const data = {
  "Семья": [
    {
      title: "Семья — Шаг 1",
      text: "Родство, забота и быт — вы начинаете с утреннего ритуала в семье.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-Bez_7YBBD3xfrHVL1H-luasVgKInFGC0zw&s"
    },
    {
      title: "Семья — Шаг 2",
      text: "В задачах — помощь старшим и распределение обязанностей.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRntMfhcdTx0RlFhsnZBdv2x4V8tWAXQA11Kg&s"
    },
    {
      title: "Семья — Шаг 3",
      text: "Завершение дня: традиции и хранение памяти.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmlCk9Hgzj9zrt6GmGRb2b5ytMoZc13415dw&s"
    }
  ],
  "Труд": [
    {
      title: "Труд — Шаг 1",
      text: "Работа и ремесло — первый контакт с мастерской.",
      img: "https://24.kg/files/media/215/215164.jpg"
    },
    {
      title: "Труд — Шаг 2",
      text: "Передача навыков: учитесь у мастера.",
      img: "https://cabar.asia/wp-content/uploads/2022/05/children-work_davran-igamberdiev-azattyk.jpg"
    },
    {
      title: "Труд — Шаг 3",
      text: "Результат и гордость: маленькая выставка работ.",
      img: "https://images.unsplash.https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpsFEwn_zvkaQc920EGJeWuJZ1mRT6oQrKVeeXx1W8lwjuq4JJtzggCJsLprN4nPP2-Oc&usqp=CAU/photo-1532619187600-8b8e3b7f2b1b?q=80&w=1200&auto=format&fit=crop"
    }
  ],
  "Профессии": [
    {
      title: "Профессии — Шаг 1",
      text: "Выбор пути: знакомство с профессиями.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOc0H-o1y7Pvb-zitjoirfantZhjjJCB-vkA&s://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Профессии — Шаг 2",
      text: "Сотрудничество: работа в команде и сети.",
      img: "https://images.unsplash.com/photo-https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVQLozwkDJ-Mync0t6t0iS7zRzlZnpLSKFpw&s-5ec41e3239c6?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Профессии — Шаг 3",
      text: "Руководство и ответственность.",
      img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0TcTtruFiPQuo1E9_gr6rrsP_BaJ7F1jz2w&s&fit=crop"
    }
  ]
};

// элементы
const themesListEl = document.getElementById('themesList');
const startBtn = document.getElementById('startBtn');
const simImage = document.getElementById('simImage');
const simHeading = document.getElementById('simHeading');
const simText = document.getElementById('simText');
const stepCounter = document.getElementById('stepCounter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const moreBtn = document.getElementById('moreBtn');

let currentTheme = localStorage.getItem('ox00_theme') || Object.keys(data)[0];
let currentIndex = parseInt(localStorage.getItem('ox00_index') || 0, 10);

// создаём список тем
function renderThemes() {
  themesListEl.innerHTML = '';
  Object.keys(data).forEach((theme) => {
    const li = document.createElement('li');
    li.className = 'theme-item' + (theme === currentTheme ? ' active' : '');
    li.setAttribute('role','option');
    li.setAttribute('tabindex','0');
    li.innerHTML = `
      <div class="ico">🏷️</div>
      <div class="meta">
        <div class="t">${theme}</div>
        <div class="s">${getThemeSubtitle(theme)}</div>
      </div>
    `;
    li.addEventListener('click', () => selectTheme(theme));
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectTheme(theme); }});
    themesListEl.appendChild(li);
  });
}

// короткое описание темы (можно изменить)
function getThemeSubtitle(theme) {
  if (theme === 'Семья') return 'Как мы заботимся о близких';
  if (theme === 'Труд') return 'Работа и наследие';
  if (theme === 'Профессии') return 'Выбор пути и служение';
  return '';
}

// выбрать тему
function selectTheme(theme) {
  currentTheme = theme;
  currentIndex = 0;
  persist();
  renderThemes();
  renderCard();
}

// отрисовать карточку по текущему состоянию
function renderCard() {
  const list = data[currentTheme];
  const item = list[currentIndex];

  // плавное скрытие/появление
  simImage.style.opacity = 0;
  simHeading.style.opacity = 0;
  simText.style.opacity = 0;

  setTimeout(() => {
    simImage.src = item.img;
    simImage.alt = item.title;
    simHeading.textContent = item.title;
    simText.textContent = item.text;
    stepCounter.textContent = `Проход: ${currentIndex + 1} / ${list.length}`;

    // обновляем кнопки
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === list.length - 1;

    // восстановление видимости
    simImage.style.opacity = 1;
    simHeading.style.opacity = 1;
    simText.style.opacity = 1;

    // highlight active theme in list
    const items = themesListEl.querySelectorAll('.theme-item');
    items.forEach(it => it.classList.toggle('active', it.querySelector('.t').textContent === currentTheme));
  }, 160);
}

// кнопки навигации
prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    persist();
    renderCard();
  }
});
nextBtn.addEventListener('click', () => {
  const list = data[currentTheme];
  if (currentIndex < list.length - 1) {
    currentIndex++;
    persist();
    renderCard();
  }
});

// старт кнопка — открывает первый шаг выбранной темы
startBtn.addEventListener('click', () => {
  currentIndex = 0;
  persist();
  renderCard();
});

// подробное — просто демонстрация (можно заменить action)
moreBtn.addEventListener('click', () => {
  alert(`Подробнее: ${data[currentTheme][currentIndex].title}\n\n${data[currentTheme][currentIndex].text}`);
});

// хранение в localStorage
function persist() {
  localStorage.setItem('ox00_theme', currentTheme);
  localStorage.setItem('ox00_index', currentIndex);
}

// инициализация
renderThemes();
renderCard();
