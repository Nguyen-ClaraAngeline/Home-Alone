const storyContent = document.getElementById('story-content');
const storyText = document.getElementById('story-text');
const nextBtn = document.getElementById('next-btn');

const storyData = [
    {
        text: '<span class="debut-1">The whispers grow louder. She remembers it all—</span></br><span class="sad-things">the silence, his cries, the empty house</span>',
        video: './assets/BE-1.webm'
    },
    {
        text: ' <span class="debut-2">His voice follows her, pulling her back</span>',
        video: './assets/BE-2.webm'
    },
    {
        text: ' <span class="debut-3">The day he died loops endlessly, the dark closing in.</span>',
        video: './assets/BE-3.webm'
    }
];


let currentPage = 0;
let videoElement;
let audioElement;


storyText.classList.remove('hidden');
storyContent.innerHTML = storyData[currentPage].text;

function launchMusic() {
    if (!audioElement) {
        audioElement = new Audio('./assets/BE-music.mp3');
        audioElement.loop = true;
        audioElement.volume = 1;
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