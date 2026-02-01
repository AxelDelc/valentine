let yesScale = 1;
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

function handleNoHover() {
    // Augmenter la taille du bouton Oui
    yesScale += 0.3;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Déplacer le bouton Non aléatoirement
    const maxX = window.innerWidth - noBtn.offsetWidth - 100;
    const maxY = window.innerHeight - noBtn.offsetHeight - 100;

    const randomX = Math.random() * Math.min(maxX, 300) - 150;
    const randomY = Math.random() * Math.min(maxY, 300) - 150;

    noBtn.style.position = 'relative';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

function handleYes() {
    // Cacher la page de question
    document.getElementById('questionPage').style.display = 'none';

    // Afficher la page de succès
    document.getElementById('successPage').classList.add('active');

    // Changer le fond
    document.body.style.background = 'linear-gradient(135deg, #ffc0cb 0%, #ff69b4 50%, #ff1493 100%)';

    // Lancer les confettis
    createConfetti();
}

function createConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiColors = ['#ff0000', '#ff69b4', '#ff1493', '#ffc0cb', '#ff6347', '#ff0099'];
    const confettiPieces = [];

    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.size = Math.random() * 8 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;

            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    // Créer les confettis
    for (let i = 0; i < 150; i++) {
        confettiPieces.push(new Confetti());
    }

    // Animation
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confettiPieces.forEach(confetti => {
            confetti.update();
            confetti.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Arrêter après 10 secondes
    setTimeout(() => {
        confettiPieces.length = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 10000);
}

// Gérer le redimensionnement de la fenêtre
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});