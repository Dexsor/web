
async function player(urlPlayList) {
    try {
        const contentContainer = document.querySelector('#content');
        localStorage.setItem('contentContainerCardInnerHTML', contentContainer.innerHTML);
        contentContainer.innerHTML = ``;

        removeAllEventListeners(topButtons);
                removeAllEventListeners(leftButtons);
                removeAllEventListeners(posterButtons);

        const pFC = document.createElement('div');
        pFC.classList.add('video-container');
        pFC.innerHTML = `
            <video id="myVideo" src="${urlPlayList}" preload="metadata"></video>

            <div class="progress-container">
                <input type="range" id="progressBar" value="0" step="0.1" min="0" max="100">
            </div>
            <div class="time-display">
                <span id="currentTime">00:00</span> / <span id="duration">00:00</span>
            </div>

            <div class="controls">
                <button id="playPauseButton">▶️</button>
                <button id="stopButton">⏹️</button>
                <button id="rewindButton">⏪ 10c</button> <!-- Кнопка перемотки назад -->
                <button id="forwardButton">⏩ 10c</button> <!-- Кнопка перемотки вперед -->
                <button id="startButton">⏮️ Начало</button> <!-- Кнопка перехода в начало -->
                <button id="endButton">⏭️ Конец</button> <!-- Кнопка перехода в конец -->
                <button id="volumeButton">🔊</button>
                <input type="range" id="volumeControl" min="0" max="1" step="0.1" value="0.5" class="vertical-range" style="display: none;">
                <button id="fullscreenButton">🔲</button>
                <button id="closeButton">❌</button>
            </div>
        `;

        contentContainer.appendChild(pFC);

        let volumeControlTimer; // Переменная для хранения таймера
        const video = document.getElementById('myVideo');
        const playPauseButton = document.getElementById('playPauseButton');
        const stopButton = document.getElementById('stopButton');
        const rewindButton = document.getElementById('rewindButton');
        const forwardButton = document.getElementById('forwardButton');
        const startButton = document.getElementById('startButton');
        const endButton = document.getElementById('endButton');
        const volumeButton = document.getElementById('volumeButton');
        const volumeControl = document.getElementById('volumeControl');
        const fullscreenButton = document.getElementById('fullscreenButton');
        const closeButton = document.getElementById('closeButton');
        const progressBar = document.getElementById('progressBar');
        const currentTimeDisplay = document.getElementById('currentTime');
        const durationDisplay = document.getElementById('duration');

        document.addEventListener('keydown', handleKeyDown);

        // Устанавливаем уровень громкости на 50%
        video.volume = 0.5;

        // Обработчики событий
        playPauseButton.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                playPauseButton.textContent = '⏸️'; // Изменяем текст на "Pause"
            } else {
                video.pause();
                playPauseButton.textContent = '▶️'; // Изменяем текст на "Play"
            }
        });

        stopButton.addEventListener('click', () => {
            video.pause();
            video.currentTime = 0;
            playPauseButton.textContent = '▶️'; // Сбрасываем текст на "Play"
        });

        rewindButton.addEventListener('click', () => {
            video.currentTime = Math.max(0, video.currentTime - 10); // Перемотка назад на 10 секунд
        });

        forwardButton.addEventListener('click', () => {
            video.currentTime = Math.min(video.duration, video.currentTime + 10); // Перемотка вперед на 10 секунд
        });

        startButton.addEventListener('click', () => {
            video.currentTime = 0;
                    });

        endButton.addEventListener('click', () => {
            video.currentTime = video.duration; // Переход к последней секунде видео
        });

        volumeButton.addEventListener('click', () => {
            if (volumeControl.style.display === 'none' || volumeControl.style.display === '') {
                volumeControl.style.display = 'block'; // Показываем ползунок
                resetVolumeControlTimer(); // Сбрасываем таймер
            } else {
                volumeControl.style.display = 'none'; // Скрываем ползунок
            }
        });

        volumeControl.addEventListener('input', () => {
            video.volume = volumeControl.value;
            resetVolumeControlTimer(); // Сбрасываем таймер при взаимодействии с ползунком
        });

        fullscreenButton.addEventListener('click', () => {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (video.mozRequestFullScreen) { // Firefox
                video.mozRequestFullScreen();
            } else if (video.webkitRequestFullscreen) { // Chrome, Safari и Opera
                video.webkitRequestFullscreen();
            } else if (video.msRequestFullscreen) { // IE/Edge
                video.msRequestFullscreen();
            }
        });

        closeButton.addEventListener('click', () => {
            contentContainer.innerHTML = localStorage.getItem('contentContainerCardInnerHTML');
            cardButtons = document.querySelectorAll('.card-button');
            removeAllEventListeners(posterButtons);
            removeAllEventListeners(cardButtons);
            attachButtonEventListeners();



        });

        // Обновление времени и прогресс-бара
        video.addEventListener('loadedmetadata', () => {
            durationDisplay.textContent = formatTime(video.duration);
            progressBar.max = video.duration;
        });

        video.addEventListener('timeupdate', () => {
            currentTimeDisplay.textContent = formatTime(video.currentTime);
            progressBar.value = video.currentTime;
        });

        progressBar.addEventListener('input', () => {
            video.currentTime = progressBar.value;
        });

        // Обработчик событий для клавиатуры
        function handleKeyDown(event) {
            const key = event.key.toLowerCase();
            switch (key) {
                case 'arrowup': // Увеличение громкости
                    if (video.volume < 1) {
                        video.volume = Math.min(video.volume + 0.1, 1);
                        volumeControl.value = video.volume; // Обновляем значение ползунка
                        volumeControl.style.display = 'block'; // Показываем ползунок
                        resetVolumeControlTimer(); // Сбрасываем таймер
                    }
                    break;
                case 'arrowdown': // Уменьшение громкости
                    if (video.volume > 0) {
                        video.volume = Math.max(video.volume - 0.1, 0);
                        volumeControl.value = video.volume; // Обновляем значение ползунка
                        volumeControl.style.display = 'block'; // Показываем ползунок
                        resetVolumeControlTimer(); // Сбрасываем таймер
                    }
                    break;
                case 'm': // Переключение звука англ
                case 'м': // Рус
                    video.muted = !video.muted;
                    volumeControl.value = video.muted ? 0 : video.volume; // Обновляем значение ползунка
                    break;
                case 'c': // Закрытие англ
                case 'с': // Закрытие арус
                    contentContainer.innerHTML = localStorage.getItem('contentContainerCardInnerHTML');
                    cardButtons = document.querySelectorAll('.card-button');
                    removeAllEventListeners(posterButtons);
                    removeAllEventListeners(cardButtons);
                    attachButtonEventListeners();
                    cardButtons[0].focus();
                    video.pause();
                    video.currentTime = 0;
                    playPauseButton.textContent = '▶️';
                    document.removeEventListener('keydown', handleKeyDown);
                    break;
                 case ' ': //
                    if (video.paused) {
                        video.play();
                        playPauseButton.textContent = '⏸️'; // Изменяем текст на "Pause"
                        } else {
                            video.pause();
                            playPauseButton.textContent = '▶️'; // Изменяем текст на "Play"
                        }
                    break;
                case 'arrowleft': // Перемотка назад на 10 секунд
                    video.currentTime = Math.max(0, video.currentTime - 10);
                    break;
                case 'arrowright': // Перемотка вперед на 10 секунд
                    video.currentTime = Math.min(video.duration, video.currentTime + 10);
                    break;
                case 'home': // Переход в начало
                    video.currentTime = 0;
                    break;
                case 'end': // Переход в конец
                    video.currentTime = video.duration;
                    break;
                default:
                    break;
            }
        }

        // Функция для форматирования времени
        function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }


// Функция для сброса таймера
function resetVolumeControlTimer() {
    clearTimeout(volumeControlTimer); // Очищаем предыдущий таймер
    volumeControlTimer = setTimeout(() => {
        volumeControl.style.display = 'none'; // Скрываем ползунок после 3 секунд бездействия
    }, 3000); // 3000 миллисекунд = 3 секунды
}

        console.log('включили плеер'); // Логируем текущую страницу

    } catch (error) {
        console.error(error);
    }
}

