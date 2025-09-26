// Configuración de la API
const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const startBtn = document.getElementById('startBtn');
const jumpBtn = document.getElementById('jumpBtn');
const saveScoreBtn = document.getElementById('saveScoreBtn');
const refreshBtn = document.getElementById('refreshBtn');
const leaderboardBody = document.getElementById('leaderboardBody');

// Variables del juego
let gameRunning = false;
let score = 0;
let level = 1;
let gameSpeed = 5;
let gravity = 0.5;
let player;
let obstacles = [];
let frames = 0;
let gameAnimation;

// Clase del jugador
class Player {
    constructor() {
        this.width = 30;
        this.height = 50;
        this.x = 50;
        this.y = canvas.height - this.height - 10;
        this.velocityY = 0;
        this.jumping = false;
        this.color = '#4CAF50';
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#333';
        ctx.fillRect(this.x + 5, this.y + 10, 8, 8);
        ctx.fillRect(this.x + 17, this.y + 10, 8, 8);
    }
    
    update() {
        this.velocityY += gravity;
        this.y += this.velocityY;
        
        if (this.y > canvas.height - this.height - 10) {
            this.y = canvas.height - this.height - 10;
            this.jumping = false;
            this.velocityY = 0;
        }
    }
    
    jump() {
        if (!this.jumping) {
            this.jumping = true;
            this.velocityY = -12;
        }
    }
}

// Clase de obstáculos
class Obstacle {
    constructor() {
        this.width = 20;
        this.height = 30 + Math.random() * 30;
        this.x = canvas.width;
        this.y = canvas.height - this.height - 10;
        this.color = '#F44336';
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    
    update() {
        this.x -= gameSpeed;
    }
    
    collideWith(player) {
        return (
            player.x < this.x + this.width &&
            player.x + player.width > this.x &&
            player.y < this.y + this.height &&
            player.y + player.height > this.y
        );
    }
}

// Inicializar el juego
function init() {
    player = new Player();
    obstacles = [];
    score = 0;
    level = 1;
    gameSpeed = 5;
    frames = 0;
    scoreElement.textContent = score;
    levelElement.textContent = level;
    saveScoreBtn.disabled = true;
}

// Función principal del juego
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    player.update();
    player.draw();
    
    if (frames % 100 === 0) {
        obstacles.push(new Obstacle());
    }
    
    for (let i = obstacles.length - 1; i >= 0; i--) {
        obstacles[i].update();
        obstacles[i].draw();
        
        if (obstacles[i].collideWith(player)) {
            gameOver();
            return;
        }
        
        if (obstacles[i].x + obstacles[i].width < 0) {
            obstacles.splice(i, 1);
            score += 10;
            scoreElement.textContent = score;
            
            if (score % 100 === 0) {
                level++;
                levelElement.textContent = level;
                gameSpeed += 0.5;
            }
        }
    }
    
    frames++;
    gameAnimation = requestAnimationFrame(gameLoop);
}

// Función de fin de juego
function gameOver() {
    gameRunning = false;
    cancelAnimationFrame(gameAnimation);
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('¡Game Over!', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = '16px Arial';
    ctx.fillText(`Puntuación: ${score}`, canvas.width / 2, canvas.height / 2 + 10);
    ctx.fillText(`Nivel alcanzado: ${level}`, canvas.width / 2, canvas.height / 2 + 30);
    
    saveScoreBtn.disabled = false;
}

// Iniciar juego
function startGame() {
    if (!gameRunning) {
        init();
        gameRunning = true;
        gameLoop();
    }
}

// API Functions
async function saveScore() {
    const playerName = prompt('Introduce tu nombre para guardar la puntuación:');
    if (!playerName || playerName.trim() === '') return;
    
    try {
        const response = await fetch(`${API_URL}/scores`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: playerName,
                score: score,
                level: level
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('✅ Puntuación guardada correctamente');
            saveScoreBtn.disabled = true;
            loadLeaderboard();
        } else {
            alert('❌ Error: ' + result.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('❌ Error de conexión con el servidor');
    }
}

async function loadLeaderboard() {
    try {
        const response = await fetch(`${API_URL}/scores`);
        const result = await response.json();
        
        if (result.success) {
            updateLeaderboard(result.data);
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error('Error al cargar el leaderboard:', error);
        leaderboardBody.innerHTML = '<tr><td colspan="4">Error al cargar datos</td></tr>';
    }
}

function updateLeaderboard(scores) {
    leaderboardBody.innerHTML = '';
    
    if (scores.length === 0) {
        leaderboardBody.innerHTML = '<tr><td colspan="4">No hay puntuaciones aún</td></tr>';
        return;
    }
    
    scores.forEach((scoreData, index) => {
        const row = document.createElement('tr');
        
        if (index === 0) row.style.backgroundColor = 'rgba(255, 215, 0, 0.2)';
        else if (index === 1) row.style.backgroundColor = 'rgba(192, 192, 192, 0.2)';
        else if (index === 2) row.style.backgroundColor = 'rgba(205, 127, 50, 0.2)';
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${scoreData.name}</td>
            <td>${scoreData.score}</td>
            <td>${scoreData.level}</td>
        `;
        leaderboardBody.appendChild(row);
    });
}

// Event listeners
startBtn.addEventListener('click', startGame);

jumpBtn.addEventListener('click', () => {
    if (gameRunning) player.jump();
});

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && gameRunning) {
        player.jump();
        e.preventDefault();
    }
});

saveScoreBtn.addEventListener('click', saveScore);
refreshBtn.addEventListener('click', loadLeaderboard);

// Inicialización
ctx.fillStyle = '#222';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = 'white';
ctx.font = '20px Arial';
ctx.textAlign = 'center';
ctx.fillText('Presiona "Comenzar Juego"', canvas.width / 2, canvas.height / 2 - 10);
ctx.fillText('para iniciar', canvas.width / 2, canvas.height / 2 + 20);

// Cargar leaderboard al iniciar
loadLeaderboard();