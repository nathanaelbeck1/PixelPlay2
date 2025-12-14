const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");
const box = 20; // taille d'une case

let snake = [{ x: 9 * box, y: 10 * box }];
let direction = null;
let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};
let score = 0;
let game;
let isPaused = false;

// Score & Game Over
const scoreDisplay = document.getElementById("score");
const gameOverMessage = document.getElementById("gameOverMessage");
const gameOverText = document.getElementById("gameOverText");
const resetBtn = document.getElementById("resetBtn");

// Gestion des touches
document.addEventListener("keydown", event => {
    const k = event.key;

    const arrowKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    if (arrowKeys.includes(k)) event.preventDefault(); // empêche le scroll

    if ((k === "ArrowUp") && direction !== "DOWN") direction = "UP";
    else if ((k === "ArrowDown") && direction !== "UP") direction = "DOWN";
    else if ((k === "ArrowLeft") && direction !== "RIGHT") direction = "LEFT";
    else if ((k === "ArrowRight") && direction !== "LEFT") direction = "RIGHT";

    if (k === "p" || k === "P") {
        isPaused = !isPaused;
    }
});

function draw() {
    if (isPaused) return;

    // Fond
    ctx.fillStyle = "#0A1F33";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Nourriture
    ctx.fillStyle = "#FF4757";
    ctx.fillRect(food.x, food.y, box, box);

    // Serpent
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "#FF8A95" : "#64FFDA";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Calcul nouvelle tête
    const head = { x: snake[0].x, y: snake[0].y };
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Mange nourriture
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;

        // Nouvelle nourriture qui n'apparaît pas sur le serpent
        do {
            food.x = Math.floor(Math.random() * (canvas.width / box)) * box;
            food.y = Math.floor(Math.random() * (canvas.height / box)) * box;
        } while (snake.some(seg => seg.x === food.x && seg.y === food.y));
    } else {
        snake.pop();
    }

    // Collisions
    const hitWall =
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height;

    const hitSelf = snake.some(seg => seg.x === head.x && seg.y === head.y);

    if (hitWall || hitSelf) {
        clearInterval(game);
        gameOverText.textContent = "Ton score : " + score;
        gameOverMessage.classList.add("show");
        return;
    }

    snake.unshift(head);
}

// Bouton Rejouer
resetBtn.addEventListener("click", () => {
    snake = [{ x: 9 * box, y: 10 * box }];
    direction = null;
    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
    score = 0;
    scoreDisplay.textContent = score;
    isPaused = false;
    gameOverMessage.classList.remove("show");
    game = setInterval(draw, 120);
});

// Démarrer le jeu
window.addEventListener("load", () => {
    game = setInterval(draw, 120);
});