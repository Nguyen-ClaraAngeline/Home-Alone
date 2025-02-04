if (!window.bgMusic) {
    window.bgMusic = new Audio('../resources/music-sound/testmusic.mp3'); 

    window.bgMusic.loop = true;


    let lastPosition = localStorage.getItem('musicTime');
    if (lastPosition) {
        window.bgMusic.currentTime = parseFloat(lastPosition); 
    }

    if (localStorage.getItem('musicPlaying') === 'true') {
        window.bgMusic.play();
    }
    setInterval(() => {
        localStorage.setItem('musicTime', window.bgMusic.currentTime);
    }, 0);
    
    window.bgMusic.play(); 
    localStorage.setItem('musicPlaying', 'true'); 
}
