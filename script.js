const audioPlayer = document.getElementById("audioPlayer");
const nowPlaying = document.getElementById("nowPlaying");

function playSong(path, title){
    audioPlayer.src = path;
    audioPlayer.play();
    nowPlaying.textContent = "Now Playing: " + title;
}