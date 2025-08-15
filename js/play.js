const videoFrame = document.getElementById('video-frame');
const playPauseButton = document.querySelector('.play-button');

playPauseButton.addEventListener('click', () => {
    if (videoFrame.paused) {
        videoFrame.play();
        playPauseButton.textContent = 'Пауза';
    } else {
        videoFrame.pause();
        playPauseButton.textContent = 'Воспроизведение';
    }
});
