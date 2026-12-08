//Cat Game!

//Alice Fogg

//Click to generate a cat! each time you do, your score goes up by 50 and the speed increases. If they catch you you get eaten :(( 



"use strict";

// create the array
let friends = [];

let fontName = "Arial"; // Font for the text

let friendSpeed = 1; // Speed at which friends move towards the mouse

let scoreValue = 0; // establish a score variable

//let highScore = number(localStorage.getItem('CatGame-high-score')) || 0;

let meowSound;

let chompSound;

// preload the sounds
function preload() {
    chompSound = loadSound("assets/sounds/chomp.mp3"); // Load the chomp sound effect
    meowSound = loadSound("assets/sounds/cat_meow.mp3"); // Load the meow sound effect
}

/**
 * Create the canvas
 */
function setup() {
    // Create the canvas
    createCanvas(800, 600);
    textFont(fontName);
    textAlign(CENTER, CENTER);
    textSize(14);
}

function drawScore() {
    fill(0);
    textSize(14);
    text("Score: " + scoreValue, 40, 20); // Display the score at the top left corner
}

function drawCheater() {
    fill(0);
    textSize(14);
    text("Cheater >:((", 400, 300);
}

//make a function that creates a new friend
function makeFriend() {
    const newFriend = {
        // Position and dimensions
        x: random(0, width),
        y: random(0, height),
        size: 30,
        fill: "#000000",
        velocity: {
            x: 0,
            y: 0,
        }
    }

    return newFriend;
}

// draw a friend, with ears and eyes in a constant spot relative to the friend (Mara helped me with drawing ears relative to the size of the head)
function drawFriend(friend) {
    let r = friend.size / 2; // radius of the head, so the ears scale with the friend

    // ears drawn first so the bottom edge of the triangle is flush w the friend circle
    fill(0);
    // left ear
    triangle(
        friend.x - r * 0.95, friend.y - r * 0.3,   // base, on the side of the head
        friend.x - r * 0.85, friend.y - r * 1.5,   // tip of ears
        friend.x - r * 0.25, friend.y - r * 0.95   // base, on the top of the head
    );
    // right ear (mirror of the left)
    triangle(
        friend.x + r * 0.95, friend.y - r * 0.3,
        friend.x + r * 0.85, friend.y - r * 1.5,
        friend.x + r * 0.25, friend.y - r * 0.95
    );

    // head
    fill(0);
    circle(friend.x, friend.y, friend.size);

    // eyes
    fill(255);
    circle(friend.x - 7, friend.y - 5, 5);
    circle(friend.x + 7, friend.y - 5, 5);
}

//move the friend
function moveFriend(friend) {
    friend.x += friend.velocity.x;
    friend.y += friend.velocity.y;

    //if the friend is on the left side of the mouse, move towards it having its x value increase
    if (friend.x < mouseX) {
        friend.velocity.x = friendSpeed;
        //if the friend is on the right side of the mouse, move towards it having its x value decrease
    } else if (friend.x > mouseX) {
        friend.velocity.x = -friendSpeed;
    }

    //if the mouse is below the friend, have the friend follow it with its y value increasing
    if (friend.y < mouseY) {
        friend.velocity.y = friendSpeed;
        //if the mouse is above the friend, have the friend follow it with its y value decreasing
    } else if (friend.y > mouseY) {
        friend.velocity.y = -friendSpeed;
    }




}



function drawText() { //Function to draw the end game text
    fill(0);
    textSize(25); // set the size before drawing the text
    text("you got eaten :(", width / 2, height / 2);
}



function draw() {
    cursor('assets/images/smol-fish.png'); //make the cursor a fish
    background(173, 216, 230);
    drawScore();

    if ((mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height)) {
        drawCheater()
    }

    for (let friend of friends) {
        moveFriend(friend);
        drawFriend(friend);

        let d = dist(friend.x, friend.y, mouseX, mouseY); //check if the cursor and the friend overlap
        if (d < friend.size / 2) {
            cursor('assets/images/dead_fish.png'); //make the cursor fish have a bite taken out
            drawText(); //draw the end game text first, so it shows even if the sound fails
            noLoop();
            // only play the chomp if the sound actually loaded, so a missing file can't crash the game
            if (chompSound && chompSound.isLoaded()) {
                chompSound.play();
            }
        }

    }
}


function mousePressed() { //Make a new friend when the mouse is pressed, increase the speed of the friends and increase the score
    const newFriend = makeFriend();
    friends.push(newFriend);
    friendSpeed += 0.2; //increase the speed by 0.2 each time a friend is made
    scoreValue += 50; //add 50 to the score each time a friend is made
    // only meow if the sound actually loaded
    if (meowSound && meowSound.isLoaded()) {
        meowSound.play(); //meow!
    }
}
