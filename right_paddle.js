const r = require("raylib");

const create = function () {
  const width = 15;
  return {
    x: r.GetScreenWidth() - (width + 20),
    y: 20,
    width: 15,
    height: 60,
    color: r.GRAY,
    velocity: { x: 0, y: 5 * 60 },
  };
};

const update = function (paddle, dt) {
  if (
    r.IsKeyDown(r.KEY_DOWN) &&
    paddle.y + paddle.height < r.GetScreenHeight()
  ) {
    paddle.y += paddle.velocity.y * dt;
  }
  if (r.IsKeyDown(r.KEY_UP) && paddle.y > 0) {
    paddle.y -= paddle.velocity.y * dt;
  }
  return paddle;
};

const draw = function (paddle) {
  r.DrawRectangleRec(paddle, paddle.color);
};

module.exports = { create, update, draw };
