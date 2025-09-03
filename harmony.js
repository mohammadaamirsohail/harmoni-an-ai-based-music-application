// Song list
const songs = [
    { songName: "Let me love you", filePath: "songs/1.mp3", coverPath: "cover/1.jpg" },
    { songName: "Kismat", filePath: "songs/2.mp3", coverPath: "cover/2.jpg" },
    { songName: "Tum jo kah do", filePath: "songs/3.mp3", coverPath: "cover/3.jpg" },
    { songName: "Memories", filePath: "songs/4.mp3", coverPath: "cover/4.jpg" },
    { songName: "Senorita", filePath: "songs/5.mp3", coverPath: "cover/5.jpg" },
    { songName: "Salooq", filePath: "songs/6.mp3", coverPath: "cover/6.jpg" },
    { songName: "Sach kah rha hai deewana", filePath: "songs/7.mp3", coverPath: "cover/7.jpg" }
];

// Mood to song index mapping
const moodMap = {
    happy: [0, 4],
    sad: [2, 5],
    love: [0, 2, 6],
    romantic: [2, 6],
    energetic: [4],
    nostalgic: [3],
    excited: [0, 4, 1],
    relaxed: [3, 5],
    emotional: [6, 2],
    lonely: [1, 5]
};

// Mood keywords
const moodKeywords = {
    happy: ["happy", "joyful", "cheerful", "delighted", "content"],
    sad: ["sad", "upset", "down", "depressed", "crying"],
    love: ["love", "heart", "crush", "romantic", "affection"],
    romantic: ["romantic", "candlelight", "date", "valentine"],
    energetic: ["energetic", "hype", "pumped", "party", "dance"],
    nostalgic: ["nostalgic", "memories", "past", "old days"],
    excited: ["excited", "thrilled", "ecstatic", "hyped"],
    relaxed: ["relaxed", "calm", "peaceful", "chill", "soothing"],
    emotional: ["emotional", "teary", "deep", "intense"],
    lonely: ["lonely", "alone", "isolated", "missing"]
};

let audioElement = new Audio();
let currentSong = 0;
let isRepeat = false;

// Play song
function playSong(index) {
    audioElement.src = songs[index].filePath;
    audioElement.play();
    document.getElementById("masterPlay").classList.replace("fa-play-circle", "fa-pause-circle");
    document.getElementById("gif").style.opacity = 1;
    document.getElementById("currentSong").innerText = songs[index].songName;
}

// Update song list on UI
function updateSongList() {
    const songList = document.getElementById("songList");
    songList.innerHTML = songs.map((song, index) => `
        <div class="songItem">
            <img src="${song.coverPath}" alt="${song.songName}">
            <span class="songName">${song.songName}</span>
            <span class="timestamp">5:34 <i class="fas fa-play-circle songItemPlay" id="${index}"></i></span>
        </div>
    `).join("");
}

// Control buttons
document.getElementById("masterPlay").addEventListener("click", () => {
    if (audioElement.paused) playSong(currentSong);
    else {
        audioElement.pause();
        document.getElementById("masterPlay").classList.replace("fa-pause-circle", "fa-play-circle");
    }
});

document.getElementById("next").addEventListener("click", () => {
    currentSong = (currentSong + 1) % songs.length;
    playSong(currentSong);
});

document.getElementById("previous").addEventListener("click", () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    playSong(currentSong);
});

document.getElementById("shuffle").addEventListener("click", () => {
    currentSong = Math.floor(Math.random() * songs.length);
    playSong(currentSong);
});

document.getElementById("repeat").addEventListener("click", () => {
    isRepeat = !isRepeat;
    document.getElementById("repeat").classList.toggle("active", isRepeat);
});

audioElement.addEventListener("ended", () => {
    if (isRepeat) playSong(currentSong);
    else {
        currentSong = (currentSong + 1) % songs.length;
        playSong(currentSong);
    }
});

document.getElementById("volumeBar").addEventListener("input", () => {
    audioElement.volume = document.getElementById("volumeBar").value;
});

audioElement.addEventListener("timeupdate", () => {
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    document.getElementById("myProgressBar").value = progress;
});

document.getElementById("myProgressBar").addEventListener("input", () => {
    const seekTime = (document.getElementById("myProgressBar").value / 100) * audioElement.duration;
    audioElement.currentTime = seekTime;
});

function makeAllPlays() {
    Array.from(document.getElementsByClassName("songItemPlay")).forEach((el) => {
        el.classList.replace("fa-pause-circle", "fa-play-circle");
    });
}

Array.from(document.getElementsByClassName("songItemPlay")).forEach((el) => {
    el.addEventListener("click", (e) => {
        makeAllPlays();
        currentSong = parseInt(e.target.id);
        e.target.classList.replace("fa-play-circle", "fa-pause-circle");
        playSong(currentSong);
    });
});

audioElement.addEventListener("waiting", () => {
    document.getElementById("loading").style.display = "block";
});
audioElement.addEventListener("canplay", () => {
    document.getElementById("loading").style.display = "none";
});

// Chatbot input handling with extended mood detection
document.getElementById("userInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const input = e.target.value.toLowerCase();
        document.getElementById("chat-content").innerHTML += `<div>You: ${input}</div>`;
        e.target.value = "";

        let detectedMood = null;
        for (const mood in moodKeywords) {
            if (moodKeywords[mood].some(keyword => input.includes(keyword))) {
                detectedMood = mood;
                break;
            }
        }

        if (detectedMood) {
            const options = moodMap[detectedMood];
            const randomSongIndex = options[Math.floor(Math.random() * options.length)];
            playSong(randomSongIndex);
            document.getElementById("chat-content").innerHTML += `<div>Harmoni: Playing a ${detectedMood} song for you 🎶</div>`;
        } else {
            document.getElementById("chat-content").innerHTML += `<div>Harmoni: Sorry, I couldn't detect your mood 😔</div>`;
        }
        document.getElementById("chat-content").scrollTop = document.getElementById("chat-content").scrollHeight;
    }
});

// Initialize the song list
updateSongList();
