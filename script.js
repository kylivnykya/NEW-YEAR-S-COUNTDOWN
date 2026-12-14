// ===== 1. Об'єкт налаштувань =====
const nalashtuvannya = {
    kilkistLampochok: 24,      // скільки лампочок у гірлянді
    kilkistSnizhynok: 50,      // скільки сніжинок падає
    tryvalistPryvitannya: 6000 // через скільки мілісекунд сховати привітання
};

// Кольорові теми: кожна тема - це об'єкт з назвою і кольорами
const temy = [
    { nazva: "Золото",   akcent: "#d4af37", svitlyj: "#f5d77a", lampochky: ["#f5d77a", "#ffb347", "#fff3c4"] },
    { nazva: "Срібло",   akcent: "#aeb8c8", svitlyj: "#e6ecf5", lampochky: ["#ffffff", "#bfe3ff", "#d9d9ff"] },
    { nazva: "Рубін",    akcent: "#d1495b", svitlyj: "#ff9aa8", lampochky: ["#ff4d6d", "#ffd166", "#ffffff"] },
    { nazva: "Смарагд",  akcent: "#2a9d8f", svitlyj: "#8ef0c8", lampochky: ["#52b788", "#ffd166", "#e63946"] }
];

// ===== 2. Змінні стану =====
let nomerTemy = 0;            // номер поточної теми
let girlyandaUvimknena = true;
let snigUvimknenyj = true;

// Елементи сторінки, з якими будемо працювати
const girlyanda = document.getElementById("girlyanda");
const snig = document.getElementById("snig");
const pryvitannya = document.getElementById("pryvitannya");


// ===== 3. Таймер зворотного відліку =====
const potochnyjRik = new Date().getFullYear();
const novyjRik = new Date(potochnyjRik + 1, 0, 1, 0, 0, 0);   // 1 січня наступного року, 00:00

// Показуємо рік і дату на сторінці
document.getElementById("rikNapys").innerHTML = potochnyjRik + 1;
document.getElementById("pryvitannyaRik").innerHTML = potochnyjRik + 1;
document.getElementById("data").innerHTML = "1 січня " + (potochnyjRik + 1) + " року, 00:00";

// Додає нуль попереду: 5 -> "05"
function dvaZnaky(chyslo) {
    if (chyslo < 10) {
        return "0" + chyslo;
    }
    return String(chyslo);
}

// Рахує, скільки часу залишилось, і виводить на сторінку
function onovytyTajmer() {
    const zaraz = new Date();
    const riznycya = novyjRik - zaraz;   // різниця в мілісекундах

    if (riznycya <= 0) {
        // Новий рік настав!
        clearInterval(tajmer);
        document.getElementById("zagolovok").innerHTML = "Новий рік настав!";
        svyatkuvaty();
        return;
    }

    const dni = Math.floor(riznycya / (1000 * 60 * 60 * 24));
    const hodyny = Math.floor(riznycya / (1000 * 60 * 60)) % 24;
    const hvylyny = Math.floor(riznycya / (1000 * 60)) % 60;
    const sekundy = Math.floor(riznycya / 1000) % 60;

    document.getElementById("dni").innerHTML = dvaZnaky(dni);
    document.getElementById("hodyny").innerHTML = dvaZnaky(hodyny);
    document.getElementById("hvylyny").innerHTML = dvaZnaky(hvylyny);
    document.getElementById("sekundy").innerHTML = dvaZnaky(sekundy);
}

onovytyTajmer();                                // одразу показуємо час
const tajmer = setInterval(onovytyTajmer, 1000); // і оновлюємо щосекунди


// ===== 4. Гірлянда =====
function stvorytyGirlyandu() {
    for (let i = 0; i < nalashtuvannya.kilkistLampochok; i++) {
        const lampochka = document.createElement("div");
        lampochka.className = "lampochka";
        // Кожна лампочка починає мерехтіти з невеликою затримкою - виходять "біжучі вогні"
        lampochka.style.animationDelay = (i % 3) * 0.5 + "s";
        // Лампочки висять на різній висоті, ніби провід провисає
        lampochka.style.marginTop = 10 + Math.abs(Math.sin(i * 0.8)) * 18 + "px";
        girlyanda.appendChild(lampochka);
    }
    pofarbuvatyLampochky();
}

// Фарбує лампочки в кольори поточної теми
function pofarbuvatyLampochky() {
    const kolory = temy[nomerTemy].lampochky;
    const lampochky = girlyanda.children;
    for (let i = 0; i < lampochky.length; i++) {
        lampochky[i].style.setProperty("--kolir", kolory[i % kolory.length]);
    }
}


// ===== 5. Сніг =====
function stvorytySnig() {
    for (let i = 0; i < nalashtuvannya.kilkistSnizhynok; i++) {
        const snizhynka = document.createElement("div");
        snizhynka.className = "snizhynka";
        snizhynka.innerHTML = "❄";
        // Випадкові положення, розмір і швидкість - щоб сніг виглядав природно
        snizhynka.style.left = Math.random() * 100 + "%";
        snizhynka.style.fontSize = Math.random() * 12 + 8 + "px";
        snizhynka.style.opacity = Math.random() * 0.6 + 0.3;
        snizhynka.style.animationDuration = Math.random() * 8 + 7 + "s";
        snizhynka.style.animationDelay = Math.random() * -15 + "s";  // від'ємна затримка: сніг одразу по всьому екрану
        snig.appendChild(snizhynka);
    }
}


// ===== 6. Функції кнопок =====

// Увімкнути / вимкнути гірлянду
function peremknutyGirlyandu() {
    girlyandaUvimknena = !girlyandaUvimknena;
    girlyanda.classList.toggle("vymknena");
    if (girlyandaUvimknena) {
        this.innerHTML = "Вимкнути гірлянду";
    } else {
        this.innerHTML = "Увімкнути гірлянду";
    }
}

// Увімкнути / вимкнути сніг
function peremknutySnig() {
    snigUvimknenyj = !snigUvimknenyj;
    if (snigUvimknenyj) {
        snig.style.display = "block";
        this.innerHTML = "Вимкнути сніг";
    } else {
        snig.style.display = "none";
        this.innerHTML = "Увімкнути сніг";
    }
}

// Змінити кольорову тему
function zminytyTemu() {
    nomerTemy = (nomerTemy + 1) % temy.length;   // після останньої теми повертаємось до першої
    const tema = temy[nomerTemy];

    // Змінюємо CSS-змінні - і всі елементи сторінки міняють колір
    document.documentElement.style.setProperty("--akcent", tema.akcent);
    document.documentElement.style.setProperty("--akcent-svitlyj", tema.svitlyj);

    pofarbuvatyLampochky();
    this.innerHTML = "Тема: " + tema.nazva;
}

// Показати анімоване привітання
function svyatkuvaty() {
    pryvitannya.style.display = "flex";
    // Через кілька секунд привітання саме зникне
    setTimeout(zakrytyPryvitannya, nalashtuvannya.tryvalistPryvitannya);
}

function zakrytyPryvitannya() {
    pryvitannya.style.display = "none";
}


// ===== 7. Обробники подій =====
document.getElementById("knopkaGirlyanda").addEventListener("click", peremknutyGirlyandu);
document.getElementById("knopkaSnig").addEventListener("click", peremknutySnig);
document.getElementById("knopkaTema").addEventListener("click", zminytyTemu);
document.getElementById("knopkaSvyato").addEventListener("click", svyatkuvaty);
document.getElementById("knopkaZakryty").addEventListener("click", zakrytyPryvitannya);


// ===== 8. Запуск =====
stvorytyGirlyandu();
stvorytySnig();
