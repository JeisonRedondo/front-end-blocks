let mainPage = document.getElementById("main-section");

function createMusicPage() {
  console.log("cargando Music Page");
  mainPage.innerHTML = "";
  chargedMusicButton();
}

function chargedMusicButton() {
  const card = document.createElement("article");
  const label = document.createElement("label");
  const input = document.createElement("input");

  label.innerText = "Cargar archivos de musica ...";
  label.setAttribute("for", "soundFile");

  input.type = "file";
  input.id = "soundFile";
  input.accept = "audio/*";

  input.onchange = function () {
    //(console.log(input.files[0]);
    //console.log(this.value);

    let reader = new FileReader();
    reader.readAsDataURL(input.files[0]);
    reader.onloadend = (event) => {
      audioPlayer(event.target.result);
    };
  };

  card.appendChild(label);
  card.appendChild(input);
  mainPage.appendChild(card);
}

function audioPlayer(music) {
  const playerContainer = document.createElement("div");
  playerContainer.classList.add("player-container");

  const player = document.createElement("audio");
  player.src = `${music}`;
  player.controls = false; // Ocultar controles por defecto

  const playButton = document.createElement("button");
  playButton.innerText = "Play";
  playButton.classList.add("play-button");
  playButton.onclick = () => {
    if (player.paused) {
      player.play();
      playButton.innerText = "Pause";
    } else {
      player.pause();
      playButton.innerText = "Play";
    }
  };

  const progressBar = document.createElement("input");
  progressBar.type = "range";
  progressBar.classList.add("progress-bar");
  progressBar.min = 0;
  progressBar.max = 100;
  progressBar.value = 0;

  player.ontimeupdate = () => {
    const value = (player.currentTime / player.duration) * 100;
    progressBar.value = value;
  };

  progressBar.oninput = () => {
    const value = progressBar.value;
    player.currentTime = (value / 100) * player.duration;
  };

  const volumeControl = document.createElement("input");
  volumeControl.type = "range";
  volumeControl.classList.add("volume-control");
  volumeControl.min = 0;
  volumeControl.max = 1;
  volumeControl.step = 0.01;
  volumeControl.value = player.volume;

  volumeControl.oninput = () => {
    player.volume = volumeControl.value;
  };

  playerContainer.appendChild(playButton);
  playerContainer.appendChild(progressBar);
  playerContainer.appendChild(volumeControl);
  mainPage.appendChild(playerContainer);
  mainPage.appendChild(player);
}
