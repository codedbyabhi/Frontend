// Idle ticking & gear rotation
anime({
  targets: '.hand-second',
  rotate: 360,
  duration: 6000,
  easing: 'linear',
  loop: true
});

anime({
  targets: '.hand-minute',
  rotate: 360,
  duration: 240000,
  easing: 'linear',
  loop: true
});

anime({
  targets: '.gear-cw',
  rotate: 360,
  duration: 14000,
  easing: 'linear',
  loop: true
});

anime({
  targets: '.gear-ccw',
  rotate: -360,
  duration: 10000,
  easing: 'linear',
  loop: true
});

// Sequential one-by-one opening timeline
const watchTimeline = anime.timeline({
  autoplay: false,
  easing: 'easeInOutQuad'
});

watchTimeline
  // 1. Glass cover opens first
  .add({
    targets: '#layer-glass',
    translateX: [0, 170],
    translateY: [0, -100],
    scale: [1, 0.85],
    opacity: [1, 0.78],
    duration: 200
  }, 100)

  // 2. Hands lift out next
  .add({
    targets: '#layer-hands',
    translateX: [0, 115],
    translateY: [0, -65],
    scale: [1, 0.9],
    duration: 200
  }, 280)

  // 3. Dial ring slides out
  .add({
    targets: '#layer-dial',
    translateX: [0, 55],
    translateY: [0, -28],
    duration: 200
  }, 460)

  // 4. Gears step out slightly
  .add({
    targets: '#layer-gears',
    translateX: [0, -20],
    translateY: [0, 12],
    scale: [1, 1.04],
    duration: 200
  }, 640)

  // 5. Square case shifts back
  .add({
    targets: '#layer-square-case',
    translateX: [0, -115],
    translateY: [0, 62],
    duration: 200
  }, 800)

  // 6. Straps & lugs separate last
  .add({
    targets: '#layer-straps',
    translateX: [0, -180],
    translateY: [0, 100],
    opacity: [1, 0.72],
    duration: 200
  }, 940);

const steps = [
  { at: 0.00, tag: '00 / 06 — CLOSED', title: 'Square Chrono Watch', desc: 'Scroll down to open each layer one by one. Scroll back up to reverse and close it smoothly.' },
  { at: 0.12, tag: '01 / 06 — FRONT GLASS', title: 'Square Crystal Cover', desc: 'Protective front cover lifts off first to expose the hands.' },
  { at: 0.28, tag: '02 / 06 — HANDS', title: 'Hour, Minute & Second Hands', desc: 'Time hands separate next above the dial ring.' },
  { at: 0.45, tag: '03 / 06 — DIAL RING', title: '24-Hour & Numeral Dial', desc: 'Displays the time markers around the movement.' },
  { at: 0.62, tag: '04 / 06 — GEARS', title: 'Mechanical Gear Train', desc: 'Rotating brass gears inside the movement.' },
  { at: 0.78, tag: '05 / 06 — SQUARE CASE', title: 'Square Housing & Crown', desc: 'The main square watch frame and winding crown.' },
  { at: 0.90, tag: '06 / 06 — STRAPS', title: 'Leather Straps & Lugs', desc: 'The straps and lugs anchor the watch.' }
];

const scrollWrapper = document.getElementById('scrollWrapper');
const progressBar = document.getElementById('progressBar');
const statusBadge = document.getElementById('statusBadge');
const partTag = document.getElementById('partTag');
const partTitle = document.getElementById('partTitle');
const partDesc = document.getElementById('partDesc');

// Smoothly chase target scroll progress so fast scrolling or rolling back never stutters
let targetProgress = 0;
let currentProgress = 0;
let prevProgress = 0;

function readScrollTarget() {
  const maxScroll = Math.max(1, scrollWrapper.offsetHeight - window.innerHeight);
  targetProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
}

function renderLoop() {
  // Lerp toward targetProgress for silky-smooth forward & reverse motion
  currentProgress += (targetProgress - currentProgress) * 0.14;
  if (Math.abs(targetProgress - currentProgress) < 0.0005) {
    currentProgress = targetProgress;
  }

  watchTimeline.seek(watchTimeline.duration * currentProgress);
  progressBar.style.width = `${(currentProgress * 100).toFixed(1)}%`;

  if (currentProgress < 0.01) {
    statusBadge.textContent = '● CLOSED';
  } else if (currentProgress > 0.99) {
    statusBadge.textContent = '● FULLY OPEN';
  } else if (currentProgress < prevProgress - 0.0008) {
    statusBadge.textContent = '↺ REVERSING';
  } else {
    statusBadge.textContent = '↻ OPENING';
  }
  prevProgress = currentProgress;

  let activeStep = steps[0];
  for (const s of steps) {
    if (currentProgress >= s.at) activeStep = s;
  }
  partTag.textContent = activeStep.tag;
  partTitle.textContent = activeStep.title;
  partDesc.textContent = activeStep.desc;

  requestAnimationFrame(renderLoop);
}

window.addEventListener('scroll', readScrollTarget, { passive: true });
window.addEventListener('resize', readScrollTarget);

readScrollTarget();
requestAnimationFrame(renderLoop);