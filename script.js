const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const equalizerBars = document.querySelectorAll(".equalizer span");

const songs = [
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    src: "songs/song1.mp3",
    cover: "images/song1.jpg"
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    src: "songs/song2.mp3",
    cover: "images/song2.jpg"
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    src: "songs/song3.mp3",
    cover: "images/song3.jpg"
  }
];

let songIndex = 0;
const audio = new Audio(songs[songIndex].src);

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;
}

function playSong() {
  audio.play();
  playBtn.textContent = "⏸️";
  cover.style.animationPlayState = "running";
  equalizerBars.forEach(bar => bar.style.animationPlayState = "running");
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶️";
  cover.style.animationPlayState = "paused";
  equalizerBars.forEach(bar => bar.style.animationPlayState = "paused");
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

audio.addEventListener("timeupdate", updateProgress);

function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  if (duration) {
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
  }
}

progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

audio.addEventListener("ended", nextSong);

// Load first song
loadSong(songs[songIndex]);
