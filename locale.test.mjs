import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const han = /\p{Script=Han}/u;
const wasm = await readFile(new URL("./earth.wasm", import.meta.url));
const { instance: { exports: engine } } = await WebAssembly.instantiate(wasm);

function mockTextContext(cjkAdvance = 1) {
  return {
    canvas: [],
    font: "bold 30px sans-serif",
    lineWidth: 4,
    textAlign: "center",
    measureText(value) {
      const size = parseFloat(this.font.match(/([\d.]+)px/)[1]);
      return { width: [...value].reduce((units, char) => units + (han.test(char) ? cjkAdvance : 0.6), 0) * size };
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

  test(`fits translated glyphs to the original layout without dropping below 60% in ${language}`, async () => {
    const { localizeCanvas, localizedDraw } = await import(`./locale.mjs?${language}`);
    const context = mockTextContext();
    const original = context.font;
    const label = "自然图鉴";
    const width = [...label].length * 30;
    const rows = scene(["Play"]).draw.filter(cmd => cmd[0] === 1 && cmd[1] === 187);
    const originalLineWidths = rows.map(cmd => [...cmd[6]].length * 30);
    localizeCanvas(context);
    context.fillText(label, 200, 100);
    context.strokeText(label, 200, 100);
    for (const draw of context.canvas) {
      assert.ok(draw.width <= width || draw.font === "bold 18px sans-serif", JSON.stringify(draw));
      assert.notEqual(draw.font, original);
    }
    assert.equal(context.font, original);
    assert.equal(context.lineWidth, 4);
    context.canvas.length = 0;
    const translated = localizedDraw(rows);
    assert.equal(translated.length, rows.length);
    translated.forEach((cmd, i) => {
      context.fillText(cmd[6], cmd[1], cmd[2]);
      assert.ok(context.canvas[i].width <= originalLineWidths[i] || context.canvas[i].font === "bold 18px sans-serif");
      assert.doesNotMatch(context.canvas[i].value, han);
    });
  });

  test(`ignores narrow missing-CJK glyphs when sizing labels in ${language}`, async () => {
    const { localizeCanvas } = await import(`./locale.mjs?${language}`);
    const context = mockTextContext(0.2);
    assert.equal(context.measureText("首页").width, 12);
    localizeCanvas(context);
    context.fillText("首页", 100, 50);
    context.strokeText({ source: "首页", text: "An intentionally long label" }, 100, 50);
    assert.equal(context.canvas[0].value, language === "vi" ? "Trang chủ" : "Home");
    assert.ok(parseFloat(context.canvas[0].font.match(/([\d.]+)px/)[1]) >= 18);
    assert.equal(context.canvas[1].font, "bold 18px sans-serif");
    assert.equal(context.font, "bold 30px sans-serif");
  });

  test(`paints the localized home logo in ${language} only for the logo sprite`, async () => {
    const { localizeLogo } = await import(`./locale.mjs?${language}`);
    const atlas = JSON.parse(await readFile(new URL("./art/images.json", import.meta.url)));
    const [file, sx, sy, sw, sh] = atlas[2];
    const image = {};
    const rendered = [];
    const untouched = [];
    const context = {
      ...mockTextContext(),
      drawImage(...args) { untouched.push(args); },
      save() {}, restore() {}, translate() {}, scale() {},
      strokeText() {},
      fillText(text) { rendered.push(text); },
      createLinearGradient() { return { addColorStop() {} }; },
    };
    localizeLogo(context, { [file]: image }, atlas[2]);
    const sprite = scene().draw.find(command => command[0] === 2 && command[5] === 2);
    const dest = sprite.slice(1, 5);
    context.drawImage(image, sx, sy, sw, sh, ...dest);
    context.drawImage(image, sx, sy + 1, sw, sh, ...dest);
    context.drawImage({}, sx, sy, sw, sh, ...dest);
    assert.equal(rendered.join(" "), language === "vi" ? "Trái Đất Tí Hon của Tôi" : "My Mini Earth");
    assert.equal(untouched.length, 2);
  });
}
