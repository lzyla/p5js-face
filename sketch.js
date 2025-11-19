// p5.js Face Tracking with Facial Landmarks
// Tracks facial markers: eyes, nose, mouth, face contours

let video;
let faceMesh;
let faces = [];
let options = { maxFaces: 1, refineLandmarks: true, flipHorizontal: false };

function setup() {
  createCanvas(640, 480);

  // Create video capture
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  // Load FaceMesh model
  faceMesh = ml5.faceMesh(video, options, modelLoaded);
  faceMesh.on('face', gotFaces);
}

function modelLoaded() {
  console.log('FaceMesh model loaded!');
}

function gotFaces(results) {
  faces = results;
}

function draw() {
  background(220);

  // Draw video feed
  push();
  translate(width, 0);
  scale(-1, 1);
  image(video, 0, 0, width, height);
  pop();

  // Draw facial landmarks
  if (faces.length > 0) {
    drawFacialLandmarks(faces[0]);
  }

  // Display instructions
  displayInfo();
}

function drawFacialLandmarks(face) {
  let keypoints = face.keypoints;

  // Define key facial features indices (FaceMesh model indices)
  // Face contour (jawline)
  let faceContour = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];

  // Left eye
  let leftEye = [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7];

  // Right eye
  let rightEye = [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249];

  // Nose
  let nose = [1, 2, 98, 327, 294, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132];

  // Lips outer
  let lipsOuter = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];

  // Lips inner
  let lipsInner = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];

  // Left eyebrow
  let leftEyebrow = [46, 53, 52, 65, 55, 70, 63, 105, 66, 107];

  // Right eyebrow
  let rightEyebrow = [276, 283, 282, 295, 285, 300, 293, 334, 296, 336];

  // Draw face contour
  stroke(0, 255, 0);
  strokeWeight(2);
  noFill();
  beginShape();
  for (let i of faceContour) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape(CLOSE);

  // Draw left eye
  stroke(0, 100, 255);
  strokeWeight(2);
  beginShape();
  for (let i of leftEye) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape(CLOSE);

  // Draw right eye
  beginShape();
  for (let i of rightEye) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape(CLOSE);

  // Draw eyebrows
  stroke(139, 69, 19);
  strokeWeight(3);
  noFill();
  beginShape();
  for (let i of leftEyebrow) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape();

  beginShape();
  for (let i of rightEyebrow) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape();

  // Draw nose
  stroke(255, 200, 0);
  strokeWeight(2);
  noFill();
  // Nose bridge
  line(width - keypoints[6].x, keypoints[6].y, width - keypoints[168].x, keypoints[168].y);
  // Nose tip
  ellipse(width - keypoints[1].x, keypoints[1].y, 8, 8);
  // Nostrils
  ellipse(width - keypoints[98].x, keypoints[98].y, 6, 6);
  ellipse(width - keypoints[327].x, keypoints[327].y, 6, 6);

  // Draw lips
  stroke(255, 0, 100);
  strokeWeight(2);
  noFill();
  beginShape();
  for (let i of lipsOuter) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape(CLOSE);

  beginShape();
  for (let i of lipsInner) {
    if (keypoints[i]) {
      vertex(width - keypoints[i].x, keypoints[i].y);
    }
  }
  endShape(CLOSE);

  // Draw key points
  fill(255, 0, 0);
  noStroke();

  // Eye centers
  let leftEyeCenter = keypoints[468]; // Left iris center
  let rightEyeCenter = keypoints[473]; // Right iris center

  if (leftEyeCenter) {
    ellipse(width - leftEyeCenter.x, leftEyeCenter.y, 6, 6);
  }
  if (rightEyeCenter) {
    ellipse(width - rightEyeCenter.x, rightEyeCenter.y, 6, 6);
  }

  // Nose tip
  if (keypoints[1]) {
    ellipse(width - keypoints[1].x, keypoints[1].y, 6, 6);
  }

  // Mouth center
  if (keypoints[13]) {
    ellipse(width - keypoints[13].x, keypoints[13].y, 6, 6);
  }

  // Calculate and display head movements
  displayHeadMovement(face);

  // Detect and display eye blink
  detectEyeBlink(face);
}

function displayHeadMovement(face) {
  let keypoints = face.keypoints;

  // Use nose tip as reference for head position
  let noseTip = keypoints[1];

  if (noseTip) {
    let centerX = width / 2;
    let centerY = height / 2;

    let offsetX = (width - noseTip.x) - centerX;
    let offsetY = noseTip.y - centerY;

    // Draw movement indicator
    stroke(255, 255, 0);
    strokeWeight(3);
    line(centerX, centerY, centerX + offsetX, centerY + offsetY);

    fill(255, 255, 0);
    noStroke();
    ellipse(centerX + offsetX, centerY + offsetY, 10, 10);

    // Display text info
    fill(255);
    noStroke();
    textSize(14);
    textAlign(LEFT);

    let direction = '';
    if (Math.abs(offsetX) > 50) {
      direction = offsetX > 0 ? 'RIGHT' : 'LEFT';
    }
    if (Math.abs(offsetY) > 50) {
      direction += (direction ? ' & ' : '') + (offsetY > 0 ? 'DOWN' : 'UP');
    }

    if (direction) {
      text('Head: ' + direction, 10, height - 30);
    }
  }
}

function detectEyeBlink(face) {
  let keypoints = face.keypoints;

  // Calculate eye aspect ratio (EAR) for blink detection
  // Left eye
  let leftEyeTop = keypoints[159];
  let leftEyeBottom = keypoints[145];
  let leftEyeLeft = keypoints[33];
  let leftEyeRight = keypoints[133];

  // Right eye
  let rightEyeTop = keypoints[386];
  let rightEyeBottom = keypoints[374];
  let rightEyeLeft = keypoints[362];
  let rightEyeRight = keypoints[263];

  if (leftEyeTop && leftEyeBottom && leftEyeLeft && leftEyeRight &&
      rightEyeTop && rightEyeBottom && rightEyeLeft && rightEyeRight) {

    let leftEyeHeight = dist(leftEyeTop.x, leftEyeTop.y, leftEyeBottom.x, leftEyeBottom.y);
    let leftEyeWidth = dist(leftEyeLeft.x, leftEyeLeft.y, leftEyeRight.x, leftEyeRight.y);
    let leftEAR = leftEyeHeight / leftEyeWidth;

    let rightEyeHeight = dist(rightEyeTop.x, rightEyeTop.y, rightEyeBottom.x, rightEyeBottom.y);
    let rightEyeWidth = dist(rightEyeLeft.x, rightEyeLeft.y, rightEyeRight.x, rightEyeRight.y);
    let rightEAR = rightEyeHeight / rightEyeWidth;

    let avgEAR = (leftEAR + rightEAR) / 2;

    // Display blink status
    fill(255);
    noStroke();
    textSize(14);
    textAlign(LEFT);

    if (avgEAR < 0.2) {
      text('Eyes: CLOSED', 10, height - 10);
    } else {
      text('Eyes: OPEN (EAR: ' + avgEAR.toFixed(2) + ')', 10, height - 10);
    }
  }
}

function displayInfo() {
  fill(255);
  noStroke();
  textSize(16);
  textAlign(LEFT);
  text('Face Tracking Active', 10, 30);

  if (faces.length === 0) {
    text('No face detected - Please look at the camera', 10, 60);
  } else {
    text('Tracking ' + faces.length + ' face(s)', 10, 60);
    text('Landmarks: ' + faces[0].keypoints.length, 10, 85);
  }

  // Legend
  textSize(12);
  text('Legend:', 10, 120);

  fill(0, 255, 0);
  text('Green: Face contour', 10, 140);

  fill(0, 100, 255);
  text('Blue: Eyes', 10, 160);

  fill(139, 69, 19);
  text('Brown: Eyebrows', 10, 180);

  fill(255, 200, 0);
  text('Yellow: Nose', 10, 200);

  fill(255, 0, 100);
  text('Pink: Mouth', 10, 220);

  fill(255, 0, 0);
  text('Red dots: Key points', 10, 240);

  fill(255, 255, 0);
  text('Yellow line: Head movement', 10, 260);
}
