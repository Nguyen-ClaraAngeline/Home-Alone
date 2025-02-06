const storyContent = document.getElementById('story-content');
const storyText = document.getElementById('story-text');
const nextBtn = document.getElementById('next-btn');

const storyData = [
    {
        text: '<span class="debut-1">The memories return—soft, fleeting.</span>',
        video: './assets/HE-1.webm'
    },
    {
        text: ' <span class="debut-2">Her brother’s face is clearer now, his smile no longer stings.</br>The guilt lingers, but it loosens its grip.</span>',
        video: './assets/HE-2.webm'
    },
    {
        text: ' <span class="debut-3">A breeze brushes past, almost like a whisper, almost like forgiveness. </span></br><span class="fin-mot">"It’s okay, you can let me go"</span>',
        video: './assets/HE-3.webm'
    }
];

let currentPage = 0;
let videoElement;
let audioElement;
storyText.classList.remove('hidden');
storyContent.innerHTML = storyData[currentPage].text;

function launchMusic() {
    if (!audioElement) {
        audioElement = new Audio('./assets/HE-music.mp3');
        audioElement.loop = true;
        audioElement.volume = 0.5;
        audioElement.play().catch(error => console.log('Music playback failed:', error));
    }
}


function updateStory() {
    if (currentPage < storyData.length) {
        storyText.classList.add('hidden');
        setTimeout(() => {

            storyContent.innerHTML = storyData[currentPage].text;
            storyText.classList.remove('hidden');

            if (storyData[currentPage].video) {
                if (!videoElement) {
                    videoElement = document.createElement('video');
                    videoElement.id = 'bg-video';
                    videoElement.autoplay = true;
                    videoElement.muted = true;
                    videoElement.loop = true;
                    videoElement.classList.add('video-background');
                    document.body.appendChild(videoElement);
                }
                videoElement.src = storyData[currentPage].video;
                videoElement.style.display = 'block';
                videoElement.load();
            }
        }, 800);
    } else {
        nextBtn.textContent = 'Credits';
        nextBtn.addEventListener('click', () => {
            window.location.href = '../../door/credits/credits.html';
        });
    }
}

window.addEventListener('load', () => {
    launchMusic();
    updateStory();
});

nextBtn.addEventListener('click', () => {
    currentPage++;
    updateStory();
});

window.addEventListener('load', () => {
    if (!videoElement) {
        videoElement = document.createElement('video');
        videoElement.id = 'bg-video';
        videoElement.autoplay = true;
        videoElement.muted = true;
        videoElement.loop = true;
        videoElement.classList.add('video-background');
        document.body.appendChild(videoElement);
    }
    videoElement.src = storyData[currentPage].video;
    videoElement.style.display = 'block';
    videoElement.load();

    updateStory();
});
