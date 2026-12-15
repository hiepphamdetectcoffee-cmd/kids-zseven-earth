import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const han = /\p{Script=Han}/u;
const wasm = await readFile(new URL("./earth.wasm", import.meta.url));
const { instance: { exports: engine } } = await WebAssembly.instantiate(wasm);

function mockTextContext() {
  return {
    canvas: [],
    font: "bold 30px sans-serif",
    lineWidth: 4,
    textAlign: "center",
    measureText(value) {
      const size = parseFloat(this.font.match(/([\d.]+)px/)[1]);
      return { width: [...value].reduce((units, char) => units + (han.test(char) ? 1 : 0.6), 0) * size };
    },
    fillText(value) {
      this.canvas.push({ value, font: this.font, lineWidth: this.lineWidth, width: this.measureText(value).width });
      return value;
    },
    strokeText(value) {
      return this.fillText(value);
    },
  };
}

function scene(actions = [], save = "") {
  const encoded = new TextEncoder().encode(save);
  const ptr = engine.me_alloc(encoded.length);
  new Uint8Array(engine.memory.buffer, ptr, encoded.length).set(encoded);
  const session = engine.me_new(ptr, encoded.length, 42);
  engine.me_free(ptr, encoded.length);
  let controls = [];
  function frame() {
    const start = engine.me_frame(session, 0, 0);
    const snapshot = JSON.parse(new TextDecoder().decode(new Uint8Array(engine.memory.buffer, start, engine.me_len(session))));
    controls = snapshot.controls ?? controls;
    return snapshot;
  }
  try {
    for (const key of actions) {
      frame();
      const control = controls.find(button => button.key === key);
      assert.ok(control, `Missing engine control ${key}`);
      const [x, y, w, h] = control.rect;
      engine.me_touch(session, 0, x + w / 2, y + h / 2);
      engine.me_touch(session, 2, x + w / 2, y + h / 2);
    }
    return frame();
  } finally {
    engine.me_drop(session);
  }
}

for (const language of ["vi", "en"]) {
  test(`localizes controls and painted text in ${language}`, async () => {
    globalThis.localStorage = { getItem: () => language };
    const { localizeCanvas, localizedDraw, translate } = await import(`./locale.mjs?${language}`);
    const save = JSON.stringify({
      plants: Array(7).fill("Empty"), water: 3, showers: 1, night: false,
      discoveries: 4095, planted: false, effects: true, music: true, voice: true, muted: false,
    });
    const sunHint = scene(["Play", "Cloud", "Plant(0)", "Plant(0)"]);
    assert.equal(sunHint.guide?.join(""), "小树喝过水了，再晒晒太阳吧！");
    const frames = [
      scene(), scene(["Play"]), scene(["Play", "Cloud"]), scene(["Play", "DayNight"]),
      scene(["Play", "Tool(Tree)"]), sunHint, scene(["Wishes"]), scene(["Settings"]),
      scene(["Settings", "Reset"]), scene(["Book"]),
      ...Array.from({ length: 12 }, (_, i) => scene(["Book", `Card(${i})`], save)),
    ];
    const context = localizeCanvas({
      fillText: value => value,
      strokeText: value => value,
      measureText: value => value,
    });
    const play = language === "vi" ? "Bắt đầu" : "Play";
    for (const method of ["fillText", "strokeText", "measureText"]) {
      assert.equal(context[method]("开始创造"), play);
    }
    for (const frame of frames) {
      for (const command of localizedDraw(frame.draw)) {
        if (command[0] === 1) assert.doesNotMatch(context.fillText(command[6]), han, `${frame.page}: ${command[6]}`);
      }
      for (const control of frame.controls ?? []) {
        assert.doesNotMatch(translate(control.label), han, `${frame.page}: ${control.label}`);
      }
      if (frame.guide) assert.doesNotMatch(translate(frame.guide.join("")), han);
    }
  });

  test(`fits translated glyphs within native label bounds in ${language}`, async () => {
    const { localizeCanvas, localizedDraw } = await import(`./locale.mjs?${language}`);
    const context = mockTextContext();
    const original = context.font;
    const label = "自然图鉴";
    const width = context.measureText(label).width;
    const rows = scene(["Play"]).draw.filter(cmd => cmd[0] === 1 && cmd[1] === 187);
    const originalLineWidths = rows.map(cmd => context.measureText(cmd[6]).width);
    localizeCanvas(context);
    context.fillText(label, 200, 100);
    context.strokeText(label, 200, 100);
    for (const draw of context.canvas) {
      assert.ok(draw.width <= width, JSON.stringify(draw));
      assert.notEqual(draw.font, original);
    }
    assert.equal(context.font, original);
    assert.equal(context.lineWidth, 4);
    context.canvas.length = 0;
    const translated = localizedDraw(rows);
    assert.equal(translated.length, rows.length);
    translated.forEach((cmd, i) => {
      context.fillText(cmd[6], cmd[1], cmd[2]);
      assert.ok(context.canvas[i].width <= originalLineWidths[i]);
      assert.doesNotMatch(context.canvas[i].value, han);
    });
  });
}
