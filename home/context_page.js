const storyContent = document.getElementById('story-content');
const storyText = document.getElementById('story-text');
const nextBtn = document.getElementById('next-btn');

const storyData = [
    {
        text: '<span class="title">WELCOME TO HOME ALONE . . . .</span> ',
        video: null
    },
    {
        text: ' <span class="debut-1">"Claire has always felt an inexplicable void in her mind, </br> as if an essential part of her memories was missing."</span>',
        video: './assets/debut-1.webm'
    },
    {
        text: ' <span class="debut-2">"One day, she finds herself with a diary while cleaning her room, not remembering to have ever written it."</span>',
        video: './assets/debut-2.webm'
    },
    {
        text: ' <span class="debut-3">"As she delves into the journal, reality around her begins to shift, pulling her towards the void."</span> <span class="warning">You must act quickly before the shadows consume the last bit of light.</span>',
        video: './assets/debut-3.webm'
    }
];

let currentPage = 0;
let videoElement = null;

storyText.classList.remove('hidden');
storyContent.innerHTML = storyData[currentPage].text;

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
            } else {
                if (videoElement) {
                    videoElement.style.display = 'none';
                }
            }
        }, 1000);
    } else {
        nextBtn.textContent = 'Start Game';
        nextBtn.addEventListener('click', () => {
            window.location.href = '../../kitchen/kitchen.html';
        });
    }
}

nextBtn.addEventListener('click', () => {
    currentPage++;
    updateStory();
});