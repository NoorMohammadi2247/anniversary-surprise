// Music Control (YouTube Player)
const ytPlayer = document.getElementById('ytPlayer');
const muteBtn = document.getElementById('muteBtn');
let isMuted = true; // Start muted

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    if (isMuted) {
        ytPlayer.src = ytPlayer.src.replace('mute=0', 'mute=1');
        muteBtn.textContent = '🔇 Unmute Music';
    } else {
        ytPlayer.src = ytPlayer.src.replace('mute=1', 'mute=0');
        muteBtn.textContent = '🔊 Mute Music';
    }
});

// Confetti and Heart Rain on Surprise Page
document.addEventListener('DOMContentLoaded', () => {
    const darkBg = document.querySelector('.dark-bg');
    if (darkBg) {
        // Confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        // Heart Rain
        const hearts = document.createElement('div');
        hearts.className = 'heart-rain';
        hearts.innerHTML = '💖'.repeat(20);
        darkBg.appendChild(hearts);
        setTimeout(() => hearts.remove(), 5000);
    }
});

// Add heart rain styles dynamically
const style = document.createElement('style');
style.textContent = `
    .heart-rain {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
    }
    .heart-rain > * {
        position: absolute;
        animation: heartFall 5s linear infinite;
        font-size: 2em;
    }
    @keyframes heartFall {
        0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);