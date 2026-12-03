const r = require("raylib");

const create = function () {
  return {
    x: 20,
    y: 20,
    width: 15,
    height: 60,
    color: r.GRAY,
    velocity: 5 * 60,
    currentVelocity: 0,
  };
};

const update = function (paddle, dt) {
  if (r.IsKeyDown(r.KEY_S) && paddle.y + paddle.height < r.GetScreenHeight()) {
    paddle.currentVelocity = paddle.velocity;
  } else if (r.IsKeyDown(r.KEY_W) && paddle.y > 0) {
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
