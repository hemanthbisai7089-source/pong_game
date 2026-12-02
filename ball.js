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
  return (
    ball.x + ball.width <= 0 ||
    ball.x >= r.GetScreenWidth() ||
    ball.y >= r.GetScreenHeight() ||
    ball.y + ball.width <= 0
  );
};

const update = function (balls, dt, leftPaddle, rightPaddle) {
  const [ball] = balls;
  const distanceFromLeftPaddle = leftPaddle.x + leftPaddle.width - ball.x;
  const distanceFromRightPaddle = ball.x + ball.width - rightPaddle.x;
  const distanceFromLeftPaddleToTop = ball.y + ball.height - leftPaddle.y;
  const distanceFromRightPaddleToTop = ball.y + ball.height - rightPaddle.y;
  const distanceFromLeftPaddleToDown =
    leftPaddle.y + leftPaddle.height - ball.y;
  const distanceFromRightPaddleToDown =
    rightPaddle.y + rightPaddle.height - ball.y;

  if (hasHitPaddle(ball, rightPaddle, distanceFromRightPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
    ball.velocity.y = rightPaddle.currentVelocity;
  }

  if (hasHitPaddle(ball, leftPaddle, distanceFromLeftPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
    ball.velocity.y = leftPaddle.currentVelocity;
  }

  if (
    hasHitTop(ball, leftPaddle, distanceFromLeftPaddleToTop) ||
    hasHitTop(ball, rightPaddle, distanceFromRightPaddleToTop)
  ) {
    ball.velocity.y = -1 * ball.velocity.x;
  }

  if (
    hasHitDown(ball, leftPaddle, distanceFromLeftPaddleToDown) ||
    hasHitDown(ball, rightPaddle, distanceFromRightPaddleToDown)
  ) {
    ball.velocity.y = ball.velocity.x;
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
