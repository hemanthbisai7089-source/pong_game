const r = require("raylib");
const div = require("./divider");
const rtpd = require("./right_paddle.js");
const ltpd = require("./left_paddle.js");
const bll = require("./ball");

const running = function () {
  return !r.WindowShouldClose();
};

const update = function (world) {
  const { leftPaddle, rightPaddle, balls, dt } = world;
  world.balls = bll.update(balls, dt, leftPaddle, rightPaddle);
  world.leftsider = ltpd.update(leftPaddle, dt);
  world.rightPaddle = rtpd.update(rightPaddle, dt);
};

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  div.draw(world.divider);
  rtpd.draw(world.leftPaddle);
  rtpd.draw(world.rightPaddle);
  bll.draw(world.balls);

  r.EndDrawing();
};

const teardown = function () {
  r.CloseWindow();
};

const setup = function () {
  const WIDTH = 800;
  const HEIGHT = 400;
  const TITTLE = "pong";

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, TITTLE);
  r.SetTargetFPS(120);

  const leftPaddle = ltpd.create();
  const rightPaddle = rtpd.create();
  const divider = div.create();
  const ball = bll.create();
  const balls = [ball];
  return { WIDTH, HEIGHT, TITTLE, leftPaddle, rightPaddle, divider, balls };
};

module.exports = { setup, teardown, running, update, draw };
