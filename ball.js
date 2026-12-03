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

const hasLeftScreen = function (ball) {
  return ball.x + ball.width <= 0 || ball.x >= r.GetScreenWidth();
};

const overLap = (start1, end1, start2, end2) => {
  return !(end1 < start2 || end2 < start1);
};

const hasHitPaddle = (rec1, rec2) => {
  return (
    overLap(rec1.x, rec1.x + rec1.width, rec2.x, rec2.x + rec2.width) &&
    overLap(rec1.y, rec1.y + rec1.height, rec2.y, rec2.y + rec2.height)
  );
};

const update = function (ball, dt, leftPaddle, rightPaddle) {
  if (hasHitPaddle(ball, rightPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
    ball.velocity.y += rightPaddle.currentVelocity;
  }

  if (hasHitPaddle(ball, leftPaddle)) {
    ball.velocity.x = -1 * ball.velocity.x;
    ball.velocity.y += leftPaddle.currentVelocity;
  }

  if (ball.y >= r.GetScreenHeight() || ball.y + ball.width <= 0) {
    ball.velocity.y = -ball.velocity.y;
  }

  if (hasLeftScreen(ball)) {
    return create();
  }

  ball.x += dt * ball.velocity.x;
  ball.y += dt * ball.velocity.y;

  return ball;
};

const draw = function (ball) {
  r.DrawRectangleRec(ball, ball.color);
};

module.exports = { create, update, draw };
