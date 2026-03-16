// === НАСТРОЙКИ УРОВНЕЙ ===
const levels = [
      {
        image: "images/level1.jpg", 
        artifacts: [
            // ПРИМЕР: Замени на свои данные!
            { top: 45, left: 40, width: 8, height: 50, name: "Винтовка Мосина \n\n Хронологическая ошибка! Эпоха Александра Невского (XIII век), но в руках воина винтовка Мосина (1891 г.). Огнестрельное оружие появилось на Руси спустя 600 лет после этих событий." }
        ]
    },
    {
        image: "images/level2.jpg",
        artifacts: [
            { top: 63, left: 30, width: 12, height: 11, name: "Спортивный костюм Adidas \n\n Нарушение исторической достоверности! На картине Ильи Репина «Запорожцы пишут письмо турецкому султану» (сюжет относится к 1676 году) изображен казак в современном спортивном костюме бренда Adidas. Данная компания была основана лишь в 1949 году." }
        ]
    },
    {
        image: "images/level3.jpg",
        artifacts: [
            { top: 10, left: 10, width: 22, height: 11, name: "Самолет-биплан \n\n Грубая хронологическая ошибка! Картина изображает Петра I во время его визита в Голландию в 1697 году для изучения кораблестроения. Однако в небе виден самолет-биплан, изобретенный лишь в начале XX века (первый полет братьев Райт состоялся в 1903 году). В эпоху парусного флота и деревянных верфей авиация была технически невозможна и появилась более чем через 200 лет после запечатленных событий." }
        ]
    },
    {
        image: "images/level4.jpg",
        artifacts: [
            { top: 77, left: 40, width: 10, height: 10, name: "Наручные часы \n\n Технологический парадокс!Хронологическое несоответствие! Портрет Императрицы Екатерины II относится к XVIII веку, однако на её запястье изображены современные наручные часы с металлическим браслетом. Массовое производство наручных часов началось лишь в конце XIX века, а в эпоху Екатерины Великую время определяли по карманным хронометрам, солнечным часам или боевым курантам. Такой аксессуар был технически невозможен в её эпоху." }
        ]
    },
    {
        image: "images/level5.jpg",
        artifacts: [
            { top: 32, left: 56, width: 8, height: 6, name: "Беспроводные наушники AirPods \n\n Технологический парадокс! Портрет Императора Павла I относится к концу XVIII – началу XIX века, однако монарх использует современные беспроводные наушники Apple AirPods. Данное устройство было выпущено лишь в 2016 году. В эпоху дворцовых переворотов и суворовских походов не существовало ни электричества, ни миниатюрной электроники, чтобы слушать музыку таким образом." }
        ]
    },
    {
        image: "images/level6.jpg",
        artifacts: [
            { top: 19, left: 62, width: 15, height: 18, name: "Советская гимнастёрка \n\n Серьезное нарушение исторической достоверности! Картина Виктора Васнецова «Богатыри» изображает былинных героев Древней Руси (IX–X века). Однако Алёша Попович (справа) одет в советскую офицерскую гимнастёрку образца 1943 года с характерными петлицами и поясным ремнем. Эта форма была введена в Красной Армии во время Великой Отечественной войны, то есть спустя почти 1000 лет после событий, которым посвящена картина." }
        ]
    },
    {
        image: "images/level7.jpg",
        artifacts: [
            { top: 32, left: 45, width: 8, height: 40, name: "Современный смокинг \n\n Стилистическое несоответствие! Картина изображает торжественное собрание конца XIX века при Александре III. Однако центральный персонаж одет в современный смокинг с идеально отглаженными лацканами, белой рубашкой с жестким воротником и бабочкой, что характерно для мероприятий XXI века. Крой ткани и аксессуары (например, белый платок в нагрудном кармане) не соответствуют моде Российской Империи той эпохи, где парадная форма была строго регламентирована и имела иные силуэты." }
        ]
    },
    {
        image: "images/level8.jpg",
        artifacts: [
            { top: 63, left: 48, width: 15, height: 11, name: "Автомобиль ВАЗ-2101 «Жигули» \n\n Хронологический диссонанс! Фотография изображает дореволюционную Москву (конец XIX – начало XX века) с видом на Кремль и Большой Каменный мост, где основным транспортом были лошадиные экипажи. Однако по дороге движется автомобиль ВАЗ-2101 («Жигули»), который начал серийно выпускаться только в 1970 году в СССР. Этот автомобиль стал символом советской эпохи застоя и не мог существовать в Российской Империи более чем за полвека до своего создания." }
        ]
    },
    {
        image: "images/level9.jpg",
        artifacts: [
            { top: 37, left: 62, width: 12, height: 8, name: "Смартфон \n\n Грубое вмешательство в историю! Фотография Императора Николая II относится к началу XX века (до 1917 года), однако монарх держит в руке современный смартфон с сенсорным экраном. Первые мобильные телефоны появились лишь в 1970-х годах, а устройства подобного дизайна стали массовыми только в XXI веке. В эпоху Российской Империи не существовало ни сотовых сетей, ни миниатюрной электроники для создания таких гаджетов." }
        ]
    },
    {

        image: "images/level10.jpg",
        artifacts: [
            { top: 5, left: 62, width: 5, height: 30, name: "Эйфелева башня \n\n Географическо-хронологический парадокс! Фотография сделана в Москве на территории Кремля (начало XX века), о чем свидетельствуют характерные башни крепости. Однако на заднем плане, в центре композиции, расположена Эйфелева башня — главный символ Парижа, построенная во Франции в 1889 году. Этот архитектурный объект никогда не существовал в России и не мог быть виден с московских крыш, что делает данный снимок невозможным как в историческом, так и в географическом плане." }
        ]
    },
    {
        image: "images/level11.jpg",
        artifacts: [
            { top: 68, left: 54, width: 9, height: 8, name: "Туфли на шпильке \n\n Стилистическое несоответствие! Фотография царской семьи Романовых относится к началу XX века (до 1917 года), однако на ногах великой княжны изображены современные черные туфли на высокой тонкой шпильке с ремешком. Подобный дизайн обуви стал массовым лишь во второй половине XX века, особенно после 1950-х годов. В эпоху Российской Империи женская обувь имела более низкие, устойчивые каблуки и совершенно иной силуэт, соответствующий моде того времени." }
        ]
    },
    {
        image: "images/level12.jpg",
        artifacts: [
            { top: 48, left: 45, width: 15, height: 8, name: "Гидроцикл \n\n Технологический анахронизм! Фотография изображает весеннюю Москву начала XX века с видом на Кремль и льдины на реке. Однако по воде движется современный гидроцикл — персональный водный транспорт, который был изобретен лишь в 1960-х годах. " }
        ]
    },
    {
        image: "images/level13.jpg",
        artifacts: [
            { top: 82, left: 9, width: 8, height: 5, name: "Современные кеды \n\n Хронологическое несоответствие! Фотография относится к периоду революции и Гражданской войны в России (1917–1922 гг.), тогда носили сапоги, ботинки или валенки. Однако у одного из мужчин на ногах — современные кеды Converse All Stars с белой резиновой подошвой и текстильным верхом. Подобная обувь стала массовой лишь во второй половине XX века и не могла быть частью обмундирования революционных войск." }
        ]
    },
    {
        image: "images/level14.jpg",
        artifacts: [
            { top: 66, left: 77, width: 17, height: 20, name: "Ноутбук \n\n Технологический парадокс! Фотография Владимира Ильича Ленина относится к 1920-м годам — периоду становления Советского государства, когда основными инструментами работы были бумаги, перьевые ручки и телефонные аппараты. Однако на столе изображен современный ноутбук с жидкокристаллическим экраном и клавиатурой. Первые портативные компьютеры появились лишь спустя 60–70 лет после этой фотографии, а устройства подобного дизайна стали массовыми только в XXI веке." }
        ]
    },
    {
        image: "images/level15.jpg",
        artifacts: [
            { top: 33, left: 23, width: 8, height: 6, name: "Бейсболка \n\n Стилистический анахронизм! Фотография сделана во время Ялтинской конференции в феврале 1945 года, где лидеры союзных держав решали судьбу послевоенного мира. Однако на Уинстоне Черчилле надета современная бейсболка с козырьком и логотипом — атрибут спортивной моды, который стал массовым лишь во второй половине XX века. " }
        ]
    },
    {
        image: "images/level16.jpg",
        artifacts: [
            { top: 65, left: 86, width: 6, height: 12, name: "Стаканчик Starbucks \n\n Коммерческий анахронизм! Фотография относится к эпохе Никиты Хрущёва (1950–1960-е годы), когда в СССР активно пропагандировалось выращивание кукурузы. Однако на столе стоит современный бумажный стаканчик с логотипом кофейни Starbucks, которая была основана лишь в 1971 году в США." }
        ]
    }
    // ... твои уровни ...
];

let currentLevelIndex = 0;
let foundCount = 0;

// Элементы экранов
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const startBtn = document.getElementById('start-btn');

// Элементы игры
const gameArea = document.getElementById('game-area');
const currentImage = document.getElementById('current-image');
const levelNumEl = document.getElementById('level-num');
const foundCountEl = document.getElementById('found-count');
const totalCountEl = document.getElementById('total-count');

// Элементы модального окна
const modalOverlay = document.getElementById('modal-overlay');
const modalNextBtn = document.getElementById('modal-next-btn');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');

// === ЛОГИКА СТАРТА ===
const bgMusic = document.getElementById('bg-music'); // Получаем элемент музыки

startBtn.addEventListener('click', () => {

    bgMusic.volume = 0.1; // Делаем громкость 10% (чтобы было тихо и фоновое)
    bgMusic.play().catch(error => {
        console.log("Автовоспроизведение заблокировано браузером, но пользователь кликнул, так что должно сработать.");
    });
    // Скрываем стартовый экран
    startScreen.classList.add('hidden');
    startScreen.classList.remove('active');
    
    // Показываем игровой экран
    gameScreen.classList.remove('hidden');
    
    // Запускаем первый уровень
    loadLevel(currentLevelIndex);
});



function loadLevel(index) {
    // Проверка на конец игры
    if (index >= levels.length) {
        showVictoryScreen();
        return;
    }

    const levelData = levels[index];
    
    foundCount = 0;
    foundCountEl.textContent = 0;
    levelNumEl.textContent = index + 1;
    totalCountEl.textContent = levelData.artifacts.length;
    
    document.querySelectorAll('.hotspot').forEach(el => el.remove());

    currentImage.src = levelData.image;
    
    currentImage.onload = function() {
        if (this.naturalWidth > this.naturalHeight) {
            this.style.maxWidth = "900px";
        } else {
            this.style.maxWidth = "400px";
        }
        this.style.height = "auto";
        this.style.width = "100%";
    };

    levelData.artifacts.forEach(item => {
        const zone = document.createElement('div');
        zone.classList.add('hotspot');
        zone.style.top = item.top + '%';
        zone.style.left = item.left + '%';
        zone.style.width = item.width + '%';
        zone.style.height = item.height + '%';
        
        zone.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!zone.classList.contains('found')) {
                zone.classList.add('found');
                foundCount++;
                foundCountEl.textContent = foundCount;
                
                alert(`🔍 НАЙДЕНО: ${item.name}`);
                
                if (foundCount === levelData.artifacts.length) {
                    const isLastLevel = (index + 1) >= levels.length;

                    if (isLastLevel) {
                        showVictoryScreen();
                    } else {
                        modalTitle.textContent = "🎉 Уровень пройден!";
                        modalText.textContent = `Отлично! Переходим к уровню ${index + 2}.`;
                        modalNextBtn.textContent = "Следующий уровень ➡️";
                        modalNextBtn.onclick = () => {
                            hideModal();
                            currentLevelIndex++;
                            loadLevel(currentLevelIndex);
                        };
                        showModal();
                    }
                }
            }
        });
        gameArea.appendChild(zone);
    });
}

function showVictoryScreen() {
    modalTitle.textContent = "🏆 ПОБЕДА!";
    modalText.textContent = "Ты нашел все анахронизмы! Ты настоящий мастер времени.";
    modalNextBtn.textContent = "Начать заново 🔄";
    
    modalNextBtn.onclick = () => {
        location.reload();
    };
    
    showModal();
}

function showModal() {
    modalOverlay.classList.remove('hidden');
    requestAnimationFrame(() => {
        modalOverlay.classList.add('active');
    });
}

function hideModal() {
    modalOverlay.classList.remove('active');
    setTimeout(() => {
        modalOverlay.classList.add('hidden');
    }, 300);
}

// Игра НЕ запускается автоматически, ждем клика по кнопке старта