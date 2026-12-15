const catalog = new Map([
  ["我的迷你地球", "Trái Đất tí hon của em", "My Mini Earth"],
  ["地球花园", "Vườn Trái Đất", "Earth Garden"],
  ["游戏设置", "Cài đặt trò chơi", "Game Settings"],
  ["自然图鉴", "Sổ thiên nhiên", "Nature Guide"],
  ["自然发现", "Khám phá thiên nhiên", "Nature Discovery"],
  ["地球心愿", "Điều ước", "Earth Wishes"],
  ["地球小园丁", "Người làm vườn nhí", "Little Earth Gardener"],
  ["重新种植", "Trồng lại", "Start Over"],
  ["浏览器无法保存进度", "Trình duyệt không thể lưu tiến độ", "The browser couldn’t save your progress"],
  ["可以横握设备，或使用浏览器的全屏功能", "Hãy xoay ngang thiết bị hoặc bật chế độ toàn màn hình của trình duyệt.", "Turn your device sideways or use the browser’s full-screen mode."],
  ["退出全屏", "Thoát toàn màn hình", "Exit Full Screen"],
  ["进入全屏", "Toàn màn hình", "Full Screen"],
  ["请通过本地服务器或网站打开", "Hãy mở trò chơi qua máy chủ cục bộ hoặc trang web.", "Open the game from a local server or website."],
  ["小地球没有加载完整，请重试", "Chưa tải xong Trái Đất tí hon. Hãy thử lại.", "Mini Earth couldn’t load. Please try again."],
  ["正在唤醒小地球…", "Đang đánh thức Trái Đất tí hon…", "Waking up Mini Earth…"],
  ["再试一次", "Thử lại", "Try Again"],
  ["请打开 JavaScript，来照顾小地球。", "Hãy bật JavaScript để chăm sóc Trái Đất tí hon.", "Enable JavaScript to look after your little Earth."],
  ["下一场雨，种一片森林！", "Gọi mưa về, trồng cả một cánh rừng!", "Make it rain and grow a forest!"],
  ["开始创造", "Bắt đầu", "Play"],
  ["继续创造", "Chơi tiếp", "Continue"],
  ["回到首页", "Về trang chủ", "Back to Home"],
  ["设置", "Cài đặt", "Settings"],
  ["返回", "Quay lại", "Back"],
  ["听小云朵的提示", "Nghe mây nhỏ gợi ý", "Listen to Little Cloud"],
  ["点小云朵下雨", "Chạm mây để gọi mưa", "Tap the Cloud to Make It Rain"],
  ["关闭声音", "Tắt tiếng", "Mute"],
  ["打开声音", "Bật tiếng", "Unmute"],
  ["背景音乐", "Nhạc nền", "Music"],
  ["游戏音效", "Hiệu ứng âm thanh", "Sound Effects"],
  ["语音引导", "Giọng hướng dẫn", "Voice Guide"],
  ["切换到夜晚", "Chuyển sang ban đêm", "Switch to Night"],
  ["切换到白天", "Chuyển sang ban ngày", "Switch to Day"],
  ["降雨", "Gọi mưa", "Rain"],
  ["种树", "Trồng cây", "Plant Tree"],
  ["阳光", "Nắng", "Sunshine"],
  ["种花", "Trồng hoa", "Plant Flowers"],
  ["吹风", "Thổi gió", "Wind"],
  ["摸摸小地球", "Vuốt ve Trái Đất tí hon", "Pet Mini Earth"],
  ["去试试看", "Thử xem", "Try It"],
  ["听一听", "Nghe", "Listen"],
  ["确认重新种植", "Xác nhận trồng lại", "Confirm Start Over"],
  ["小园丁奖章", "Huy chương", "Gardener Medal"],
  ["再想想", "Để sau", "Not Now"],
  ["12 个自然发现，全部集齐！", "Đã khám phá đủ 12 điều kỳ thú!", "All 12 nature discoveries collected!"],
  ["翻开图鉴", "Mở sổ thiên nhiên", "Open Nature Guide"],
  ["知道啦", "Hiểu rồi", "Got It"],
  ["首页", "Trang chủ", "Home"],
  ["水分", "Độ ẩm", "Water"],
  ["关", "Tắt", "Off"],
  ["开", "Bật", "On"],
  ["第", "Số", "No."],
  ["块草地", "Ô cỏ", "Grass Plot"],
  ["种子住进泥土里啦，", "Hạt giống đã nằm trong đất.", "The seed is in the soil."],
  ["下一场雨吧！", "Gọi mưa nào!", "Let’s make it rain!"],
  ["小树喝过水了，", "Cây non đã uống nước.", "The sapling had a drink."],
  ["再晒晒太阳吧！", "Cho cây tắm nắng thêm nhé!", "Give it a little more sunshine!"],
  ["唤醒小树苗", "Đánh thức cây non", "Wake a Sapling"],
  ["给泥土浇水，种下树苗", "Tưới đất rồi trồng cây non", "Water the soil and plant a sapling"],
  ["给小鸟一个家", "Cho chim một mái nhà", "Give a Bird a Home"],
  ["把一棵树苗养成大树", "Nuôi cây non thành cây lớn", "Grow a sapling into a big tree"],
  ["蜜蜂的花园", "Vườn của ong", "A Bee’s Garden"],
  ["种花，再让花苞开花", "Trồng hoa và giúp nụ nở", "Plant flowers and help them bloom"],
  ["红苹果熟了", "Táo đỏ đã chín", "Ripe Red Apples"],
  ["让蜜蜂帮果树传花粉", "Nhờ ong thụ phấn cho cây", "Let bees pollinate a fruit tree"],
  ["种出小森林", "Trồng một rừng nhỏ", "Grow a Little Forest"],
  ["养大两棵树，让狐狸安家", "Trồng hai cây lớn cho cáo làm nhà", "Grow two trees to give a fox a home"],
  ["草丛里的星星", "Sao trong bụi cỏ", "Stars in the Grass"],
  ["在湿润的草木间寻找萤火虫", "Tìm đom đóm trong đám cỏ ẩm", "Find fireflies among the damp plants"],
  ["小雨滴", "Giọt mưa", "Raindrop"],
  ["小树苗", "Cây non", "Sapling"],
  ["大树", "Cây lớn", "Big Tree"],
  ["小蓝鸟", "Chim xanh", "Bluebird"],
  ["小野花", "Hoa dại", "Wildflower"],
  ["小蜜蜂", "Ong mật", "Honeybee"],
  ["红苹果", "Táo đỏ", "Red Apple"],
  ["蝴蝶", "Bươm bướm", "Butterfly"],
  ["小青蛙", "Ếch con", "Little Frog"],
  ["小白兔", "Thỏ trắng", "White Rabbit"],
  ["小狐狸", "Cáo con", "Little Fox"],
  ["萤火虫", "Đom đóm", "Firefly"],
].map(([zh, vi, en]) => [zh, [vi, en]]));

// The engine draws each paragraph on separate, fixed-position lines.
const paragraphs = [
  ["雨水渗进泥土里，植物的根就能吸到水啦。", "Nước mưa thấm xuống đất để rễ cây hút nước.", "Rain soaks into the soil so plant roots can drink it up."],
  ["树苗喝到水，再晒晒太阳，就会一天天长大。", "Có nước và ánh nắng, cây non lớn lên từng ngày.", "With water and sunshine, a sapling grows a little each day."],
  ["叶子用阳光、水和空气里的二氧化碳，给自己制造养分。", "Lá dùng nắng, nước và khí cacbonic để tạo chất dinh dưỡng.", "Leaves make their food from sunlight, water, and carbon dioxide."],
  ["树枝能托住鸟窝，树叶能为小鸟遮风挡雨。", "Cành đỡ tổ chim; lá che mưa gió cho chim nhỏ.", "Branches hold up nests and leaves shelter birds from wind and rain."],
  ["花苞慢慢打开，露出花瓣。有的花里还藏着甜甜的花蜜。", "Nụ từ từ mở cánh. Một số bông hoa còn giấu mật ngọt bên trong.", "Buds open to show their petals. Some flowers hide sweet nectar inside."],
  ["蜜蜂采蜜时会粘上花粉，再把它带到另一朵花上。", "Khi hút mật, ong mang phấn hoa từ bông này sang bông khác.", "Bees pick up pollen as they sip nectar and carry it to other flowers."],
  ["苹果树开花、授粉后，花的下部慢慢长成苹果。", "Sau khi hoa táo được thụ phấn, phần dưới của hoa lớn dần thành quả.", "After an apple blossom is pollinated, its base slowly grows into an apple."],
  ["蝴蝶把长长的口器伸进花里，就能吸到甜甜的花蜜。", "Bướm dùng chiếc vòi dài để hút mật ngọt trong hoa.", "A butterfly uses its long feeding tube to sip sweet nectar from flowers."],
  ["青蛙喜欢潮湿的地方，雨后常能听见它在水边唱歌。", "Ếch thích nơi ẩm ướt. Sau mưa, ta hay nghe ếch kêu bên bờ nước.", "Frogs like damp places. Listen for them by the water after it rains."],
  ["小兔子爱吃青草，也喜欢躲在草丛里。", "Thỏ thích ăn cỏ non và trốn trong bụi cỏ.", "Rabbits like eating fresh grass and hiding in it, too."],
  ["小树林里有食物，也有能让小狐狸躲藏的地方。", "Rừng nhỏ có thức ăn và chỗ ẩn nấp cho cáo con.", "A little forest gives foxes food and places to hide."],
  ["萤火虫的腹部会发光。天黑了，更容易看见它们。", "Bụng đom đóm phát sáng. Trời tối thì dễ thấy chúng hơn.", "A firefly’s belly glows. You can see it more easily in the dark."],
  ["花园会变回最初的草地，发现过的朋友都会留在图鉴里。", "Vườn sẽ trở lại thành bãi cỏ. Các bạn đã tìm thấy vẫn có trong sổ.", "Your garden will go back to grass. The friends you found will stay in the guide."],
  ["点点小雨云，让泥土喝口水吧！", "Chạm mây mưa, cho đất uống nước nhé!", "Tap the little cloud to give the soil a drink!"],
  ["雨水钻进泥土啦！种一棵小树吧。", "Mưa đã thấm vào đất! Trồng một cây non nào.", "The rain soaked into the soil! Let’s plant a sapling."],
  ["小树喝到水了，让太阳照一照！", "Cây non uống nước rồi. Cho cây tắm nắng nào!", "The sapling had a drink. Now give it some sun!"],
  ["大树长高啦！小鸟有家了。", "Cây lớn cao rồi! Chim có nhà mới.", "The tree grew tall! A bird has a home now."],
  ["种几朵花，邀请小蜜蜂吧！", "Trồng ít hoa để mời ong tới nhé!", "Plant some flowers to invite the bees!"],
  ["花苞喝足了水，晒晒太阳就开啦！", "Nụ đã đủ nước. Có nắng là nụ sẽ nở!", "The buds have water. A little sun will open them up!"],
  ["花开啦！小蜜蜂来采蜜了。", "Hoa nở rồi! Ong đến lấy mật.", "The flowers bloomed! Bees are here for nectar."],
  ["吹一阵风，让种子坐上小伞去旅行！", "Thổi gió cho hạt giống bay xa trên chiếc dù nhỏ!", "Blow the seeds off on their tiny parachutes!"],
  ["种子乘风落地啦，再给它雨水和阳光。", "Hạt theo gió đáp xuống đất. Cho hạt mưa và nắng nhé.", "The seeds landed. Give them some rain and sunshine."],
  ["快看呀！花园里飞来了蝴蝶。", "Nhìn kìa! Bướm đã bay vào vườn.", "Look! A butterfly flew into the garden."],
  ["泥土干了，下一场雨吧！", "Đất khô rồi. Gọi mưa nào!", "The soil is dry. Make it rain!"],
  ["快看树上，结出红苹果啦！", "Nhìn lên cây kìa! Có táo đỏ rồi!", "Look up! The tree grew red apples!"],
  ["再种一棵树，给小狐狸一个家。", "Trồng thêm một cây cho cáo con có nhà.", "Plant another tree to give the little fox a home."],
  ["小树林长起来啦，快找找小狐狸！", "Rừng nhỏ đã mọc lên. Tìm cáo con nào!", "The little forest grew! Can you find the fox?"],
  ["再下一场雨，谁在水边唱歌呢？", "Gọi mưa thêm lần nữa. Ai hát bên bờ nước nhỉ?", "Make it rain again. Who’s singing by the water?"],
  ["呱呱，呱呱！小青蛙跳到水边啦。", "Ộp ộp! Ếch con nhảy ra bờ nước rồi.", "Ribbit, ribbit! A frog hopped to the water."],
  ["点点月亮，看看谁在草丛里发光？", "Chạm mặt trăng xem ai đang tỏa sáng trong cỏ nhé!", "Tap the moon. Who’s glowing in the grass?"],
  ["萤火虫来了，带着小灯笼呢！", "Đom đóm đến rồi, mang theo đèn lồng nhỏ!", "The fireflies are here with their tiny lanterns!"],
  ["大家都到齐了！你是地球小园丁！", "Các bạn đến đủ rồi! Em là người làm vườn nhí!", "Everyone’s here! You’re a Little Earth Gardener!"],
  ["草地满啦，拖来新植物就能换一种。", "Ô cỏ đầy rồi. Kéo cây mới vào để đổi cây nhé.", "The plots are full. Drag in a new plant to swap one."],
  ["先种下花草，风能帮种子旅行。", "Trồng hoa trước, rồi nhờ gió đưa hạt đi xa.", "Plant flowers first, then let the wind carry the seeds."],
  ["太阳出来啦！暖洋洋的。", "Mặt trời lên rồi! Ấm áp quá.", "The sun is out! It’s nice and warm."],
  ["小地球，晚安！听听夜晚的声音。", "Ngủ ngon, Trái Đất tí hon! Lắng nghe màn đêm nhé.", "Good night, Mini Earth! Listen to the night."],
  ["早上好，小地球醒来啦！", "Chào buổi sáng! Trái Đất tí hon đã thức dậy!", "Good morning! Mini Earth is awake!"],
  ["下雨啦！泥土里存下了水。", "Mưa rồi! Đất đã giữ lại nước.", "It’s raining! The soil has stored some water."],
  ["蜜蜂来帮忙了，再晒晒太阳吧！", "Ong đến giúp rồi. Cho cây thêm chút nắng nhé!", "The bees helped out. Let’s give the plants more sunshine!"],
  ["找一块空地，种点喜欢的植物！", "Tìm một ô đất trống và trồng cây em thích!", "Find an empty plot and plant something you like!"],
  ["再种一丛花，给小兔一片花园。", "Trồng thêm một bụi hoa cho thỏ con có vườn.", "Plant more flowers to give the rabbit a garden."],
  ["种子住进泥土里啦，下一场雨吧！", "Hạt giống đã nằm trong đất. Gọi mưa nào!", "The seed is in the soil. Let’s make it rain!"],
  ["蒲公英的小伞，乘着风去旅行啦！", "Những chiếc dù bồ công anh cưỡi gió đi xa!", "The dandelion parachutes are off on the wind!"],
  ["小树喝过水了，再晒晒太阳吧！", "Cây non đã uống nước. Cho cây tắm nắng thêm nhé!", "The sapling had a drink. Give it a little more sunshine!"],
  ["小树喝过水了，点一下工具，或把它拖到草地上。", "Cây non đã uống nước. Chạm hoặc kéo dụng cụ vào ô cỏ.", "The sapling had a drink. Tap a tool or drag it onto a plot."],
];
for (const [source, vi, en] of paragraphs) catalog.set(source, [vi, en]);

const storageKey = "my-mini-earth:language";
const han = /\p{Script=Han}/u;
let language = "vi";
try {
  if (globalThis.localStorage?.getItem(storageKey) === "en") language = "en";
} catch {}

export function translate(source) {
  const exact = catalog.get(source);
  if (exact) return exact[language === "en" ? 1 : 0];
  const plot = /^第(\d+)块草地$/.exec(source);
  if (plot) return language === "en" ? `Grass Plot ${plot[1]}` : `Ô cỏ ${plot[1]}`;
  return source;
}

export function setLocalizedText(element, source) {
  element.dataset.textZh = source;
  element.textContent = translate(source);
}

export function setLocalizedLabel(element, source) {
  element.dataset.labelZh = source;
  element.setAttribute("aria-label", translate(source));
}

export function initLanguage(onChange) {
  const button = document.getElementById("language");
  function update() {
    const english = language === "en";
    document.documentElement.lang = language;
    document.title = `${translate("我的迷你地球")} · Hiep Pham`;
    button.lang = english ? "vi" : "en";
    button.textContent = english ? "VI" : "EN";
    button.setAttribute("aria-label", english ? "Chuyển sang tiếng Việt" : "Switch to English");
    document.querySelectorAll("[data-text-zh]").forEach(el => setLocalizedText(el, el.dataset.textZh));
    document.querySelectorAll("[data-label-zh]").forEach(el => setLocalizedLabel(el, el.dataset.labelZh));
  }
  button.addEventListener("click", () => {
    button.blur();
    language = language === "vi" ? "en" : "vi";
    try { localStorage.setItem(storageKey, language); } catch {}
    update();
    onChange();
  });
  update();
}

export function localizeCanvas(context) {
  const measure = context.measureText;
  const localizedText = label => typeof label === "string" ? translate(label) : label.text;
  const fits = new Map();
  context.measureText = function (label) {
    return measure.call(this, localizedText(label));
  };
  for (const method of ["fillText", "strokeText"]) {
    const original = context[method];
    context[method] = function (label, ...args) {
      const source = typeof label === "string" ? label : label.source;
      const text = localizedText(label);
      const font = this.font;
      const px = /([\d.]+)px/.exec(font);
      if (text === source || !px) return original.call(this, text, ...args);

      const key = JSON.stringify([font, this.textAlign, source, text]);
      let fitted = fits.get(key);
      const lineWidth = this.lineWidth;
      try {
        if (!fitted) {
          const width = value => {
            const m = measure.call(this, value);
            const ink = this.textAlign === "center"
              ? 2 * Math.max(m.actualBoundingBoxLeft ?? 0, m.actualBoundingBoxRight ?? 0)
              : (m.actualBoundingBoxLeft ?? 0) + (m.actualBoundingBoxRight ?? 0);
            return Math.max(m.width, ink);
          };
          const size = Number(px[1]);
          const limit = [...source].length * size;
          const minScale = 0.6;
          let scale = 1;
          for (let i = 0; limit > 0 && scale > minScale && i < 4; i++) {
            const current = width(text);
            if (current <= limit) break;
            const fittedSize = Math.max(size * minScale, Math.floor(size * scale * 0.99 * limit / current * 100) / 100);
            scale = fittedSize / size;
            this.font = font.replace(px[0], `${fittedSize}px`);
          }
          fitted = { font: this.font, scale };
          if (fits.size >= 512) fits.clear();
          fits.set(key, fitted);
        }
        this.font = fitted.font;
        if (method === "strokeText") this.lineWidth *= fitted.scale;
        return original.call(this, text, ...args);
      } finally {
        this.font = font;
        this.lineWidth = lineWidth;
      }
    };
  }
  return context;
}

export function localizedDraw(draw) {
  const result = [];
  for (let i = 0; i < draw.length; i++) {
    const first = draw[i], second = draw[i + 1];
    if (first[0] === 1 && second?.[0] === 1 && first[1] === second[1] &&
        second[2] > first[2] && second[2] - first[2] < 70 &&
        first[3] === second[3] && first[4] === second[4] && han.test(first[6]) && han.test(second[6])) {
      const source = first[6] + second[6];
      const localized = translate(source);
      if (localized !== source) {
        const breaks = [...localized.matchAll(/ /g)].map(match => match.index);
        if (breaks.length) {
          const ratio = first[6].length / source.length;
          const split = breaks.reduce((best, position) =>
            Math.abs(position - localized.length * ratio) < Math.abs(best - localized.length * ratio) ? position : best);
          result.push([...first.slice(0, 6), { source: first[6], text: localized.slice(0, split) }],
            [...second.slice(0, 6), { source: second[6], text: localized.slice(split + 1) }]);
          i++;
          continue;
        }
      }
    }
    result.push(first);
  }
  return result;
}

const logoPalettes = [
  ["#fff09b", "#ffc634", "#ed800d"],
  ["#fffde2", "#fff2cc", "#d8ae73"],
  ["#edff8d", "#9cda2c", "#4da619"],
];

function logoLine(ctx, words, y, size) {
  const font = px => `900 ${px}px "Arial Rounded MT Bold", "DejaVu Sans", sans-serif`;
  const widths = () => words.map(([word]) => ctx.measureText(word).width);
  ctx.font = font(size);
  const gap = 13;
  let advances = widths();
  const total = () => advances.reduce((sum, width) => sum + width, gap * (words.length - 1));
  if (total() > 532) {
    size *= (532 - gap * (words.length - 1)) / (total() - gap * (words.length - 1));
    ctx.font = font(size);
    advances = widths();
  }
  let x = (568 - total()) / 2;
  const parts = words.map(([word, palette], index) => {
    const part = { word, x, palette };
    x += advances[index] + gap;
    return part;
  });
  for (const [color, width, offset] of [["#087f8a", 17, 7], ["#fff5c2", 17, -1], ["#193e2c", 12, 1]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    for (const part of parts) ctx.strokeText(part.word, part.x, y + offset);
  }
  for (const { word, x, palette } of parts) {
    const gradient = ctx.createLinearGradient(0, y - size * 0.48, 0, y + size * 0.4);
    logoPalettes[palette].forEach((color, i) => gradient.addColorStop(i / 2, color));
    ctx.fillStyle = gradient;
    ctx.fillText(word, x, y);
  }
}

function drawLogo(ctx, x, y, width, height, english) {
  ctx.save();
  try {
    ctx.translate(x, y);
    ctx.scale(width / 568, height / 176);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    if (english) {
      logoLine(ctx, [["My", 0], ["Mini", 1], ["Earth", 2]], 92, 90);
    } else {
      logoLine(ctx, [["Trái Đất", 0], ["Tí Hon", 1]], 48, 74);
      logoLine(ctx, [["của Tôi", 2]], 124, 68);
    }
  } finally {
    ctx.restore();
  }
}

export function localizeLogo(context, images, sprite) {
  const [file, sx, sy, sw, sh] = sprite;
  const logo = images[file];
  const original = context.drawImage;
  context.drawImage = function (image, ...args) {
    if (image === logo && args.length === 8 &&
        args[0] === sx && args[1] === sy && args[2] === sw && args[3] === sh) {
      drawLogo(this, args[4], args[5], args[6], args[7], language === "en");
    } else {
      original.call(this, image, ...args);
    }
  };
}
