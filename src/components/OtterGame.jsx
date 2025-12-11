import { useEffect, useRef, useState } from 'react';
import '../styles/OtterGame.css';

const OtterGame = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('otterHighScore')) || 0;
  });
  const [gameOver, setGameOver] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // Game state refs (to persist across renders without causing re-renders)
  const gameStateRef = useRef({
    otter: [],
    otterLength: 3,
    fish: { x: 10, y: 10 },
    velocityX: 1,
    velocityY: 0,
    gameRunning: false,
    lastDirection: { x: 1, y: 0 },
    GRID_SIZE: 20,
    TILE_COUNT: 30,
    GAME_SPEED: 130,
    gameInterval: null
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const state = gameStateRef.current;
    state.TILE_COUNT = canvas.width / state.GRID_SIZE;

    // Initialize game
    const initGame = () => {
      state.otter = [
        { x: 5, y: 15 },
        { x: 4, y: 15 },
        { x: 3, y: 15 }
      ];
      state.otterLength = 3;
      state.velocityX = 1;
      state.velocityY = 0;
      state.lastDirection = { x: 1, y: 0 };
      setScore(0);
      setGameOver(false);
      state.gameRunning = true;
      placeFood();
    };

    // Place food at random position
    const placeFood = () => {
      state.fish.x = Math.floor(Math.random() * state.TILE_COUNT);
      state.fish.y = Math.floor(Math.random() * state.TILE_COUNT);

      // Make sure food doesn't spawn on otter
      for (let segment of state.otter) {
        if (segment.x === state.fish.x && segment.y === state.fish.y) {
          placeFood();
          return;
        }
      }
    };

    // Draw wave pattern background
    const drawWaves = () => {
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
    };

    // Draw otter
    const drawOtter = () => {
      state.otter.forEach((segment, index) => {
        if (index === 0) {
          // Head - rounded
          ctx.fillStyle = '#8b4513';
          ctx.beginPath();
          ctx.roundRect(segment.x * state.GRID_SIZE + 2, segment.y * state.GRID_SIZE + 2, state.GRID_SIZE - 4, state.GRID_SIZE - 4, 6);
          ctx.fill();

          // Cute little ears
          ctx.fillStyle = '#654321';
          if (state.velocityY === -1) { // Up - ears on sides
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 4, segment.y * state.GRID_SIZE + 6, 3, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 16, segment.y * state.GRID_SIZE + 6, 3, 0, Math.PI * 2);
            ctx.fill();
          } else { // Other directions - ears on top
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 5, segment.y * state.GRID_SIZE + 4, 3, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 15, segment.y * state.GRID_SIZE + 4, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Bigger, cuter eyes based on direction
          ctx.fillStyle = 'black';
          if (state.velocityX === 1) { // Right
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 14, segment.y * state.GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 14, segment.y * state.GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
            ctx.fill();
            // Eye shine
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 15, segment.y * state.GRID_SIZE + 6, 1, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 15, segment.y * state.GRID_SIZE + 12, 1, 0, Math.PI * 2);
            ctx.fill();
          } else if (state.velocityX === -1) { // Left
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 6, segment.y * state.GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 6, segment.y * state.GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
            ctx.fill();
            // Eye shine
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 7, segment.y * state.GRID_SIZE + 6, 1, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 7, segment.y * state.GRID_SIZE + 12, 1, 0, Math.PI * 2);
            ctx.fill();
          } else if (state.velocityY === -1) { // Up
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 7, segment.y * state.GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 13, segment.y * state.GRID_SIZE + 7, 2.5, 0, Math.PI * 2);
            ctx.fill();
            // Eye shine
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 8, segment.y * state.GRID_SIZE + 6, 1, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 14, segment.y * state.GRID_SIZE + 6, 1, 0, Math.PI * 2);
            ctx.fill();
          } else { // Down
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 7, segment.y * state.GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 13, segment.y * state.GRID_SIZE + 13, 2.5, 0, Math.PI * 2);
            ctx.fill();
            // Eye shine
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(segment.x * state.GRID_SIZE + 8, segment.y * state.GRID_SIZE + 12, 1, 0, Math.PI * 2);
            ctx.arc(segment.x * state.GRID_SIZE + 14, segment.y * state.GRID_SIZE + 12, 1, 0, Math.PI * 2);
            ctx.fill();
          }

          // Cute little nose
          ctx.fillStyle = '#2c1810';
          ctx.beginPath();
          ctx.arc(segment.x * state.GRID_SIZE + 10, segment.y * state.GRID_SIZE + 10, 1.5, 0, Math.PI * 2);
          ctx.fill();

        } else {
          // Body - rounded segments
          ctx.fillStyle = '#8b4513';
          ctx.beginPath();
          ctx.roundRect(segment.x * state.GRID_SIZE + 2, segment.y * state.GRID_SIZE + 2, state.GRID_SIZE - 4, state.GRID_SIZE - 4, 5);
          ctx.fill();

          // Lighter belly
          ctx.fillStyle = '#d2b48c';
          ctx.beginPath();
          ctx.roundRect(segment.x * state.GRID_SIZE + 6, segment.y * state.GRID_SIZE + 6, 8, 8, 3);
          ctx.fill();
        }
      });
    };

    // Draw fish
    const drawFish = () => {
      // Draw a bright background circle to make fish more visible
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(state.fish.x * state.GRID_SIZE + 10, state.fish.y * state.GRID_SIZE + 10, 9, 0, Math.PI * 2);
      ctx.fill();

      // Draw orange fish body
      ctx.fillStyle = '#ff6b35';
      ctx.beginPath();
      ctx.ellipse(state.fish.x * state.GRID_SIZE + 10, state.fish.y * state.GRID_SIZE + 10, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Fish tail
      ctx.fillStyle = '#ff8c42';
      ctx.beginPath();
      ctx.moveTo(state.fish.x * state.GRID_SIZE + 3, state.fish.y * state.GRID_SIZE + 10);
      ctx.lineTo(state.fish.x * state.GRID_SIZE + 6, state.fish.y * state.GRID_SIZE + 7);
      ctx.lineTo(state.fish.x * state.GRID_SIZE + 6, state.fish.y * state.GRID_SIZE + 13);
      ctx.fill();

      // Fish eye
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(state.fish.x * state.GRID_SIZE + 13, state.fish.y * state.GRID_SIZE + 9, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'black';
      ctx.beginPath();
      ctx.arc(state.fish.x * state.GRID_SIZE + 13, state.fish.y * state.GRID_SIZE + 9, 1, 0, Math.PI * 2);
      ctx.fill();
    };

    // Update game state
    const update = () => {
      if (!state.gameRunning) return;

      // Move otter
      const head = { x: state.otter[0].x + state.velocityX, y: state.otter[0].y + state.velocityY };

      // Check wall collision
      if (head.x < 0 || head.x >= state.TILE_COUNT || head.y < 0 || head.y >= state.TILE_COUNT) {
        endGame();
        return;
      }

      // Check self collision
      for (let segment of state.otter) {
        if (head.x === segment.x && head.y === segment.y) {
          endGame();
          return;
        }
      }

      // Add new head
      state.otter.unshift(head);

      // Check if otter ate fish
      if (head.x === state.fish.x && head.y === state.fish.y) {
        const newScore = score + 10;
        setScore(newScore);
        state.otterLength++;
        placeFood();
      }

      // Remove tail if not growing
      while (state.otter.length > state.otterLength) {
        state.otter.pop();
      }

      state.lastDirection = { x: state.velocityX, y: state.velocityY };
    };

    // Draw game
    const draw = () => {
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
    };

    // Game loop
    const gameLoop = () => {
      update();
      draw();
    };

    // End game
    const endGame = () => {
      state.gameRunning = false;
      setFinalScore(score);

      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem('otterHighScore', score);
      }

      setGameOver(true);
    };

    // Keyboard controls
    const handleKeyDown = (e) => {
      if (!state.gameRunning) return;

      switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (state.lastDirection.y !== 1) {
            state.velocityX = 0;
            state.velocityY = -1;
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (state.lastDirection.y !== -1) {
            state.velocityX = 0;
            state.velocityY = 1;
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (state.lastDirection.x !== 1) {
            state.velocityX = -1;
            state.velocityY = 0;
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (state.lastDirection.x !== -1) {
            state.velocityX = 1;
            state.velocityY = 0;
          }
          break;
      }
    };

    // Add event listener
    document.addEventListener('keydown', handleKeyDown);

    // Start game
    initGame();
    state.gameInterval = setInterval(gameLoop, state.GAME_SPEED);

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (state.gameInterval) {
        clearInterval(state.gameInterval);
      }
    };
  }, [score, highScore]);

  const handleRestart = () => {
    const state = gameStateRef.current;
    state.otter = [
      { x: 5, y: 15 },
      { x: 4, y: 15 },
      { x: 3, y: 15 }
    ];
    state.otterLength = 3;
    state.velocityX = 1;
    state.velocityY = 0;
    state.lastDirection = { x: 1, y: 0 };
    setScore(0);
    setGameOver(false);
    state.gameRunning = true;
  };

  return (
    <div className="otter-game-page">
      <h1>🦦 Otter Swim Adventure 🐟</h1>

      <div className="game-info">
        <div>Score: <span id="score">{score}</span></div>
        <div>High Score: <span id="highScore">{highScore}</span></div>
      </div>

      <div className="game-container">
        <canvas ref={canvasRef} id="gameCanvas" width="600" height="600"></canvas>
        {gameOver && (
          <div id="gameOver" className="game-over-visible">
            <h2>Game Over!</h2>
            <p>Final Score: <span id="finalScore">{finalScore}</span></p>
            <button id="restartBtn" onClick={handleRestart}>Play Again</button>
          </div>
        )}
      </div>

      <div className="controls">
        <p><strong>Controls:</strong> Use Arrow Keys or WASD to swim</p>
        <p>Collect fish (🐟) to grow longer!</p>
        <p>Avoid hitting yourself or the edges!</p>
        <p><a href="/" style={{color: '#22d3ee', textDecoration: 'none', fontWeight: 'bold'}}>← Back to Home</a></p>
      </div>
    </div>
  );
};

export default OtterGame;
