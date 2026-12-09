const PLACES = [
  {
    name: 'Reykjavík', img: 'reykjavik',
    box: [397, 365, 239, 356], label: [300, 600],
    thought: "We walked along Rainbow Street to Hallgrímskirkja and took a boat out to sea to go whale-watching. Seeing the whales out on the open ocean was truly breathtaking. We also rode electric scooters along the coast to catch the sunset. Honestly, it was the most beautiful sunset I've ever seen.",
    photos: ['photos/reykjavik-1.jpg', 'photos/reykjavik-2.jpg', 'photos/reykjavik-3.jpg', 'photos/reykjavik-4.jpg']
  },
  {
    name: 'Blue Lagoon', img: 'bluelagoon',
    box: [376, 747, 270, 167], label: [508, 940],
    thought: "The hot spring had an almost unreal milky-blue colour, with steam rising everywhere. Soaking in a hot spring surrounded by ice and snow was truly a magical experience. We also enjoyed the speciality drinks at the bar, and our skin felt amazing afterwards – probably thanks to the minerals. Everything was so relaxing.",
    photos: ['photos/blue-lagoon-1.jpg', 'photos/blue-lagoon-2.jpg', 'photos/blue-lagoon-3.jpg']
  },
  {
    name: 'Geysir', img: 'geysir',
    box: [744, 304, 281, 324], label: [884, 655],
    thought: "The water kept bubbling and steaming from the ground, and then with a sudden 'boom', Strokkur shot up into the sky. We watched it erupt several times, each time taking us by surprise and leaving us deeply impressed. Set against the snowy mountains in the background, the scene looked so incredible.",
    photos: ['photos/geysir-3.jpg', 'photos/geysir-2.jpg', 'photos/geysir-1.jpg']
  },
  {
    name: 'Seljalandsfoss', img: 'waterfall',
    box: [665, 758, 312, 262], label: [790, 1046],
    thought: "I'd seen this waterfall in photographs before I went there. Even before we got close, we could hear the sound of the water thundering, and there was a path leading right behind the curtain of water. I really wanted to see it from back there, but I knew I'd get soaked.",
    photos: ['photos/seljalandsfoss-1.jpg', 'photos/seljalandsfoss-2.jpg', 'photos/seljalandsfoss-3.jpg'],
    isWaterfall: true
  },
  {
    name: 'Vík', img: 'vik',
    box: [1014, 758, 327, 212], label: [1176, 998],
    thought: "Reynisfjara made me feel like I'd reached the end of the world, with its black sands and huge basalt columns. The waves were stronger than we'd expected, chasing us back several times. We built a small cairn by the shore, then walked over to the little red-roofed church. Standing up there, I felt kind of lonely.",
    photos: ['photos/vik-2.jpg', 'photos/vik-1.jpg', 'photos/vik-3.jpg', 'photos/vik-4.jpg']
  },
  {
    name: 'Jökulsárlón', img: 'glacier',
    box: [1094, 388, 348, 158], label: [1268, 360],
    thought: "It was the first time I'd ever seen a glacier. Chunks of ice were just floating on the lake, and birds were flying across the water's surface. Everything was so vast and so quiet. I stood there for a long time, marvelling at the wonders of nature.",
    photos: ['photos/jokulsarlon-1.jpg', 'photos/jokulsarlon-2.jpg', 'photos/jokulsarlon-3.jpg']
  },
  {
    name: 'Diamond Beach', img: 'diamond',
    box: [1225, 616, 361, 208], label: [1468, 862],
    thought: "I had no idea there could be so much ice on the beach. In the sunlight, the pieces of ice on the black sand really did look like diamonds. I tried picking one up – it was so cold that my fingers went numb, ha ha.",
    photos: ['photos/diamond-beach-1.jpg', 'photos/diamond-beach-2.jpg', 'photos/diamond-beach-3.jpg']
  }
];

const GUESS_RIGHT = "You're right! But these photos can't tell you why. Let me show you what they didn't catch.";
const GUESS_WRONG = "Not here. It's actually Seljalandsfoss. Let me show you what these photos didn't catch.";

const PHOTO_09 = { src: 'photos/soaked.jpg', caption: 'Soaked. Freezing. Laughing.' };

const GALLERIES = {
  '08': [
    { src: 'photos/laugh-1.jpg', caption: 'The view I came here for.' },
    { src: 'photos/behind-2.jpg' },
    { src: 'photos/behind-1.jpg' }
  ],
  '09': [
    PHOTO_09,
    { src: 'photos/behind-3.jpg' },
    { src: 'photos/laugh-2.jpg' },
    { src: 'photos/laugh-3.jpg' }
  ],
  '10': [
    { src: 'photos/car-1.jpg' },
    { src: 'photos/car-2.jpg' },
    { src: 'photos/car-3.jpg' }
  ]
};

const NEXT_BUTTONS = {
  '08': '#btn-keep-going',
  '09': '#btn-afterwards'
};

const GO_TO = {
  'btn-back-map': 's02',
  'hot-us': 's04',
  'hot-me': 's05',
  'btn-05-continue': 's06',
  'btn-go': 's07',
  'btn-later': 's05',
  'btn-keep-going': 's09',
  'btn-afterwards': 's10',
  'btn-to-present': 's11'
};

const AMBIENT_FILES = {
  bgm: 'sounds/bgm.m4a',
  room: 'sounds/room.m4a',
  wind: 'sounds/wind.m4a',
  waterfall: 'sounds/waterfall.m4a',
  footsteps: 'sounds/footsteps.m4a',
  heater: 'sounds/heater.m4a'
};

const EFFECT_FILES = {
  swipe: 'sounds/swipe.m4a',
  click: 'sounds/click.m4a',
  laughter: 'sounds/laughter.m4a'
};

const SCENE_SOUNDS = {
  home:   { bgm: 0.35, room: 0.6 },
  map:    { bgm: 0.3, wind: 0.6 },
  approach: { bgm: 0.2, wind: 0.2, waterfall: 0.45 },
  roar:   { bgm: 0.2, waterfall: 0.85 },
  hush:   { bgm: 0.2, waterfall: 0.25 },
  still:  { bgm: 0.2, waterfall: 0.45 },
  dash:   { bgm: 0.2, waterfall: 0.9, footsteps: 0.9 },
  inside: { bgm: 0.2, waterfall: 1 },
  after:  { bgm: 0.2, waterfall: 0.35 },
  drive:  { bgm: 0.25, heater: 0.55, waterfall: 0.12 }
};

const SOUND_FADE_TIME = {
  approach: 5000,
  roar: 4000,
  drive: 4000
};

const loops = {};
const effects = {};
const effectBuffers = {};
let soundOn = false;
let muted = false;
let audioContext = null;

function makeAudio(file, isLoop) {
  const audio = new Audio(file);
  audio.loop = isLoop;
  audio.volume = 0;
  audio.level = 0;
  audio.gain = null;
  audio.broken = false;
  audio.addEventListener('error', function () {
    audio.broken = true;
  });
  return audio;
}

function setVolume(audio, value) {
  if (audio.gain) {
    audio.gain.gain.value = value;
  } else {
    audio.volume = value;
  }
}

function connectAudio(audio) {
  const source = audioContext.createMediaElementSource(audio);
  audio.gain = audioContext.createGain();
  audio.gain.gain.value = audio.volume;
  source.connect(audio.gain);
  audio.gain.connect(audioContext.destination);
  audio.volume = 1;
}

function unlockAudio() {
  if (audioContext) {
    if (audioContext.state !== 'running') audioContext.resume();
    return;
  }
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) return;
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  audioContext = new AudioContextType();
  if (location.protocol !== 'file:') {
    for (const name in loops) {
      connectAudio(loops[name]);
    }
    for (const name in effects) {
      connectAudio(effects[name]);
    }
  }
  const soundData = window.SOUND_DATA || {};
  for (const name in soundData) {
    loadEffect(name, soundData[name]);
  }
}

function loadEffect(name, text) {
  const raw = atob(text);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    bytes[i] = raw.charCodeAt(i);
  }
  audioContext.decodeAudioData(bytes.buffer, function (buffer) {
    effectBuffers[name] = buffer;
  }, function () {});
}

document.addEventListener('click', unlockAudio, true);

for (const name in AMBIENT_FILES) {
  loops[name] = makeAudio(AMBIENT_FILES[name], true);
}
for (const name in EFFECT_FILES) {
  effects[name] = makeAudio(EFFECT_FILES[name], false);
}

function fadeSound(name, target, time) {
  const audio = loops[name];
  if (audio.broken) return;

  clearInterval(audio.fadeTimer);
  if (target > 0 && audio.paused && soundOn) {
    audio.play().catch(function () {});
  }

  const start = audio.level;
  const steps = Math.max(1, Math.round(time / 50));
  let step = 0;
  audio.fadeTimer = setInterval(function () {
    step++;
    const t = step / steps;
    if (target < start) {
      audio.level = target + (start - target) * (1 - t) * (1 - t);
    } else {
      audio.level = start + (target - start) * t * t;
    }
    setVolume(audio, muted ? 0 : audio.level);
    if (step >= steps) {
      clearInterval(audio.fadeTimer);
      if (target === 0) audio.pause();
    }
  }, 50);
}

function setSounds(mix, time) {
  for (const name in loops) {
    fadeSound(name, mix[name] || 0, time);
  }
}

function playEffect(name, volume) {
  if (!soundOn || muted) return;
  if (effectBuffers[name]) {
    const source = audioContext.createBufferSource();
    const gain = audioContext.createGain();
    source.buffer = effectBuffers[name];
    gain.gain.value = volume;
    source.connect(gain);
    gain.connect(audioContext.destination);
    source.start(0);
    return;
  }
  const audio = effects[name];
  if (audio.broken) return;
  audio.currentTime = 0;
  setVolume(audio, volume);
  audio.play().catch(function () {});
}

function toggleMute() {
  muted = !muted;
  for (const name in loops) {
    setVolume(loops[name], muted ? 0 : loops[name].level);
  }
  $('#mute').classList.toggle('off', muted);
}

function $(selector) {
  return document.querySelector(selector);
}

function show(el) {
  el.classList.remove('is-hidden');
}

function hide(el) {
  el.classList.add('is-hidden');
}

let scheduled = [];

function schedule(ms, fn) {
  scheduled.push(setTimeout(fn, ms));
}

function cancelScheduled() {
  scheduled.forEach(clearTimeout);
  scheduled = [];
}

function showAfter(ms, el) {
  hide(el);
  schedule(ms, function () { show(el); });
}

function makePolaroid(photo, className) {
  const fig = document.createElement('figure');
  fig.className = 'polaroid ' + (className || '');

  const img = document.createElement('img');
  img.className = 'shot';
  img.src = photo.src;
  img.alt = photo.caption || 'Real photo from my trip';
  img.addEventListener('load', function () {
    if (img.naturalWidth > img.naturalHeight) fig.classList.add('land');
  });

  const caption = document.createElement('figcaption');
  caption.textContent = photo.caption || '';

  fig.append(img, caption);
  return fig;
}

const lightbox = $('#lightbox');
const lightboxInner = $('#lightbox-inner');

function openBig(photo, fromGallery) {
  const gallery = lightboxInner.querySelector('.gallery');
  if (fromGallery && gallery) {
    gallery.classList.add('behind');
  } else {
    lightboxInner.innerHTML = '';
  }

  const view = document.createElement('div');
  view.className = 'big-view';
  view.append(makePolaroid(photo, 'big'));

  const hint = document.createElement('p');
  hint.className = 'close-hint';
  hint.textContent = 'Click anywhere to go back';
  view.append(hint);

  lightboxInner.append(view);
  lightbox.classList.add('open');
}

function openGallery(list) {
  lightboxInner.innerHTML = '';

  const gallery = document.createElement('div');
  gallery.className = 'gallery';

  const tilts = [-6, 4, -2, 7, -4];
  const width = Math.min(1100, list.length * 380);

  list.forEach(function (photo, i) {
    let spread = 0.5;
    if (list.length > 1) spread = i / (list.length - 1);
    const x = 960 + (spread - 0.5) * width - 210;
    const y = 180 + (i % 2) * 80;

    const fig = makePolaroid(photo);
    fig.style.left = (x / 1920 * 100) + '%';
    fig.style.top = (y / 1080 * 100) + '%';
    fig.style.setProperty('--rot', tilts[i % tilts.length] + 'deg');
    fig.style.animationDelay = (i * 0.12) + 's';
    fig.addEventListener('click', function (event) {
      event.stopPropagation();
      openBig(photo, true);
    });
    gallery.append(fig);
  });

  const hint = document.createElement('p');
  hint.className = 'gallery-hint';
  hint.textContent = 'Click a photo to see it bigger · Click anywhere else to go back';
  gallery.append(hint);

  lightboxInner.append(gallery);
  lightbox.classList.add('open');
}

let afterLightbox = null;

function endLightbox() {
  lightbox.classList.remove('open');
  if (afterLightbox) {
    afterLightbox();
    afterLightbox = null;
  }
}

function closeLightbox() {
  const bigView = lightboxInner.querySelector('.big-view');
  const gallery = lightboxInner.querySelector('.gallery');
  if (bigView && gallery) {
    bigView.remove();
    gallery.classList.remove('behind');
    return;
  }
  endLightbox();
}

lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') endLightbox();
});

const backdrops = [$('#backdrop-a'), $('#backdrop-b')];
let backdropNow = 0;

function setBackdrop(src) {
  backdropNow = 1 - backdropNow;
  backdrops[backdropNow].style.backgroundImage = 'url("' + src + '")';
  backdrops[backdropNow].classList.add('on');
  backdrops[1 - backdropNow].classList.remove('on');
}

let effectFrames = [];
const windowMask = new Image();
windowMask.src = 'images/parts/car-window-mask.png';

function random(min, max) {
  return min + Math.random() * (max - min);
}

function startEffects(scene) {
  scene.querySelectorAll('canvas.fx').forEach(function (canvas) {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = box.width * ratio;
    canvas.height = box.height * ratio;

    const type = canvas.dataset.fx;
    if (type === 'rain') rain(canvas);
    if (type === 'snow') snow(canvas);
    if (type === 'steam') steam(canvas);
  });
}

function stopEffects() {
  effectFrames.forEach(cancelAnimationFrame);
  effectFrames = [];
}

function animate(draw) {
  const index = effectFrames.length;
  function frame() {
    draw();
    effectFrames[index] = requestAnimationFrame(frame);
  }
  frame();
}

function rain(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const drops = [];
  for (let i = 0; i < 110; i++) {
    drops.push({
      x: random(0, W),
      y: random(0, H),
      speed: random(0.6, 2) * H / 600,
      length: random(6, 18) * H / 1080,
      alpha: random(0.25, 0.65)
    });
  }

  animate(function () {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = Math.max(1, H / 700);
    ctx.lineCap = 'round';
    drops.forEach(function (d) {
      d.y += d.speed;
      d.x -= d.speed * 0.25;
      if (d.y > H) {
        d.y = -d.length;
        d.x = random(0, W * 1.1);
      }
      ctx.strokeStyle = 'rgba(235, 245, 255, ' + d.alpha + ')';
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.length * 0.25, d.y - d.length);
      ctx.stroke();
    });
  });
}

function snow(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const flakes = [];
  for (let i = 0; i < 140; i++) {
    flakes.push({
      x: random(0, W),
      y: random(0, H * 0.42),
      size: random(1.5, 5) * H / 1080,
      speed: random(0.3, 1.2) * H / 1080,
      wobble: random(0, 6)
    });
  }

  animate(function () {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    flakes.forEach(function (f) {
      f.y += f.speed;
      f.wobble += 0.02;
      f.x += Math.sin(f.wobble) * 0.4 - 0.15;
      if (f.y > H * 0.42) {
        f.y = -5;
        f.x = random(0, W);
      }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
    });

    if (windowMask.complete && windowMask.naturalWidth) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(windowMask, 0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    }
  });
}

function steam(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  function newPuff(anywhere) {
    return {
      x: W * random(0.08, 0.92),
      y: anywhere ? H * random(0.55, 1.05) : H * random(1.02, 1.12),
      size: random(60, 150) * H / 1080,
      speed: random(0.25, 0.6) * H / 1080,
      wobble: random(0, 6),
      alpha: random(0.1, 0.2)
    };
  }

  const puffs = [];
  for (let i = 0; i < 26; i++) puffs.push(newPuff(true));

  animate(function () {
    ctx.clearRect(0, 0, W, H);
    puffs.forEach(function (p, i) {
      p.y -= p.speed;
      p.wobble += 0.01;
      p.x += Math.sin(p.wobble) * 0.35;
      if (p.y < H * 0.45) {
        puffs[i] = newPuff(false);
        return;
      }
      const fadeIn = Math.min(1, (H * 1.05 - p.y) / (H * 0.15));
      const fadeOut = Math.min(1, (p.y - H * 0.45) / (H * 0.15));
      const a = p.alpha * Math.max(0, fadeIn) * Math.max(0, fadeOut);
      if (a <= 0) return;

      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      glow.addColorStop(0, 'rgba(255, 244, 232, ' + a + ')');
      glow.addColorStop(1, 'rgba(255, 244, 232, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

let activeScene = null;
const sceneStart = {};

function goToScene(id) {
  const incoming = document.getElementById(id);
  if (incoming === activeScene) return;

  cancelScheduled();
  stopEffects();
  effects.laughter.pause();
  lightbox.classList.remove('open');
  afterLightbox = null;

  if (activeScene) activeScene.classList.remove('active');
  incoming.classList.add('active');
  activeScene = incoming;

  setBackdrop(incoming.querySelector('.scene-art').getAttribute('src'));
  const sound = incoming.dataset.mood;
  if (soundOn) setSounds(SCENE_SOUNDS[sound], SOUND_FADE_TIME[sound] || 2000);
  if (sceneStart[id]) sceneStart[id]();
  startEffects(incoming);
}

$('#btn-start').addEventListener('click', function () {
  if (soundOn) return;
  soundOn = true;
  $('#intro').classList.add('gone');
  setSounds(SCENE_SOUNDS.home, 2000);
  schedule(800, function () { playEffect('swipe', 0.7); });
  schedule(2400, function () { playEffect('swipe', 0.55); });
});

let diving = false;

sceneStart.s01 = function () {
  $('#s01').classList.remove('diving');
  diving = false;
};

$('#hot-phone').addEventListener('click', function () {
  if (diving) return;
  diving = true;
  playEffect('swipe', 0.8);
  $('#s01').classList.add('diving');

  schedule(1500, function () {
    $('#s02').classList.add('arrive');
    goToScene('s02');
    setTimeout(function () {
      $('#s02').classList.remove('arrive');
    }, 2600);
  });
});
$('#hot-phone').addEventListener('mouseenter', function () {
  $('.phone-move').classList.add('peek');
});
$('#hot-phone').addEventListener('mouseleave', function () {
  $('.phone-move').classList.remove('peek');
});

const LABEL_TILTS = [-2, 1.5, -1, 2, -1.5];
const GUESS_AFTER = 3;
const visited = [];
let guessMode = false;
let allSeenShown = false;

PLACES.forEach(function (place, i) {
  const sticker = document.createElement('button');
  sticker.className = 'hot hot-part sticker placed';
  sticker.style.cssText = '--x:' + place.box[0] + ';--y:' + place.box[1] + ';--w:' + place.box[2] + ';--h:' + place.box[3];
  sticker.setAttribute('aria-label', place.name);
  sticker.innerHTML = '<img src="images/parts/map-' + place.img + '.png" alt="">';

  const label = document.createElement('span');
  label.className = 'sticker-label';
  label.textContent = place.name;
  label.style.left = (place.label[0] / 1920 * 100) + '%';
  label.style.top = (place.label[1] / 1080 * 100) + '%';
  label.style.setProperty('--r', LABEL_TILTS[i % LABEL_TILTS.length] + 'deg');

  sticker.addEventListener('mouseenter', function () { label.classList.add('hover'); });
  sticker.addEventListener('mouseleave', function () { label.classList.remove('hover'); });
  sticker.addEventListener('click', function () { clickPlace(place); });

  $('#stickers').append(sticker, label);
});

sceneStart.s02 = function () {
  $('#guess-modal').classList.remove('open');
  $('#all-seen-modal').classList.remove('open');
  $('#s02').classList.toggle('can-guess', visited.length >= GUESS_AFTER);
  $('#visit-count').textContent = visited.length + ' of ' + PLACES.length + ' places visited';

  if (visited.length === PLACES.length && !allSeenShown && !guessMode) {
    allSeenShown = true;
    schedule(250, function () { $('#all-seen-modal').classList.add('open'); });
  }
};

function clickPlace(place) {
  if (guessMode) {
    if (place.isWaterfall) {
      $('#guess-text').textContent = GUESS_RIGHT;
    } else {
      $('#guess-text').textContent = GUESS_WRONG;
    }
    $('#guess-modal').classList.add('open');
  } else {
    if (visited.indexOf(place.name) === -1) visited.push(place.name);
    openMemory(place);
  }
}

function startGuessing() {
  guessMode = true;
  $('#s02').classList.add('guess-mode');
}

$('#btn-guess').addEventListener('click', startGuessing);

$('#btn-all-seen-guess').addEventListener('click', function () {
  $('#all-seen-modal').classList.remove('open');
  startGuessing();
});

$('#btn-guess-continue').addEventListener('click', function () {
  $('#guess-modal').classList.remove('open');
  guessMode = false;
  $('#s02').classList.remove('guess-mode');
  goToScene('s03');
});

const PHOTO_LAYOUTS = {
  3: [[280, 320, -7, 390], [820, 330, 6, 390], [550, 500, -2, 390]],
  4: [[210, 310, -7, 340], [450, 490, 4, 340], [690, 310, -3, 340], [910, 490, 6, 340]]
};

function openMemory(place) {
  $('#memory-title').textContent = place.name;
  $('#memory-thought').textContent = place.thought;

  const table = $('#memory-photos');
  const layout = PHOTO_LAYOUTS[place.photos.length];
  table.innerHTML = '';

  place.photos.forEach(function (src, i) {
    const spot = layout[i];
    const fig = makePolaroid({ src: src });
    fig.style.setProperty('--cx', spot[0]);
    fig.style.setProperty('--cy', spot[1]);
    fig.style.setProperty('--rot', spot[2] + 'deg');
    fig.style.setProperty('--pw', spot[3]);
    fig.style.animationDelay = (0.25 + i * 0.12) + 's';
    fig.addEventListener('click', function () {
      openBig({ src: src, caption: place.name });
    });
    table.append(fig);
  });

  goToScene('s02b');
}

sceneStart.s03 = function () {
  showAfter(4500, $('#nudge-us'));
};

sceneStart.s04 = function () {
  showAfter(1000, $('#say-04'));
  showAfter(3500, $('#nudge-me'));
};

let seenWorried = false;
let seenEager = false;

sceneStart.s05 = function () {
  $('#say-worried').classList.remove('is-shown');
  $('#say-eager').classList.remove('is-shown');
  $('#face-worried').classList.remove('in');
  $('#face-eager').classList.remove('in');
  hide($('#nudge-faces'));
  hide($('#btn-05-continue'));

  schedule(700, function () { $('#face-worried').classList.add('in'); });
  schedule(1900, function () { $('#face-eager').classList.add('in'); });

  if (seenWorried && seenEager) {
    schedule(1400, function () { $('#say-worried').classList.add('is-shown'); });
    schedule(2600, function () { $('#say-eager').classList.add('is-shown'); });
    schedule(3300, function () { show($('#btn-05-continue')); });
  } else {
    schedule(3800, function () {
      if (!seenWorried && !seenEager) show($('#nudge-faces'));
    });
  }
};

function openThought(which) {
  $('#say-' + which).classList.add('is-shown');
  if (which === 'worried') seenWorried = true;
  if (which === 'eager') seenEager = true;
  hide($('#nudge-faces'));
  if (seenWorried && seenEager) {
    schedule(900, function () { show($('#btn-05-continue')); });
  }
}

$('#face-worried').addEventListener('click', function () { openThought('worried'); });
$('#face-eager').addEventListener('click', function () { openThought('eager'); });

sceneStart.s06 = function () {
  showAfter(500, $('#ask-06'));
  showAfter(2300, $('#say-06'));
  schedule(4200, function () { hide($('#say-06')); });
  showAfter(4700, $('#btn-go'));
  showAfter(4700, $('#btn-later'));
};

sceneStart.s07 = function () {
  schedule(9500, function () { goToScene('s08'); });
};

const seenPhotos = {};

function waitForPhotos(scene, callAt, nextAt) {
  const photoBtn = $('#photo-btn-' + scene);
  photoBtn.classList.remove('call');
  schedule(callAt, function () {
    if (!seenPhotos[scene]) photoBtn.classList.add('call');
  });
  if (nextAt) showAfter(nextAt, $(NEXT_BUTTONS[scene]));
}

function openScenePhotos(scene) {
  seenPhotos[scene] = true;
  $('#photo-btn-' + scene).classList.remove('call');
  if (NEXT_BUTTONS[scene]) {
    afterLightbox = function () {
      schedule(1000, function () { show($(NEXT_BUTTONS[scene])); });
    };
  }
  openGallery(GALLERIES[scene]);
}

for (const scene in GALLERIES) {
  $('#photo-btn-' + scene).addEventListener('click', function () {
    openScenePhotos(scene);
  });
}

sceneStart.s08 = function () {
  waitForPhotos('08', 5000, 9000);
};

const polaroid09 = $('#polaroid-09');

sceneStart.s09 = function () {
  polaroid09.classList.remove('in');
  waitForPhotos('09', 6000, 10000);
  fadeSound('footsteps', 0.8, 300);
  schedule(800, function () { fadeSound('footsteps', 0, 2500); });
  schedule(900, function () { playEffect('laughter', 0.6); });
  schedule(3200, function () {
    playEffect('click', 0.5);
    polaroid09.classList.add('in');
  });
};

polaroid09.addEventListener('click', function () {
  openBig(PHOTO_09);
});

const picks = [$('#pick-view'), $('#pick-soaked')];

sceneStart.s10 = function () {
  $('#choice-10').classList.remove('open');
  $('#s10').classList.remove('choosing');
  picks.forEach(function (pick) {
    pick.classList.remove('done', 'faded');
  });
  hide($('#say-10a'));
  hide($('#say-10b'));
  hide($('#say-10c'));
  hide($('#btn-to-present'));
  showAfter(1000, $('#say-10'));
  schedule(6000, function () {
    $('#choice-10').classList.add('open');
    $('#s10').classList.add('choosing');
  });
  waitForPhotos('10', 7500);
};

function choosePhoto(chosen, reply) {
  picks.forEach(function (pick) {
    pick.classList.add('done');
    if (pick !== chosen) pick.classList.add('faded');
  });
  $('#say-10a').textContent = reply;
  showAfter(400, $('#say-10a'));
  showAfter(1400, $('#say-10b'));
  showAfter(2900, $('#say-10c'));
  showAfter(4900, $('#btn-to-present'));
}

picks[0].addEventListener('click', function () { choosePhoto(picks[0], 'Me too.'); });
picks[1].addEventListener('click', function () { choosePhoto(picks[1], "I didn't post this one."); });

sceneStart.s11 = function () {
  $('#ending').classList.remove('is-shown');
  $('#ending').querySelectorAll('p').forEach(function (line) {
    line.classList.remove('is-shown');
  });
  $('#phone-pic').classList.remove('develop');
  $('#about').classList.remove('open');
  hide($('#btn-end'));

  schedule(800, function () {
    $('#phone-pic').classList.add('develop');
    setSounds({ bgm: 0.2, room: 0.2, waterfall: 0.45 }, 5000);
  });

  schedule(3700, function () { $('#ending').classList.add('is-shown'); });
  schedule(4200, function () { $('#end-1').classList.add('is-shown'); });
  schedule(6400, function () { $('#end-2').classList.add('is-shown'); });
  schedule(10200, function () { $('#end-3').classList.add('is-shown'); });
  schedule(12800, function () { $('#end-4').classList.add('is-shown'); });
  schedule(14300, function () { show($('#btn-end')); });

  schedule(7300, function () { setSounds(SCENE_SOUNDS.home, 5000); });
};

$('#btn-end').addEventListener('click', function () {
  $('#about').classList.add('open');
});

$('#btn-replay').addEventListener('click', function () {
  location.reload();
});

document.addEventListener('click', function (event) {
  const target = event.target.closest('button, .polaroid');
  if (!target) return;
  if (target.classList.contains('big')) return;
  if (target.id === 'hot-phone' || target.id === 'btn-back-map') return;
  playEffect('click', 0.6);
}, true);

$('#mute').addEventListener('click', function (event) {
  event.stopPropagation();
  toggleMute();
});

$('#rotate-hint').addEventListener('click', function () {
  $('#rotate-hint').classList.add('dismissed');
});

window.addEventListener('resize', function () {
  stopEffects();
  startEffects(activeScene);
});

for (const id in GO_TO) {
  $('#' + id).addEventListener('click', function () {
    goToScene(GO_TO[id]);
  });
}

goToScene('s01');
