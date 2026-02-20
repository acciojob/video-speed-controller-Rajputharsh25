// Select elements
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressFilled = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const volume = player.querySelector('.volume');
const playbackSpeed = player.querySelector('.playbackSpeed');
const skipButtons = player.querySelectorAll('[data-skip]');


// Toggle Play / Pause
function togglePlay() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}


// Update Play/Pause button icon
function updateButton() {
    toggle.textContent = video.paused ? '►' : '❚ ❚';
}


// Update progress bar
function updateProgress() {
    const percent = (video.currentTime / video.duration) * 100;
    progressFilled.style.flexBasis = percent + '%';
}


// Skip forward or backward
function skip() {
    video.currentTime += parseFloat(this.dataset.skip);
}


// Set volume
function handleVolume() {
    video.volume = this.value;
}


// Set playback speed
function handlePlaybackSpeed() {
    video.playbackRate = this.value;
}


// Click on progress bar to seek video
function scrub(e) {
    const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
    video.currentTime = scrubTime;
}


// Event listeners

// Play/Pause click
toggle.addEventListener('click', togglePlay);

// Update button icon
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);

// Update progress bar while playing
video.addEventListener('timeupdate', updateProgress);

// Skip buttons («10s and 25s»)
skipButtons.forEach(button => button.addEventListener('click', skip));

// Volume control
volume.addEventListener('input', handleVolume);

// Playback speed control
playbackSpeed.addEventListener('input', handlePlaybackSpeed);

// Click progress bar
progress.addEventListener('click', scrub);