let audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");

document.getElementById("musicaBtn").onclick = () => {
  audio.play();
};
