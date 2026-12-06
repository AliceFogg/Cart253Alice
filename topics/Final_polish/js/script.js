/**
 * Friends!!
 * Alice Fogg
 * 
 * dont let them get too close!
 */

"use strict";



// create the array
let friends = [];

let fontName = "Arial"; // Font for the text

let friendSpeed = 1; // Speed at which friends move towards the mouse

let scoreValue = 0; //establish a score variable

localStorage.setItem('CatGame-high-score', 'highScore');


let highScore = (localStorage.getItem('CatGame-high-score')) || 0;


let meowSound;

let chompSound;

function preload() {
    chompSoundSound = loadSound("assets/sounds/chomp.mp3"); // Load the chomp sound effect
}


function preload() {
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
    textSize(14)
}

function drawScore() {
    fill(0);
    text("Score: " + scoreValue, 40, 20); // Display the score at the top left corner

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

//how to draw a friend, with eyes in a constant spot relative to the friend 
function drawFriend(friend) {

    fill(0);
    circle(friend.x, friend.y, friend.size);
    fill(255);
    circle(friend.x - 7, friend.y - 5, 5);
    circle(friend.x + 7, friend.y - 5, 5);
    triangle(friend.x, friend.y - 30, friend.x - 80, friend.y - 120, friend.x - 60, friend.y - 20);

}

//move the friend
function moveFriend(friend) {
    friend.x += friend.velocity.x
    friend.y += friend.velocity.y

    //if the friend is on the left side of the mouse, move towards it having its x value increase by 1
    if (friend.x < mouseX) {
        friend.velocity.x = friendSpeed

        //if the friend is on the right side of the mouse, move towards it having its x value decrease by 1
    } else if (friend.x > mouseX) {
        friend.velocity.x = -friendSpeed
    }

    //if the mouses y value is higher than the friend, have the friend follow it with its y value increasing
    if (friend.y < mouseY) {
        friend.velocity.y = friendSpeed        //if the mouses y value is lower than the friend, have the friend follow it with its y value decreasing
    } else if (friend.y > mouseY) {
        friend.velocity.y = -friendSpeed



    }
}


function drawText() { //Function to draw the end game text
    fill(0);
    text("you got eaten :(", width / 2, height / 2);
    fontsize(45);
}


function draw() {

    cursor('assets/images/smol-fish.png'); //make the cursor a fish
    background(173, 216, 230);
    drawScore();

    for (let friend of friends) {
        moveFriend(friend);
        drawFriend(friend);


        let d = dist(friend.x, friend.y, mouseX, mouseY); //function for determining if overlap between the cursor and the friends is occurring
        if (d < friend.size / 2) {
            cursor('assets/images/dead_fish.png'); //make the cursor fish have a bite taken out
            chompSound.play();
            drawText(); //if it is, draw the end game text
            noLoop();

        }
    }
}


function mousePressed() { //Make a new friend when the mouse is pressed, increase the speed of the friends and increase the score
    const newFriend = makeFriend();
    friends.push(newFriend);
    friendSpeed += 0.2; //increase the speed by 0.2 each time a friend is made
    scoreValue += 50; //add 50 to the score each time a friend is made 
    meowSound.play(); //meow!

}

