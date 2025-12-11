const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverDiv = document.getElementById('gameOver');
const finalScoreElement = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

// Game constants
const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;
const GAME_SPEED = 130; // milliseconds (slowed down a bit)

// Game state
let otter = [];
let otterLength = 3;
let fish = { x: 10, y: 10 };
let velocityX = 1;
let velocityY = 0;
let score = 0;
let highScore = localStorage.getItem('otterHighScore') || 0;
let gameRunning = false;
let lastDirection = { x: 1, y: 0 };

highScoreElement.textContent = highScore;

// Initialize game
function initGame() {
    otter = [
        { x: 5, y: 15 },
        { x: 4, y: 15 },
        { x: 3, y: 15 }
    ];
    otterLength = 3;
    velocityX = 1;
    velocityY = 0;
    lastDirection = { x: 1, y: 0 };
    score = 0;
    scoreElement.textContent = score;
    gameOverDiv.style.display = 'none';
    gameRunning = true;
    placeFood();
}

// Place food at random position
function placeFood() {
    fish.x = Math.floor(Math.random() * TILE_COUNT);
    fish.y = Math.floor(Math.random() * TILE_COUNT);

    // Make sure food doesn't spawn on otter
    for (let segment of otter) {
        if (segment.x === fish.x && segment.y === fish.y) {
            placeFood();
            return;
        }
    }
}

// Draw wave pattern background
function drawWaves() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;

    for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 10) {
            const y = Math.sin((x + Date.now() / 200 + i * 50) / 50) * 10 + i * 60;
            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    }
}

// Draw otter
function drawOtter() {
    otter.forEach((segment, index) => {
        if (index === 0) {
            // Head - rounded
            ctx.fillStyle = '#8b4513';
            ctx.beginPath();
            ctx.roundRect(segment.x * GRID_SIZE + 2, segment.y * GRID_SIZE + 2, GRID_SIZE - 4, GRID_SIZE - 4, 6);
            ctx.fill();

            // Cute little ears
            ctx.fillStyle = '#654321';
            if (velocityY === -1) { // Up - ears on sides
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 4, segment.y * GRID_SIZE + 6, 3, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 16, segment.y * GRID_SIZE + 6, 3, 0, Math.PI * 2);
                ctx.fill();
            } else { // Other directions - ears on top
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 5, segment.y * GRID_SIZE + 4, 3, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 15, segment.y * GRID_SIZE + 4, 3, 0, Math.PI * 2);
                ctx.fill();
            }

            // Bigger, cuter eyes based on direction
            ctx.fillStyle = 'black';
            if (velocityX === 1) { // Right
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 14, segment.y * GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 14, segment.y * GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
                ctx.fill();
                // Eye shine
                ctx.fillStyle = 'white';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 15, segment.y * GRID_SIZE + 6, 1, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 15, segment.y * GRID_SIZE + 12, 1, 0, Math.PI * 2);
                ctx.fill();
            } else if (velocityX === -1) { // Left
                ctx.fillStyle = 'black';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 6, segment.y * GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 6, segment.y * GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
                ctx.fill();
                // Eye shine
                ctx.fillStyle = 'white';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 7, segment.y * GRID_SIZE + 6, 1, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 7, segment.y * GRID_SIZE + 12, 1, 0, Math.PI * 2);
                ctx.fill();
            } else if (velocityY === -1) { // Up
                ctx.fillStyle = 'black';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 7, segment.y * GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 13, segment.y * GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
                ctx.fill();
                // Eye shine
                ctx.fillStyle = 'white';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 8, segment.y * GRID_SIZE + 6, 1, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 14, segment.y * GRID_SIZE + 6, 1, 0, Math.PI * 2);
                ctx.fill();
            } else { // Down
                ctx.fillStyle = 'black';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 7, segment.y * GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 13, segment.y * GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
                ctx.fill();
                // Eye shine
                ctx.fillStyle = 'white';
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 8, segment.y * GRID_SIZE + 12, 1, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 14, segment.y * GRID_SIZE + 12, 1, 0, Math.PI * 2);
                ctx.fill();
            }

            // Cute little nose
            ctx.fillStyle = '#2c1810';
            ctx.beginPath();
            ctx.arc(segment.x * GRID_SIZE + 10, segment.y * GRID_SIZE + 10, 1.5, 0, Math.PI * 2);
            ctx.fill();

        } else {
            // Body - rounded segments
            ctx.fillStyle = '#8b4513';
            ctx.beginPath();
            ctx.roundRect(segment.x * GRID_SIZE + 2, segment.y * GRID_SIZE + 2, GRID_SIZE - 4, GRID_SIZE - 4, 5);
            ctx.fill();

            // Lighter belly
            ctx.fillStyle = '#d2b48c';
            ctx.beginPath();
            ctx.roundRect(segment.x * GRID_SIZE + 6, segment.y * GRID_SIZE + 6, 8, 8, 3);
            ctx.fill();
        }
    });
}

// Draw fish
function drawFish() {
    // Draw a bright background circle to make fish more visible
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(fish.x * GRID_SIZE + 10, fish.y * GRID_SIZE + 10, 9, 0, Math.PI * 2);
    ctx.fill();

    // Draw orange fish body
    ctx.fillStyle = '#ff6b35';
    ctx.beginPath();
    ctx.ellipse(fish.x * GRID_SIZE + 10, fish.y * GRID_SIZE + 10, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fish tail
    ctx.fillStyle = '#ff8c42';
    ctx.beginPath();
    ctx.moveTo(fish.x * GRID_SIZE + 3, fish.y * GRID_SIZE + 10);
    ctx.lineTo(fish.x * GRID_SIZE + 6, fish.y * GRID_SIZE + 7);
    ctx.lineTo(fish.x * GRID_SIZE + 6, fish.y * GRID_SIZE + 13);
    ctx.fill();

    // Fish eye
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(fish.x * GRID_SIZE + 13, fish.y * GRID_SIZE + 9, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(fish.x * GRID_SIZE + 13, fish.y * GRID_SIZE + 9, 1, 0, Math.PI * 2);
    ctx.fill();
}

// Update game state
function update() {
    if (!gameRunning) return;

    // Move otter
    const head = { x: otter[0].x + velocityX, y: otter[0].y + velocityY };

    // Check wall collision
    if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
        endGame();
        return;
    }

    // Check self collision
    for (let segment of otter) {
        if (head.x === segment.x && head.y === segment.y) {
            endGame();
            return;
        }
    }

    // Add new head
    otter.unshift(head);

    // Check if otter ate fish
    if (head.x === fish.x && head.y === fish.y) {
        score += 10;
        scoreElement.textContent = score;
        otterLength++;
        placeFood();
    }

    // Remove tail if not growing
    while (otter.length > otterLength) {
        otter.pop();
    }

    lastDirection = { x: velocityX, y: velocityY };
}

// Draw game
function draw() {
    // Clear canvas with water gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0891b2');
    gradient.addColorStop(0.5, '#06b6d4');
    gradient.addColorStop(1, '#22d3ee');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawWaves();
    drawFish();
    drawOtter();
}

// Game loop
function gameLoop() {
    update();
    draw();
}

// End game
function endGame() {
    gameRunning = false;
    finalScoreElement.textContent = score;

    if (score > highScore) {
        highScore = score;
        highScoreElement.textContent = highScore;
        localStorage.setItem('otterHighScore', highScore);
    }

    gameOverDiv.style.display = 'block';
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;

    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            if (lastDirection.y !== 1) {
                velocityX = 0;
                velocityY = -1;
            }
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            if (lastDirection.y !== -1) {
                velocityX = 0;
                velocityY = 1;
            }
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            if (lastDirection.x !== 1) {
                velocityX = -1;
                velocityY = 0;
            }
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            if (lastDirection.x !== -1) {
                velocityX = 1;
                velocityY = 0;
            }
            break;
    }
});

// Restart button
restartBtn.addEventListener('click', () => {
    initGame();
});

// Start game
initGame();
setInterval(gameLoop, GAME_SPEED);
