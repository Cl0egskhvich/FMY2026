// ========================================
// СИСТЕМА ОТОБРАЖЕНИЯ СЕРДЕЦ
// ========================================

(function initializeHearts() {

    const hearts = document.querySelectorAll(".heart");
    const heartsMessage = document.getElementById("heartsMessage");

    // ОБНОВЛЕНИЕ КОЛИЧЕСТВА СЕРДЕЦ

    function updateHearts() {

        const completedCount = OPSProgress.getHearts();

        hearts.forEach((heart, index) => {

            if (index < completedCount) {
                heart.classList.add("filled");
            } else {
                heart.classList.remove("filled");
            }

        });

        // ТЕКСТ ПОД СЕРДЦАМИ

        if (completedCount === 0) {
            heartsMessage.textContent =
                "Впереди ещё столько прекрасных моментов...";
        } 
        else if (completedCount === 5) {
            heartsMessage.textContent =
                "Невероятно! Все пять сердечек собраны! 💖";
        } 
        else {
            heartsMessage.textContent =
                `Смотри! У тебя уже целых ${completedCount} сердечка!`;
        }
    }

    // ПЕРВОНАЧАЛЬНОЕ ОБНОВЛЕНИЕ

    updateHearts();

    // ОБНОВЛЕНИЕ ПРИ ИЗМЕНЕНИИ ПРОГРЕССА

    window.addEventListener("ops-progress-change", updateHearts);

    // ========================================
    // СЕКРЕТНАЯ ЗОЛОТАЯ ЗВЕЗДА
    // ========================================

    const secretStar = document.getElementById("secretStar");
    const secretModal = document.getElementById("secretModal");

    let secretStarted = false;

    const FINAL_STATE_KEY = "OPSFinalState";

    // Если финальная заставка уже была активирована,
    // сразу показываем её при открытии страницы.
    if (localStorage.getItem(FINAL_STATE_KEY) === "true") {
        document.body.classList.add("final-state");
    }

    // Проверяем, собраны ли все пять сердец
    function updateSecretStar() {

        const allHeartsCollected = OPSProgress.getHearts() === 5;

        secretStar.classList.toggle("active", allHeartsCollected);

        secretStar.setAttribute(
            "aria-disabled",
            String(!allHeartsCollected)
        );
    }

    // Запускаем проверку сразу
    updateSecretStar();

    // Обновляем состояние после изменения прогресса
    window.addEventListener("ops-progress-change", updateSecretStar);


    // ========================================
    // УВЕДОМЛЕНИЕ ПОСЛЕ ЗАГРУЗКИ
    // ========================================

    function showSecretReward() {

        const reward = document.createElement("div");

        reward.className = "secret-complete-reward";
        reward.setAttribute("role", "status");
        reward.setAttribute("aria-live", "polite");

        reward.innerHTML = `
            <span class="secret-complete-icon">✨</span>
            <span class="secret-complete-label">
                Готово! Проверь свой банковский счёт 😉
            </span>
        `;

        document.body.appendChild(reward);

        requestAnimationFrame(function () {
            reward.classList.add("show");
        });

        setTimeout(function () {
            reward.classList.remove("show");
        }, 3500);

        setTimeout(function () {
            reward.remove();
        }, 4100);
    }


    // ========================================
    // ЗАПУСК СЕКРЕТНОЙ АНИМАЦИИ
    // ========================================

    function startSecretSequence() {

        // Не запускаем повторно
        if (secretStarted) {
            return;
        }

        // Дополнительная проверка прогресса
        if (OPSProgress.getHearts() !== 5) {
            return;
        }

        secretStarted = true;

        secretModal.classList.add("active");
        secretModal.setAttribute("aria-hidden", "false");

        setTimeout(function () {

            secretModal.classList.remove("active");
            secretModal.setAttribute("aria-hidden", "true");

            setTimeout(function () {

                // Сохраняем факт завершения секретной последовательности
                localStorage.setItem(FINAL_STATE_KEY, "true");

                // Показываем финальную заставку
                document.body.classList.add("final-state");

            }, 400);

        }, 25000);
    }


    // Нажатие мышью или пальцем
    secretStar.addEventListener("click", startSecretSequence);


    // Поддержка клавиатуры
    secretStar.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            startSecretSequence();
        }

    });
// ========================================
// СВЕЧЕНИЕ ПРОЙДЕННЫХ ЗВЁЗД
// ========================================

function updateStars() {

    const starTasks = [
        { element: "star1", task: "star1" },
        { element: "star2", task: "star2" },
        { element: "star3", task: "star3" },
        { element: "star4", task: "star4" }
    ];

    starTasks.forEach(({ element, task }) => {

        const star = document.getElementById(element);

        if (!star) return;

        if (OPSProgress.isCompleted(task)) {
            star.classList.add("completed");
        } else {
            star.classList.remove("completed");
        }

    });
}

// Первоначальная проверка
updateStars();

// Обновление при получении нового сердца
window.addEventListener("ops-progress-change", updateStars);  
// ========================================
// СВЕЧЕНИЕ ПРОЙДЕННЫХ ЗВЁЗД
// ========================================

function updateStars() {

    const starTasks = [
        { element: "star1", task: "star1" },
        { element: "star2", task: "star2" },
        { element: "star3", task: "star3" },
        { element: "star4", task: "star4" }
    ];

    starTasks.forEach(({ element, task }) => {

        const star = document.getElementById(element);

        if (!star) return;

        if (OPSProgress.isCompleted(task)) {
            star.classList.add("completed");
        } else {
            star.classList.remove("completed");
        }

    });
}

// Первоначальная проверка
updateStars();

// Обновление при получении нового сердца
window.addEventListener("ops-progress-change", updateStars);  
})();

// ========================================
// СБРОС ПРОГРЕССА
// ========================================

const resetButton = document.getElementById("resetProgressButton");

resetButton.addEventListener("click", function () {
    const confirmed = confirm(
        "Ты действительно хочешь сбросить весь прогресс? Все собранные сердечки и пройденные звёзды будут сброшены."
    );

    if (confirmed) {
        localStorage.removeItem("OPSFinalState");
        OPSProgress.resetProgress();
    }
});





// ========================================
// МАТЕМАТИЧЕСКАЯ АНИМАЦИЯ ЗВЕЗДЫ И СЕРДЕЧЕК
// ========================================

(function initializeLoaderAnimation() {

    const stage = document.querySelector(".loader-stage");
    const star = document.querySelector(".loader-star");
    const emitters = document.querySelectorAll(".heart-emitter");

    if (!stage || !star || emitters.length === 0) return;

    // ОСНОВНЫЕ ПАРАМЕТРЫ

    const RADIUS = 57.5;
    const STAR_SPEED = (2 * Math.PI) / 4;
    const HEART_SPEED = -STAR_SPEED * 0.35;

    // СИНУСОИДА

    const AMPLITUDE = 4;
    const WAVE_COUNT = 2.5;

    // СЕРДЕЧКИ

    const HEART_LIFETIME = 1.2;
    const HEART_INTERVAL = 0.2;
    const CYCLE_DURATION = emitters.length * HEART_INTERVAL;

    const FLIGHT_START = 0.6;
    const FLIGHT_DISTANCE = 25;

    const startTime = performance.now();

    function animate(currentTime) {

        const elapsed = (currentTime - startTime) / 1000;

        // ДВИЖЕНИЕ ЗВЕЗДЫ

        const starAngle = STAR_SPEED * elapsed;

        const starX = RADIUS * Math.cos(starAngle);
        const starY = RADIUS * Math.sin(starAngle);

        const starRotation = 120 * elapsed;

        star.style.transform =
            `translate(-50%, -50%) translate(${starX}px, ${starY}px) rotate(${starRotation}deg)`;

        // ДВИЖЕНИЕ СЕРДЕЧЕК

        emitters.forEach((emitter, index) => {

            const heart = emitter.querySelector(".loader-heart");

            const firstLaunch = index * HEART_INTERVAL;

            if (elapsed < firstLaunch) {
                emitter.style.visibility = "hidden";
                return;
            }

            const cycles = Math.floor(
                (elapsed - firstLaunch) / CYCLE_DURATION
            );

            const launchTime =
                firstLaunch + cycles * CYCLE_DURATION;

            const age = elapsed - launchTime;

            if (age >= HEART_LIFETIME) {
                emitter.style.visibility = "hidden";
                return;
            }

            // СЕРДЦЕ НАЧИНАЕТ ПУТЬ ИЗ ПОЛОЖЕНИЯ ЗВЕЗДЫ

            const launchAngle = STAR_SPEED * launchTime;
            const angle = launchAngle + HEART_SPEED * age;

            // ВОЛНООБРАЗНАЯ ОКРУЖНОСТЬ

            const wave = AMPLITUDE *
                Math.sin(WAVE_COUNT * angle);

            // ПОСТЕПЕННЫЙ ВЫЛЕТ НАРУЖУ

            let outward = 0;

            if (age > FLIGHT_START) {

                const flightProgress =
                    (age - FLIGHT_START) /
                    (HEART_LIFETIME - FLIGHT_START);

                outward = FLIGHT_DISTANCE * flightProgress;
            }

            const radius = RADIUS + wave;

            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            emitter.style.visibility = "visible";
            emitter.style.transform =
                `translate(${x}px, ${y}px)`;

            // ВРАЩЕНИЕ

            const direction = index % 2 === 0 ? 1 : -1;
            const rotation = direction * age * 540;

            // ИСЧЕЗНОВЕНИЕ И УМЕНЬШЕНИЕ

            let opacity = 1;
            let scale = 1;

            if (age > FLIGHT_START) {

                const fadeProgress =
                    (age - FLIGHT_START) /
                    (HEART_LIFETIME - FLIGHT_START);

                // Плавное исчезновение
                opacity = 1 - fadeProgress;

                // Плавное уменьшение
                const shrinkProgress = Math.min(fadeProgress, 1);
                scale = 1 - shrinkProgress * 0.6;
            }
            // ПРИМЕНЕНИЕ АНИМАЦИИ К СЕРДЕЧКУ

            heart.style.opacity = opacity;

            heart.style.transform =
                `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;

        });

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

})();
