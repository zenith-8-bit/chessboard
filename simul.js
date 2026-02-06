//run using p5 js web editor
let L1 = 150; // Increased length to reach the far storage zones
let L2 = 130; 
let s = 40;   // Size of a single square in pixels
let boardSize = s * 8;
let gap = boardSize * 0.1;

function setup() {
  createCanvas(600, 800);
}

function draw() {
  background(220);
  translate(width / 2, height / 2); // Origin at board center

  drawChessLayout();

  // Mouse coordinates relative to center
  let targetX = mouseX - width / 2;
  let targetY = mouseY - height / 2;
  
  solveIK(targetX, targetY);
}

function solveIK(x, y) {
  let distSq = x*x + y*y;
  let r = sqrt(distSq);

  // Soft constraint to prevent math errors if target is out of reach
  if (r > (L1 + L2)) {
    let angle = atan2(y, x);
    x = cos(angle) * (L1 + L2 - 0.1);
    y = sin(angle) * (L1 + L2 - 0.1);
    distSq = x*x + y*y;
  }

  // Law of Cosines
  let cosAngle2 = (distSq - L1*L1 - L2*L2) / (2 * L1 * L2);
  let theta2 = acos(constrain(cosAngle2, -1, 1));
  let theta1 = atan2(y, x) - atan2(L2 * sin(theta2), L1 + L2 * cos(theta2));

  // Draw Arm
  strokeWeight(10);
  stroke(40);
  let x1 = L1 * cos(theta1);
  let y1 = L1 * sin(theta1);
  line(0, 0, x1, y1); // Link 1
  
  stroke(70, 130, 230);
  let x2 = x1 + L2 * cos(theta1 + theta2);
  let y2 = y1 + L2 * sin(theta1 + theta2);
  line(x1, y1, x2, y2); // Link 2

  // Visual joints
  fill(255, 0, 0); noStroke();
  circle(0, 0, 15);    // Motor 1 (Center)
  fill(255); circle(x1, y1, 10); // Motor 2 (Elbow)
  fill(0, 255, 0); circle(x2, y2, 8); // Magnet (End)
}

function drawChessLayout() {
  rectMode(CENTER);
  noFill();
  stroke(0);
  strokeWeight(1);

  // 1. Main 8x8 Board
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let x = -3.5 * s + i * s;
      let y = -3.5 * s + j * s;
      rect(x, y, s, s);
    }
  }

  // 2. Storage Zones (2x8)
  fill(0, 0, 0, 20);
  let storageOffset = (boardSize / 2) + gap + s; // Center of the 2x8 block
  
  // Top Storage
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 2; j++) {
      rect(-3.5 * s + i * s, -storageOffset + (j * s), s, s);
    }
  }
  
  // Bottom Storage
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 2; j++) {
      rect(-3.5 * s + i * s, storageOffset - (j * s), s, s);
    }
  }
}
