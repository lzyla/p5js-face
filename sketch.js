// p5.js Face Sketch

function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(220);

  // Face
  fill(255, 220, 177);
  ellipse(200, 200, 200, 220);

  // Eyes
  fill(255);
  ellipse(160, 180, 40, 50);
  ellipse(240, 180, 40, 50);

  // Pupils
  fill(50);
  let eyeOffsetX = map(mouseX, 0, width, -5, 5);
  let eyeOffsetY = map(mouseY, 0, height, -5, 5);
  ellipse(160 + eyeOffsetX, 180 + eyeOffsetY, 15, 15);
  ellipse(240 + eyeOffsetX, 180 + eyeOffsetY, 15, 15);

  // Nose
  fill(255, 200, 160);
  triangle(200, 190, 185, 220, 215, 220);

  // Mouth
  fill(200, 100, 100);
  arc(200, 240, 80, 60, 0, PI);

  // Smile line
  fill(255, 220, 177);
  arc(200, 240, 80, 40, 0, PI);
}
