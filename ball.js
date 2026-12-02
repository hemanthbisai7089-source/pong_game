const r = require("raylib");

const create = function () {
  const width = 15;
  return {
    x: r.GetScreenWidth() / 2 - width,
    y: 15,
    width,
    height: 15,
    color: r.GRAY,
    velocity: { x: 2 * 60, y: 0 },
  };
};

const verticallyOverlap = function (paddle, ball) {
  return !(
    ball.y + ball.height < paddle.y || ball.y > paddle.y + paddle.height
  );
};

const hasHitPaddle = function (ball, leftpaddle, rightPaddle) {
  const distanceFromLeftPaddle = leftpaddle.x + leftpaddle.width - ball.x;
  return (
    (distanceFromLeftPaddle <= 1 &&
      distanceFromLeftPaddle >= 0 &&
      verticallyOverlap(leftpaddle, ball)) ||
    (ball.x + ball.width >= rightPaddle.x &&
      verticallyOverlap(rightPaddle, ball))
  );
};

const hasLeftScreen = function (ball) {
  return ball.x + ball.width <= 0 || ball.x >= r.GetScreenWidth();
};

const update = function (balls, dt, leftPaddle, rightPaddle) {
  const [ball] = balls;
  if (hasHitPaddle(ball, leftPaddle, rightPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
  }
  if (hasLeftScreen(ball)) {
    balls.pop();
    balls.push(create());
  }
  ball.x += dt * ball.velocity.x;

  return balls;
};

const draw = function ([ball]) {
  r.DrawRectangleRec(ball, ball.color);
};

module.exports = { create, update, draw };
