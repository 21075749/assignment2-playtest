let scene = 0;
// 0 = Start
// 1 = Instructions
// 2 = Wake Animation
// 3 = Bedroom
// 4 = Bedroom Pause / "Let's make the bed"
// 5 = Bed-making stage

let blinkAlpha = 255;
let blinking = false;
let bedroomImg, titleImg;

// ------------------ Bed-making stage variables ------------------
let bedImages = [];
let bedStep = 0;
let maxBedSteps = 4; // cleanbed1 -> cleanbed4
let bedCompleted = false;

let pauseStartTime = 0;
let pauseDuration = 1500; // 1.5s

function preload() {
  bedroomImg = loadImage("bedroom1.jpg");
  titleImg = loadImage("title.png");

  // load bed-making images
  for (let i = 1; i <= 4; i++) {
    bedImages.push(loadImage(`cleanbed${i}.jpg`));
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  switch (scene) {
    case 0:
      drawStartScreen();
      break;
    case 1:
      drawInstructions();
      break;
    case 2:
      drawWakeAnimation();
      break;
    case 3:
      drawBedroom();
      break;
    case 4:
      drawBedIntro();
      break;
    case 5:
      drawBedMakingStage();
      break;
  }
}

/* ------------------ START SCREEN ------------------ */
function drawStartScreen() {
  background(255);

  if (titleImg) {
    imageMode(CENTER);
    let imgWidth = width * 0.33;
    let imgHeight = titleImg.height * (imgWidth / titleImg.width);
    image(titleImg, width / 2, height / 2 - 100, imgWidth, imgHeight);
  }

  // Start button hover effect
  if (
    mouseX > width / 2 - 150 &&
    mouseX < width / 2 + 150 &&
    mouseY > height / 1.5 - 35 &&
    mouseY < height / 1.5 + 35
  ) {
    fill(255, 182, 193); // light pink hover
  } else fill(60);
  rect(width / 2, height / 1.5, 300, 70, 15);
  fill(255);
  textSize(28);
  text("START", width / 2, height / 1.5);

  // Instructions button hover effect
  if (
    mouseX > width / 2 - 150 &&
    mouseX < width / 2 + 150 &&
    mouseY > height - 110 &&
    mouseY < height - 50
  ) {
    fill(255, 182, 193);
  } else fill(60);
  rect(width / 2, height - 80, 300, 60, 15);
  fill(255);
  textSize(22);
  text("INSTRUCTIONS", width / 2, height - 80);
}

/* ------------------ INSTRUCTIONS SCREEN ------------------ */
function drawInstructions() {
  background(30);

  fill(255);
  textSize(width * 0.04);
  text("Instructions", width / 2, 100);

  textSize(width * 0.025);
  text(
    "Use WASD to move your character.\nPress SPACE to interact.\nAdapt to changing controls!\nComplete your morning tasks before time runs out.",
    width / 2,
    height / 2,
  );

  // Back button hover
  if (
    mouseX > width / 2 - 75 &&
    mouseX < width / 2 + 75 &&
    mouseY > height - 125 &&
    mouseY < height - 75
  ) {
    fill(255, 182, 193);
  } else fill(60);
  rect(width / 2, height - 100, 150, 50, 12);
  fill(255);
  textSize(20);
  text("BACK", width / 2, height - 100);
}

/* ------------------ WAKE ANIMATION ------------------ */
function drawWakeAnimation() {
  background(255);

  if (bedroomImg) {
    imageMode(CENTER);
    let imgWidth = width * 0.8;
    let imgHeight = bedroomImg.height * (imgWidth / bedroomImg.width);
    image(bedroomImg, width / 2, height / 2, imgWidth, imgHeight);
  }

  if (blinking) {
    blinkAlpha -= 6;
    if (blinkAlpha <= 0) {
      blinking = false;
      scene = 4;
      pauseStartTime = 0;
    }
  }

  fill(255, blinkAlpha);
  rectMode(CORNER);
  rect(0, 0, width, height);
}

/* ------------------ BEDROOM SCREEN ------------------ */
function drawBedroom() {
  background(255);

  if (bedroomImg) {
    imageMode(CENTER);
    let imgWidth = width * 0.8;
    let imgHeight = bedroomImg.height * (imgWidth / bedroomImg.width);
    image(bedroomImg, width / 2, height / 2, imgWidth, imgHeight);
  }
}

/* ------------------ BEDROOM PAUSE / "LET'S MAKE THE BED" ------------------ */
function drawBedIntro() {
  background(255);

  if (bedroomImg) {
    imageMode(CENTER);
    let imgWidth = width * 0.8;
    let imgHeight = bedroomImg.height * (imgWidth / bedroomImg.width);
    image(bedroomImg, width / 2, height / 2, imgWidth, imgHeight);
  }

  fill(0);
  textSize(32);
  text("Let's make the bed!", width / 2, height / 2);

  if (pauseStartTime === 0) pauseStartTime = millis();

  if (millis() - pauseStartTime >= pauseDuration) {
    fill(0);
    textSize(24);
    text("Press SPACE or click to start", width / 2, height / 1.85);
  }
}

/* ------------------ BED-MAKING STAGE ------------------ */
function drawBedMakingStage() {
  background(255);

  if (bedImages[bedStep]) {
    imageMode(CENTER);
    let imgWidth = width * 0.7;
    let imgHeight =
      bedImages[bedStep].height * (imgWidth / bedImages[bedStep].width);
    image(bedImages[bedStep], width / 2, height / 2, imgWidth, imgHeight);
  }

  fill(0);
  textSize(28);
  if (!bedCompleted) {
    text("Click or press SPACE to make the bed!", width / 2, 80);
  } else {
    text("Bed completed! Great job!", width / 2, 80);
  }
}

function advanceBed() {
  if (!bedCompleted) {
    if (bedStep < maxBedSteps - 1) {
      bedStep++;
    } else {
      bedCompleted = true;
    }
  }
}

/* ------------------ MOUSE & KEY INTERACTIONS ------------------ */
function mousePressed() {
  if (scene === 0) {
    if (
      mouseX > width / 2 - 150 &&
      mouseX < width / 2 + 150 &&
      mouseY > height / 1.5 - 35 &&
      mouseY < height / 1.5 + 35
    ) {
      scene = 2;
      blinking = true;
      blinkAlpha = 255;
    }
    if (
      mouseX > width / 2 - 150 &&
      mouseX < width / 2 + 150 &&
      mouseY > height - 110 &&
      mouseY < height - 50
    ) {
      scene = 1;
    }
  }

  if (scene === 1) {
    if (
      mouseX > width / 2 - 75 &&
      mouseX < width / 2 + 75 &&
      mouseY > height - 125 &&
      mouseY < height - 75
    ) {
      scene = 0;
    }
  }

  if (scene === 4 && millis() - pauseStartTime >= pauseDuration) {
    scene = 5;
  }

  if (scene === 5) advanceBed();
}

function keyPressed() {
  if (
    scene === 4 &&
    millis() - pauseStartTime >= pauseDuration &&
    key === " "
  ) {
    scene = 5;
  }

  if (scene === 5 && key === " ") advanceBed();
}
