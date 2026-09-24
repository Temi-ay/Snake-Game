const gameBoard = document.querySelector("#gameBoard");
const ctx = gameBoard.getContext("2d");
const scoreText = document.querySelector("#scoreText");
const resetBtn = document.querySelector("#resetBtn");
const diffBtns = document.querySelectorAll(".diffBtn");
const gameWidth = gameBoard.width;
const gameHeight = gameBoard.height;
const boardBackground = "white";
const snakeColor = "lightgreen";
const snakeBorder = "black";
const foodColor = "red";
const unitSize = 25;
const MAX_FOOD = 3; 
let running = false;
let xVelocity = unitSize;
let yVelocity = 0;
let foods = []; 
let score = 0;
let gameSpeed = 75;
let snake = [
    {x: unitSize * 4, y: 0},
    {x: unitSize * 3, y: 0},
    {x: unitSize * 2, y: 0},
    {x: unitSize, y: 0},
    {x: 0, y: 0},
];

window.addEventListener("keydown", changeDirection);
resetBtn.addEventListener("click", resetGame);
diffBtns.forEach(btn => btn.addEventListener("click", setDifficulty));
gameStart();

function setDifficulty(event){
    gameSpeed = Number(event.target.dataset.speed);
    resetGame();
}

function gameStart(){
    running = true;
    scoreText.textContent = score;
    foods = [];
    populateFood(); // Spawn initial apples
    drawAllFood();
    nextTick();
}

function nextTick(){
    if(running){
        setTimeout(() => {
            clearBoard();
            drawAllFood();
            moveSnake();
            drawSnake();
            checkGameOver();
            nextTick();
        }, gameSpeed);
    } else {
        displayGameOver();
    }
}

function clearBoard(){
    ctx.fillStyle = boardBackground;
    ctx.fillRect(0, 0, gameWidth, gameHeight);
}

function isOccupied(x, y){
    // Overlap snake?
    for(let segment of snake){
        if(segment.x === x && segment.y === y) return true;
    }
    // Overlap existing food?
    for(let food of foods){
        if(food.x === x && food.y === y) return true;
    }
    return false;
}

function populateFood(){
    while(foods.length < MAX_FOOD){
        createFood();
    }
}

function createFood(){
    function randomFood(min, max){
        const randNum = Math.round((Math.random() * (max - min) + min) / unitSize) * unitSize;
        return randNum;
    }
    let newX, newY;
    do {
        newX = randomFood(0, gameWidth - unitSize);
        newY = randomFood(0, gameHeight - unitSize);
    } while(isOccupied(newX, newY)); // Keep trying if spot is taken

    foods.push({ x: newX, y: newY });
}

function drawAllFood(){
    ctx.fillStyle = foodColor;
    foods.forEach(food => {
        ctx.fillRect(food.x, food.y, unitSize, unitSize);
    });
}

function moveSnake(){
    const head = {
        x: snake[0].x + xVelocity,
        y: snake[0].y + yVelocity
    };
    snake.unshift(head);

    // Check if head ate any apple
    const ateIndex = foods.findIndex(food => food.x === head.x && food.y === head.y);
    if(ateIndex !== -1){
        score += 1;
        scoreText.textContent = score;
        foods.splice(ateIndex, 1); // Remove eaten apple
        createFood(); // Replace with new one → always ~3 on board
    } else {
        snake.pop();
    }
}

function drawSnake(){
    ctx.fillStyle = snakeColor;
    ctx.strokeStyle = snakeBorder;
    snake.forEach(snakePart => {
        ctx.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
        ctx.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);
    });
}

function changeDirection(event){
    const keyPressed = event.keyCode;
    const LEFT = 37;
    const UP = 38;
    const RIGHT = 39;
    const DOWN = 40;

    const goingUp = (yVelocity === -unitSize);
    const goingDown = (yVelocity === unitSize);
    const goingRight = (xVelocity === unitSize);
    const goingLeft = (xVelocity === -unitSize);

    switch(true){
        case(keyPressed === LEFT && !goingRight):
            xVelocity = -unitSize;
            yVelocity = 0;
            break;
        case(keyPressed === UP && !goingDown):
            xVelocity = 0;
            yVelocity = -unitSize;
            break;
        case(keyPressed === RIGHT && !goingLeft):
            xVelocity = unitSize;
            yVelocity = 0;
            break;
        case(keyPressed === DOWN && !goingUp):
            xVelocity = 0;
            yVelocity = unitSize;
            break;
    }
}

function checkGameOver(){
    // Wall collision
    if(snake[0].x < 0 || snake[0].x >= gameWidth ||
       snake[0].y < 0 || snake[0].y >= gameHeight){
        running = false;
    }
    // Self collision
    for(let i = 1; i < snake.length; i++){
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            running = false;
        }
    }
}

function displayGameOver(){
    ctx.font = "50px MV Boli";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER!", gameWidth / 2, gameHeight / 2);
    running = false;
}

function resetGame(){
    score = 0;
    xVelocity = unitSize;
    yVelocity = 0;
    snake = [
        {x: unitSize * 4, y: 0},
        {x: unitSize * 3, y: 0},
        {x: unitSize * 2, y: 0},
        {x: unitSize, y: 0},
        {x: 0, y: 0},
    ];
    gameStart();
}