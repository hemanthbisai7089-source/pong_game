const r = require("raylib");

const create = function () {
  const width = 15;
  return {
    x: r.GetScreenWidth() / 2 - width,
    y: r.GetScreenHeight() / 5,
    width,
    height: 15,
    color: r.GRAY,
    velocity: { x: 5 * 60, y: 0 },
  };
};

const verticallyOverlap = function (paddle, ball) {
  return !(
    ball.y + ball.height < paddle.y || ball.y > paddle.y + paddle.height
  );
};

const horizontallyOverlap = function (paddle, ball) {
  return !(ball.x + ball.width < paddle.x || ball.x > paddle.x + paddle.width);
};

const hasHitPaddle = function (ball, paddle, distance) {
  return distance <= 5 && distance >= 0 && verticallyOverlap(paddle, ball);
};

const hasHitTop = function (ball, paddle, distance) {
  return distance <= 5 && distance >= 0 && horizontallyOverlap(paddle, ball);
};

const hasHitDown = function (ball, paddle, distance) {
  return distance <= 5 && distance >= 0 && horizontallyOverlap(paddle, ball);
};

const hasLeftScreen = function (ball) {
  return ball.x + ball.width <= 0 || ball.x >= r.GetScreenWidth();
};

const overLap = (start1, end1, start2, end2) => {
  return !(end1 < start2 || end2 < start1);
};

const checkCollision = (rec1, rec2) => {
  return (
    overLap(rec1.x, rec1.x + rec1.width, rec2.x, rec2.x + rec2.width) &&
    overLap(rec1.y, rec1.y + rec1.height, rec2.y, rec2.y + rec2.height)
  );
};

const update = function (balls, dt, leftPaddle, rightPaddle) {
  const [ball] = balls;

  if (checkCollision(ball, rightPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
    ball.velocity.y = rightPaddle.currentVelocity;
  }
  if (checkCollision(ball, leftPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
    ball.velocity.y = leftPaddle.currentVelocity;
  }

  if (ball.y >= r.GetScreenHeight() || ball.y + ball.width <= 0) {
    ball.velocity.y = -ball.velocity.y;
  }

  if (hasLeftScreen(ball)) {
    balls.pop();
    balls.push(create());
  }
  ball.x += dt * ball.velocity.x;
  ball.y += dt * ball.velocity.y;

  return balls;
};

const draw = function ([ball]) {
  r.DrawRectangleRec(ball, ball.color);
};

module.exports = { create, update, draw };
