const { GetFrameTime } = require("raylib");
const sketch = require("./sketch.js");

const loop = function (world) {
  while (sketch.running()) {
    world.dt = GetFrameTime();
    sketch.update(world);
    sketch.draw(world);
  }
};

const main = function () {
  const world = sketch.setup();
  loop(world);
  sketch.teardown();
};

main();
