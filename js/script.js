const wrapper = document.querySelector(".wrapper");
const musicImg = wrapper.querySelector(".img-area img");
const musicName = wrapper.querySelector(".song-details .name");
const musicArtist = wrapper.querySelector(".song-details .artist");
const mainAudio = wrapper.querySelector("#main-audio");
const playPauseBtn = wrapper.querySelector(".play-pause");
const prevBtn = wrapper.querySelector("#prev");
const nextBtn = wrapper.querySelector("#next");
const progressArea = wrapper.querySelector(".progress-area");
const progressBar = wrapper.querySelector(".progress-bar");
const musicList = wrapper.querySelector(".music-list");
const showMoreBtn = wrapper.querySelector("#more-music");
const hideMusicBtn = musicList.querySelector("#close");

let musicIndex = 1;

window.addEventListener("load", () => {
    loadMusic(musicIndex);
    playingNow();
});

function loadMusic(indexNumb){

    const music = allMusic[indexNumb - 1];

    musicName.textContent = music.name;
    musicArtist.textContent = music.artist;

    musicImg.src = `img/${music.img}.jpg`;
    mainAudio.src = `songs/${music.src}.mp3`;

    
}

function playMusic() {
    wrapper.classList.add("paused");
    playPauseBtn.querySelector("i").innerHTML = "pause";
    mainAudio.play();
}

function pauseMusic() {
    wrapper.classList.remove("paused");
    playPauseBtn.querySelector("i").innerHTML = "play_arrow";
    mainAudio.pause();
}

function nextMusic() {
    musicIndex++;
    musicIndex > allMusic.length ? musicIndex = 1 : musicIndex = musicIndex;
    loadMusic(musicIndex);
    playMusic();
}

function prevMusic() {
    musicIndex--;
    musicIndex < 1 ? musicIndex = allMusic.length : musicIndex = musicIndex;
    loadMusic(musicIndex);
    playMusic();
}

playPauseBtn.addEventListener("click", () => {
    const isMusicPaused = wrapper.classList.contains("paused");
    isMusicPaused ? pauseMusic() : playMusic();
});

nextBtn.addEventListener("click", () => {
    nextMusic();
});

prevBtn.addEventListener("click", () => {
    prevMusic();
});

let musicCurrentTime = wrapper.querySelector(".current");
let musicDuration = wrapper.querySelector(".duration");

mainAudio.addEventListener("loadedmetadata", () => {

    let audioDuration = mainAudio.duration;

    let totalMin = Math.floor(audioDuration / 60);
    let totalSec = Math.floor(audioDuration % 60);

    if(totalSec < 10){
        totalSec = `0${totalSec}`;
    }

    musicDuration.innerHTML = `${totalMin}:${totalSec}`;
});

mainAudio.addEventListener("timeupdate", (e) => {

    const currentTime = e.target.currentTime;
    const duration = e.target.duration;

    if(duration){
        let progressWidth = (currentTime / duration) * 100;
        progressBar.style.width = `${progressWidth}%`;
    }

    let currentMin = Math.floor(currentTime / 60);
    let currentSec = Math.floor(currentTime % 60);

    if(currentSec < 10){
        currentSec = `0${currentSec}`;
    }

    musicCurrentTime.innerHTML = `${currentMin}:${currentSec}`;
});

progressArea.addEventListener("click", (e) => {
    let progressWidthval = progressArea.clientWidth;
    let clickedOffSetX = e.offsetX;
    let songDuration = mainAudio.duration;

    mainAudio.currentTime = (clickedOffSetX / progressWidthval) * songDuration;
    playMusic();
});

const repeatBtn = wrapper.querySelector("#repeat-plist");
repeatBtn.addEventListener("click", () => {
    let getText = repeatBtn.innerHTML;
    switch(getText) {
        case "repeat": 
            repeatBtn.innerHTML = "repeat_one";
            repeatBtn.setAttribute("title", "Song looped");
            break;
        case "repeat_one":
            repeatBtn.innerHTML = "shuffle";
            repeatBtn.setAttribute("title", "Playback shuffled");
            break;
        case "shuffle":
            repeatBtn.innerHTML = "repeat";
            repeatBtn.setAttribute("title", "Playlist looped");
            break;
        
    }
});

showMoreBtn.addEventListener("click", () => {
    musicList.classList.toggle("show");
});

hideMusicBtn.addEventListener("click", () => {
    showMoreBtn.click();
});

// Criando a lista de músicas dinamicamente

const ulTag = wrapper.querySelector("ul");

for (let i = 0; i < allMusic.length; i++) {
    let liTag = `<li li-index="${i + 1}">
                    <div class="row">
                       <span>${allMusic[i].name}</span>
                       <p>${allMusic[i].artist}</p>
                    </div>
                    <audio class"${allMusic[i].src}"" src="songs/${allMusic[i].src}.mp3"></audio>
                    <span id="${allMusic[i].src}" class="audio-duration">4:12</span>
                  </li>`;
                  
    ulTag.insertAdjacentHTML("beforeend", liTag);

    let li = ulTag.querySelectorAll("li")[i];
    let liAudioTag = li.querySelector("audio");
    let liAudioDuration = li.querySelector(".audio-duration");

    liAudioTag.addEventListener("loadedmetadata", () => {

        let audioDuration = liAudioTag.duration;

        let totalMin = Math.floor(audioDuration / 60);
        let totalSec = Math.floor(audioDuration % 60);

        if(totalSec < 10){
            totalSec = `0${totalSec}`;
        }

        liAudioDuration.innerText = `${totalMin}:${totalSec}`;

        // Armazenando a duração total da música no atributo "t-duration" do elemento de duração
        liAudioDuration.setAttribute("t-duration", `${totalMin}:${totalSec}`);

    });

}

const allLiTags = ulTag.querySelectorAll("li");
function playingNow() {
    for (let j = 0; j < allLiTags.length; j++) {

        let audioTag = allLiTags[j].querySelector(".audio-duration");
        // Removendo a classe "playing" de todas as músicas
        if(allLiTags[j].classList.contains("playing")) {
            allLiTags[j].classList.remove("playing");
            // Restaurando a duração total da música a partir do atributo "t-duration"
            let totalDuration = audioTag.getAttribute("t-duration");
            audioTag.innerText = totalDuration;
        }
        if (allLiTags[j].getAttribute("li-index") == musicIndex) {
            allLiTags[j].classList.add("playing");
            audioTag.innerText = "Playing";
        }
    
        allLiTags[j].setAttribute("onclick", "clicked(this)");
    }
}

// Função para reproduzir a música ao clicar na lista
function clicked(element) {
    let getLiIndex = element.getAttribute("li-index");
    musicIndex = getLiIndex;
    loadMusic(musicIndex);
    playMusic();
    playingNow();
}

