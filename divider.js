const r = require("raylib");

const create = function () {
  const width = 15;
  return {
    x: r.GetScreenWidth() / 2 - width,
    y: 0,
    width,
    height: r.GetScreenHeight(),
    color: r.WHITE,
  };
};

const draw = function (divider) {
  r.DrawRectangleRec(divider, divider.color);
};

module.exports = { create, draw };
