let player = { x: 50, y: 550 };
let won = false;
let car1X = 200;
let car2X = 600;
let car3X = 300;
let car4X = 300;
let car5X = 700;

let speed1;
let speed2;
let speed3;
let speed4;
let speed5;
function setup() {
    createCanvas(800, 600);
    speed1 = random(1, 6);
    speed2 = random(1, 6);
    speed3 = random(1, 6);
    speed4 = random(1, 6);
    speed5 = random(1, 6);
}

function draw() {
    background('green');
    //player movement
    if (keyIsDown(UP_ARROW)) {
        player.y -= 3;
    } else if (keyIsDown(DOWN_ARROW)) {
        player.y += 3;
    } else if (keyIsDown(LEFT_ARROW)) {
        player.x -= 3;
    } else if (keyIsDown(RIGHT_ARROW)) {
        player.x += 3;
    }
    //functions
    drawRoad();
    drawCarsL();
    drawCarsR();
    drawPlayer();
    moveCars();
    checkCollision();
    //shackles
    player.x = constrain(player.x, 0, width);
    player.y = constrain(player.y, 0, height);
    //the win
    if (player.y < 50) {
        won = true;
        textSize(32);
        fill('black');
        text('You Win!', width / 2 - 50, height / 2);
    }

}
//the roads

function drawRoad() {
    fill('gray');
    rect(0, 50, width, 50);
    rect(0, 150, width, 50);
    rect(0, 250, width, 50);
    rect(0, 350, width, 50);
    rect(0, 450, width, 50);
    fill('gold');
    rect(0, 0, width, 50);
}
//cars but left

function drawCarsL() {
    fill('red');
    //blues
    rect(car5X, 150, 50, 50);
    //blues
    rect(car4X, 350, 50, 50);
    //blues

}
//cars but right
function drawCarsR() {

    fill('blue');
    rect(car1X, 50, 50, 50);
    //reds
    rect(car2X, 250, 50, 50);
    //reds
    rect(car3X, 450, 50, 50);
}

//player 

function drawPlayer() {
    fill('yellow')
    circle(player.x, player.y, 50);
}




//car movement
function moveCars() {
    car1X -= speed1;
    car2X -= speed2;
    car3X += speed3;
    car4X += speed4;
    car5X += speed5;
    //wrap
    if (car1X < -50) {
        car1X = width;
        speed1 = random(1, 6);
    }

    if (car2X < -50) {
        car2X = width;
        speed2 = random(1, 6);
    }

    if (car3X > width) {
        car3X = -50;
        speed3 = random(1, 6);
    }
    if (car4X > width) {
        car4X = -50;
        speed4 = random(1, 6);
    }

    if (car5X > width) {
        car5X = -50;
        speed5 = random(1, 6);
    }

}
//collision
function checkCollision() {
    if (player.y < 100 && player.y > 50) {
        if (player.x > car1X && player.x < car1X + 50) {
            player.x = 50; player.y = 550
        }
    }
    else if (player.y < 300 && player.y > 250) {
        if (player.x > car2X && player.x < car2X + 50) {
            player.x = 50; player.y = 550
        }
    }
    else if (player.y < 500 && player.y > 450) {
        if (player.x > car3X && player.x < car3X + 50) {
            player.x = 50; player.y = 550
        }
    }
    else if (player.y < 400 && player.y > 350) {
        if (player.x > car4X && player.x < car4X + 50) {
            player.x = 50; player.y = 550
        }
    }
    else if (player.y < 200 && player.y > 150) {
        if (player.x > car5X && player.x < car5X + 50) {
            player.x = 50; player.y = 550
        }
    }
}
