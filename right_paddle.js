const r = require("raylib");

const create = function () {
  const width = 15;
  return {
    x: r.GetScreenWidth() - (width + 20),
    y: 20,
    width: 15,
    height: 60,
    color: r.GRAY,
    velocity: 5 * 60,
    currentVelocity: 0,
  };
};

const update = function (paddle, dt) {
  if (
    r.IsKeyDown(r.KEY_DOWN) &&
    paddle.y + paddle.height < r.GetScreenHeight()
  ) {
    // paddle.y += paddle.velocity.y * dt;
    paddle.currentVelocity = paddle.velocity;
  } else if (r.IsKeyDown(r.KEY_UP) && paddle.y > 0) {
    // paddle.y -= paddle.velocity.y * dt;
    paddle.currentVelocity = -paddle.velocity;
  } else {
    paddle.currentVelocity = 0;
  }
  paddle.y += paddle.currentVelocity * dt;
  return paddle;
};

const draw = function (paddle) {
  r.DrawRectangleRec(paddle, paddle.color);
};

module.exports = { create, update, draw };
