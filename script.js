// --- matrix rain ----------------------------------------------------------
(function rain() {
  const canvas = document.getElementById('rain');
  const ctx = canvas.getContext('2d');
  const glyphs = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ0123456789:."=*+-<>¦｜╌'.split('');
  let cols, drops, fontSize;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    fontSize = Math.max(14, Math.floor(window.innerWidth / 60));
    cols = Math.floor(canvas.width / fontSize);
    drops = new Array(cols).fill(0).map(() => Math.random() * -50);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    // trail
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px 'VT323', monospace";
    for (let i = 0; i < cols; i++) {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // bright head
      if (Math.random() > 0.975) {
        ctx.fillStyle = '#d6ffe8';
      } else {
        ctx.fillStyle = '#00ff7a';
      }
      ctx.fillText(ch, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 1;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// --- typewriter -----------------------------------------------------------
function typeInto(el, text, speed = 55) {
  return new Promise(resolve => {
    let i = 0;
    el.textContent = '';
    const tick = () => {
      if (i >= text.length) return resolve();
      el.textContent += text[i++];
      setTimeout(tick, speed + Math.random() * 30);
    };
    tick();
  });
}

(async function boot() {
  const hello = document.getElementById('hello');
  const sub = document.getElementById('sub');
  await typeInto(hello, 'Hello, world.', 75);
  await new Promise(r => setTimeout(r, 250));
  await typeInto(sub, '// the system is online. welcome back, operator.', 28);
})();

// --- clock ----------------------------------------------------------------
function tickClock() {
  const el = document.getElementById('clock');
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
tickClock();
setInterval(tickClock, 1000);

// --- pills ----------------------------------------------------------------
const overlay = document.getElementById('overlay');
const overlayText = document.getElementById('overlayText');

function showOverlay(cls, text) {
  overlay.classList.remove('red', 'blue');
  overlay.classList.add(cls, 'show');
  overlay.setAttribute('aria-hidden', 'false');
  overlayText.textContent = '';
  typeInto(overlayText, text, 30);
}

function hideOverlay() {
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden', 'true');
}

document.getElementById('redpill').addEventListener('click', () => {
  showOverlay('red', 'you stay in wonderland, and i show you how deep the rabbit hole goes.');
});
document.getElementById('bluepill').addEventListener('click', () => {
  showOverlay('blue', 'the story ends. you wake in your bed and believe whatever you want to believe.');
});
overlay.addEventListener('click', hideOverlay);
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideOverlay(); });
