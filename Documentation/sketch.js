// 배경: 천천히 떠오르며 깜빡이는 먼지빛 (p5.js)
const COUNT = 60; // 빛 개수
const SPEED = 0.15; // 떠오르는 속도
let dots = [];
let star = null; // 별똥별

function setup() {
  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("canvas-container");
  noStroke();
  for (let i = 0; i < COUNT; i++) {
    dots.push({
      x: random(width),
      y: random(height),
      size: random(1, 3.5),
      phase: random(TWO_PI),
    });
  }
}

function draw() {
  clear();
  for (const d of dots) {
    d.y -= SPEED;
    if (d.y < 0) {
      d.y = height;
      d.x = random(width);
    }
    fill(233, 227, 216, 70 + 50 * sin(frameCount * 0.015 + d.phase));
    circle(d.x, d.y, d.size);
  }
  drawShootingStar();
}

// 가끔 지나가는 별똥별
function drawShootingStar() {
  // 숫자를 키우면 더 자주 나타남 (0.003 = 약 6초에 한 번)
  if (!star && random() < 0.01) {
    star = { x: random(width * 0.3, width), y: random(height * 0.4), life: 60 };
  }
  if (!star) return;

  stroke(244, 220, 166, star.life * 3);
  strokeWeight(1.5);
  line(star.x, star.y, star.x + 40, star.y - 20);
  noStroke();

  star.x -= 6;
  star.y += 3;
  star.life--;
  if (star.life <= 0) star = null;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
