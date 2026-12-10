// База даних для всіх 9 моделей Audi
const carsData = {
    rs6: {
        title: "Audi RS 6 Avant",
        desc: "Культовий спортивний універсал із містким багажником та динамікою справжнього суперкара.",
        engine: "4.0 л V8 TFSI Twin-Turbo",
        power: "600 к.с. (800 Н·м)",
        accel: "3,6 секунди",
        extra: "Постійний повний привід quattro та повнокероване шасі"
    },
    r8: {
        title: "Audi R8 V10 Performance",
        desc: "Середньомоторний суперкар, розроблений підрозділом Audi Sport на базі гоночних болідів GT3.",
        engine: "5.2 л V10 FSI атмосферний",
        power: "620 к.с. (580 Н·м)",
        accel: "3,1 секунди",
        extra: "Максимальна швидкість 331 км/год, кузов із алюмінію та карбону"
    },
    rs7: {
        title: "Audi RS 7 Sportback",
        desc: "П’ятидверне спортивне гран-купе з агресивним дизайном, висувним заднім спойлером та розкішним салоном.",
        engine: "4.0 л V8 TFSI Twin-Turbo",
        power: "600 к.с. (800 Н·м)",
        accel: "3,6 секунди",
        extra: "Спортивна пневмопідвіска RS та керамічні гальма"
    },
    etron: {
        title: "Audi e-tron GT",
        desc: "Повністю електричне чотиридверне купе майбутнього з миттєвою віддачею потужності та безшумним ходом.",
        engine: "2 синхронні електродвигуни",
        power: "530 к.с. (у режимі Boost)",
        accel: "4,1 секунди",
        extra: "Запас ходу до 488 км, зарядка від 5% до 80% за 22 хвилини"
    },
    q8: {
        title: "Audi Q8",
        desc: "Флагманський преміум-кросовер із купеподібним дахом, безрамковими дверима та трьома дисплеями в салоні.",
        engine: "3.0 л V6 TFSI Mild-Hybrid",
        power: "340 к.с. (500 Н·м)",
        accel: "5,9 секунди",
        extra: "Адаптивна пневмопідвіска та фари HD Matrix LED"
    },
    a8: {
        title: "Audi A8 L",
        desc: "Подовжений представницький седан класу люкс, створений для максимального комфорту пасажирів та водія.",
        engine: "3.0 л V6 TFSI quattro",
        power: "340 к.с. (500 Н·м)",
        accel: "5,7 секунди",
        extra: "Активна електромеханічна підвіска та задні ліхтарі OLED"
    },
    ttrs: {
        title: "Audi TT RS",
        desc: "Компактне та легке спортивне купе з унікальним звучанням 5-циліндрового двигуна.",
        engine: "2.5 л TFSI (5 циліндрів)",
        power: "400 к.с. (480 Н·м)",
        accel: "3,7 секунди",
        extra: "Цифрова панель Audi Virtual Cockpit у базовій комплектації"
    },
    a4: {
        title: "Audi A4 Allroad quattro",
        desc: "Універсал підвищеної прохідності зі збільшеним кліренсом та захисними накладками кузова.",
        engine: "2.0 л TFSI quattro",
        power: "265 к.с. (370 Н·м)",
        accel: "5,8 секунди",
        extra: "Спеціальний режим руху Offroad для бездоріжжя"
    },
    q4: {
        title: "Audi Q4 e-tron",
        desc: "Сучасний компактний електрокросовер із просторим інтер’єром та інноваційною електронікою.",
        engine: "2 електродвигуни (quattro)",
        power: "299 к.с. (460 Н·м)",
        accel: "6,2 секунди",
        extra: "Запас ходу до 520 км та проєкційний дисплей доповненої реальності"
    }
};

// Перемикання темної та світлої теми
const themeToggleBtn = document.getElementById("themeToggle");
themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    themeToggleBtn.textContent = document.body.classList.contains("light-theme")
        ? "🌙 Темна"
        : "☀️ Світла";
});

// Фільтрація 9 карток за категорією
const filterButtons = document.querySelectorAll(".filter-btn");
const carCards = document.querySelectorAll(".car-card");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.filter;
        carCards.forEach((card) => {
            if (category === "all" || card.dataset.category === category) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// Відкриття модального вікна характеристик
const detailButtons = document.querySelectorAll(".details-btn");
const carModal = new bootstrap.Modal(document.getElementById("carModal"));

detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const car = carsData[btn.dataset.car];
        document.getElementById("modalCarTitle").textContent = car.title;
        document.getElementById("modalCarDesc").textContent = car.desc;
        document.getElementById("modalEngine").textContent = car.engine;
        document.getElementById("modalPower").textContent = car.power;
        document.getElementById("modalAccel").textContent = car.accel;
        document.getElementById("modalExtra").textContent = car.extra;
        carModal.show();
    });
});