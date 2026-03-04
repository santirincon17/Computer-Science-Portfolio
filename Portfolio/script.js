// --- Particle Background Logic ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 100;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0 || this.y > canvas.height || this.y < 0) {
            this.reset();
        }
    }

    draw() {
        const color = Math.random() > 0.5 ? '255, 0, 60' : '0, 102, 255'; // Red or Blue
        ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

initParticles();
animate();

// --- Profile Management ---
const displayName = document.getElementById('display-name');
const displayGrade = document.getElementById('display-grade');
const uploadPhoto = document.getElementById('upload-photo');
const displayPhoto = document.getElementById('display-photo');

// Load data from localStorage
function loadProfile() {
    const savedName = localStorage.getItem('santiago-name');
    const savedGrade = localStorage.getItem('santiago-grade');
    const savedPhoto = localStorage.getItem('santiago-photo');

    if (savedName) displayName.innerText = savedName;
    if (savedGrade) displayGrade.innerText = savedGrade;
    if (savedPhoto) displayPhoto.src = savedPhoto;
}

// Save data on change
displayName.addEventListener('input', () => {
    localStorage.setItem('santiago-name', displayName.innerText);
});

displayGrade.addEventListener('input', () => {
    localStorage.setItem('santiago-grade', displayGrade.innerText);
});

uploadPhoto.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target.result;
            displayPhoto.src = result;
            localStorage.setItem('santiago-photo', result);
        };
        reader.readAsDataURL(file);
    }
});

loadProfile();

// --- Fibonacci Logic ---
const fibInput = document.getElementById('fib-input');
const runFib = document.getElementById('run-fib');
const fibOutput = document.getElementById('fib-output');

function generateFibonacci(n) {
    if (n <= 0) return "Na bro flasheaste confianza (Enter a number > 0)";

    let sequence = [];
    let a = 0, b = 1;

    for (let i = 0; i < n; i++) {
        sequence.push(a);
        let temp = a + b;
        a = b;
        b = temp;
    }

    return sequence.join(', ');
}

runFib.addEventListener('click', () => {
    const n = parseInt(fibInput.value);
    const result = generateFibonacci(n);
    fibOutput.innerHTML = `<p style="color: #fff">Dale bro, aquí tienes los primeros ${n} números:</p><br><p>${result}</p>`;
});

// --- Modal Interactions ---
const overlay = document.getElementById('simulation-overlay');
const openSimBtns = document.querySelectorAll('.open-sim');
const closeBtn = document.querySelector('.close-btn');

openSimBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
});

closeBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        overlay.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
});
