// Get audio and button elements
const audio = document.getElementById('backgroundMusic');
const muteButton = document.getElementById('muteButton');
const startButton = document.getElementById('startButton');

// Initialize audio state
let isMuted = false;

// Try to play audio on page load
window.addEventListener('load', function() {
    // Attempt to play audio
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            // Audio started playing successfully
            console.log('Audio playing automatically');
        }).catch(error => {
            // Autoplay was prevented
            console.log('Autoplay prevented. Audio will play on user interaction.');
        });
    }
});

// Play audio when start button is clicked (user interaction)
if (startButton) {
    startButton.addEventListener('click', function() {
        // Try to play audio if it's not already playing
        if (audio.paused && !isMuted) {
            audio.play().catch(error => {
                console.log('Error playing audio:', error);
            });
        }
        
        // Original functionality
        const storyElement = document.getElementById('story');
        if (storyElement) {
            storyElement.style.display = 'block';
            this.style.display = 'none';
        }
    });
}

// Mute/Unmute button functionality
if (muteButton) {
    muteButton.addEventListener('click', function() {
        if (isMuted) {
            // Unmute
            audio.muted = false;
            audio.play().catch(error => {
                console.log('Error playing audio:', error);
            });
            muteButton.textContent = '🔊';
            muteButton.classList.remove('muted');
            isMuted = false;
        } else {
            // Mute
            audio.muted = true;
            muteButton.textContent = '🔇';
            muteButton.classList.add('muted');
            isMuted = true;
        }
    });
}

// Handle other choice buttons if they exist
const choice1 = document.getElementById('choice1');
const choice2 = document.getElementById('choice2');

if (choice1) {
    choice1.addEventListener('click', function() {
        alert('Bad choice! Opening unknown attachments can lead to malware. Game over.');
        location.reload();
    });
}

if (choice2) {
    choice2.addEventListener('click', function() {
        alert('Good choice! Deleting suspicious emails helps protect against phishing. You win this round!');
        location.reload();
    });
}
