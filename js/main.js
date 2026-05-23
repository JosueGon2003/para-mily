/* ═══════════════════════════════════════════════════
   100 RAZONES
═══════════════════════════════════════════════════ */
const REASONS = [
  "Por la forma en que sonríes sin ningún motivo",
  "Porque tu risa ilumina todo lo que toca",
  "Por cómo me miras y me haces sentir único en el mundo",
  "Porque eres la primera persona en quien pienso cada mañana",
  "Por tu manera tan particular de ver las cosas",
  "Porque contigo el tiempo pasa sin que me dé cuenta",
  "Por la forma que te preocupas por los animalitos",
  "Porque me haces querer ser mejor en todo lo que hago",
  "Por tu valentía ante las cosas que te asustan",
  "Porque eres hermosa en cada versión de ti misma",
  "Por cómo tu presencia llena cualquier espacio",
  "Porque haces que todo parezca más interesante",
  "Por el corazón enorme que tienes sin que lo notes",
  "Porque me escuchas aunque no siempre lo merezca",
  "Por cómo te mueves, como si el mundo fuera tuyo",
  "Porque existes, simplemente porque existes",
  "Por tu honestidad que a veces duele pero siempre ayuda",
  "Porque me das calma cuando todo se desordena",
  "Por la manera en que te ríes",
  "Porque contigo lo aburrido se vuelve memorable",
  "Por tus manos y lo delicadas que son",
  "Porque cuando estás cerca, todo tiene más sentido",
  "Por cómo te preocupas por las personas que amas",
  "Porque tienes una forma de mirar que lo detiene todo",
  "Por tu terquedad, que en el fondo me encanta",
  "Porque eres impredecible de la mejor manera posible",
  "Por esa chispa tuya que no se apaga fácilmente",
  "Porque sin quererlo, siempre llegas en el momento exacto",
  "Por la forma en que te concentras cuando algo te importa",
  "Porque me haces reír en los momentos más inesperados",
  "Porque haces pequeñas acciones que son grandes para mi",
  "Porque tu sonrisa es lo mejor que existe",
  "Por los detalles pequeños con los que te expresas",
  "Porque tu voz tiene el poder de calmar mis días más difíciles",
  "Por cómo eres de hermosa sin siquiera intentarlo",
  "Porque contigo se siente que todo es posible, incluso lo imposible",
  "Por esa intuición tuya que casi nunca falla",
  "Porque cuando sonríes con los ojos, el mundo se detiene",
  "Por cómo recuerdas las cosas que realmente importan",
  "Porque eres auténtica en un mundo que pide lo contrario",
  "Por tus sueños, que dicen tanto de quién eres",
  "Porque me inspiras a no rendirme cuando quiero hacerlo",
  "Por la forma en que dices te quiero sin decirlo",
  "Porque contigo aprendí lo que es importarle de verdad a alguien",
  "Por tu calma, que me contagia cuando más lo necesito",
  "Porque eres el tipo de persona que siempre querría tener cerca",
  "Por cómo haces que los momentos simples sean especiales",
  "Porque eres lo más bonito que me ha pasado en la vida",
  "Por cómo te emocionas con las cosas que te importan de verdad",
  "Porque me haces sentir en casa sin importar dónde estemos",
  "Por esa voz tuya que podría escuchar por siempre",
  "Porque cuando estás feliz, todo lo demás sobra",
  "Por tus ojos, que dicen más de lo que dices con palabras",
  "Porque me conoces de formas que ni yo mismo me conozco",
  "Por la fuerza con la que enfrentas todo lo que viene",
  "Porque eres la razón por la que creo en el amor, en todas sus formas",
  "Por cómo brillas más en los días más grises",
  "Porque eres la persona que quiero a mi lado para todas las aventuras que vienen",
  "Por la forma en que me cuidas sin que te lo pida",
  "Porque cada vez que te veo es como si fuera la primera vez",
  "Por tu capacidad de hacer que lo difícil parezca fácil a tu lado",
  "Porque haces que las promesas se sientan posibles",
  "Por lo apasionada que eres con todo lo que te importa",
  "Porque tu abrazo es el lugar más seguro que conozco",
  "Por cómo cambiaste el mundo a tu alrededor sin darte cuenta",
  "Porque me haces querer cuidar cada momento a tu lado",
  "Por tu lealtad, que es un tesoro raro y precioso",
  "Porque eres una persona que hace que el mundo sea un lugar mejor solo por estar en él",
  "Por la delicadeza con que tratas las cosas que amas",
  "Porque eres exactamente todo lo que necesito",
  "Por cómo aprendí a amar de la mano de tu forma de amar",
  "Porque no finges ser alguien que no eres",
  "Por esa manera tuya de abrazar que lo dice todo sin palabras",
  "Porque me haces sentir que puedo ser yo mismo sin miedo a ser juzgado",
  "Por la luz que cargas aunque no la veas en ti misma",
  "Porque incluso en silencio eres la compañía más perfecta",
  "Por cómo pronuncias las cosas que te emocionan de verdad",
  "Porque me enseñas algo nuevo de ti cada vez que estamos juntos",
  "Por tu lealtad, que es un regalo que no doy por sentado",
  "Porque haces que el futuro se vea mucho menos intimidante",
  "Por cómo le das forma y sentido a los días sin forma",
  "Porque eres de esas personas que te alegran el día con existir",
  "Por la profundidad con que sientes todas las cosas",
  "Porque cuando ríes en serio, todo vale la pena",
  "Por cómo te quedas presente aunque tu mente vaya lejos",
  "Porque tienes la rara capacidad de hacer que lo ordinario se sienta extraordinario a tu lado",
  "Por lo bonita que eres siendo tú, solo tú, siempre tú",
  "Porque me das razones para sonreír que antes no tenía",
  "Por cómo me escuchas con los ojos también",
  "Porque eres mi persona favorita, en silencio y en voz alta",
  "Por tu corazón enorme que no cabría en ningún libro",
  "Porque me haces creer que las cosas importantes pueden durar",
  "Por la forma en que a veces te ríes de nada y me contagias",
  "Porque eres la razón más bonita de todas las que tengo para quedarme",
  "Por todo lo que no necesito decirte porque ya lo sabes",
  "Porque eres la respuesta a preguntas que no sabía que tenía",
  "Por existir en el mismo mundo que yo, en el mismo momento",
  "Porque te amo, y eso es lo más cierto que sé",
];


/* ═══════════════════════════════════════════════════
   PARTÍCULAS
═══════════════════════════════════════════════════ */
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 7500), 120);
  for (let i = 0; i < count; i++) {
    particles.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.0 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.005 + 0.002,
    });
  }
}
initParticles();

function drawParticles(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    const alpha = 0.1 + 0.5 * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(245,200,212,${alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
requestAnimationFrame(drawParticles);


/* ═══════════════════════════════════════════════════
   NOMBRE LETRA POR LETRA
═══════════════════════════════════════════════════ */
function animateName() {
  const name = 'Mily';
  const el   = document.getElementById('titleName');
  el.innerHTML = '';
  [...name].forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.className   = 'name-char';
    span.style.animationDelay = `${0.45 + i * 0.18}s`;
    el.appendChild(span);
  });
}


/* ═══════════════════════════════════════════════════
   RASTRO DE CURSOR (desktop)
═══════════════════════════════════════════════════ */
function initCursorTrail() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  let lastTime = 0;
  document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - lastTime < 45) return;
    lastTime = now;
    const dot = document.createElement('div');
    dot.className = 'cursor-sparkle';
    dot.style.left   = e.clientX + 'px';
    dot.style.top    = e.clientY + 'px';
    dot.style.width  = dot.style.height = (2 + Math.random() * 2.5) + 'px';
    dot.style.setProperty('--tx', (Math.random() * 28 - 14) + 'px');
    dot.style.setProperty('--ty', (Math.random() * 28 - 14) + 'px');
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  });
}


/* ═══════════════════════════════════════════════════
   RIPPLE AL CLIC
═══════════════════════════════════════════════════ */
function initClickRipple() {
  document.addEventListener('click', e => {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top  = e.clientY + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 950);
  });
}


/* ═══════════════════════════════════════════════════
   CORAZONES FLOTANTES
═══════════════════════════════════════════════════ */
const HEARTS = ['♡', '♥', '❤', '♡'];
let heartCount = 0;

function spawnHeart() {
  if (heartCount >= 12) return;
  heartCount++;
  const el = document.createElement('div');
  el.className   = 'heart-rise';
  el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  el.style.left             = (8 + Math.random() * 84) + 'vw';
  el.style.fontSize         = (10 + Math.random() * 13) + 'px';
  el.style.color            = `hsl(${338 + Math.random() * 20}deg,75%,${68 + Math.random() * 20}%)`;
  const dur = 5 + Math.random() * 5;
  el.style.animationDuration = dur + 's';
  document.getElementById('heartsLayer').appendChild(el);
  setTimeout(() => { el.remove(); heartCount--; }, dur * 1000);
}
setInterval(spawnHeart, 1800);


/* ═══════════════════════════════════════════════════
   PÉTALOS CAYENDO
═══════════════════════════════════════════════════ */
function spawnPetal() {
  const el = document.createElement('div');
  el.className = 'petal-fall';
  el.style.left              = (Math.random() * 100) + 'vw';
  el.style.top               = '-12px';
  el.style.animationDuration = (10 + Math.random() * 10) + 's';
  el.style.animationDelay    = (Math.random() * 2) + 's';
  el.style.opacity           = (0.12 + Math.random() * 0.3).toString();
  el.style.transform         = `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random() * 0.9})`;
  if (Math.random() > 0.5) el.style.borderRadius = '10% 50% 10% 50%';
  document.getElementById('petalsLayer').appendChild(el);
  setTimeout(() => el.remove(), 22000);
}
setInterval(spawnPetal, 1000);


/* ═══════════════════════════════════════════════════
   MÚSICA
═══════════════════════════════════════════════════ */
const audio    = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let musicPlaying = false;

function tryPlayMusic() {
  audio.volume = 0.45;
  audio.play()
    .then(() => setMusicState(true))
    .catch(() => {});
}

function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    setMusicState(false);
  } else {
    audio.play();
    setMusicState(true);
  }
}

function setMusicState(playing) {
  musicPlaying = playing;
  musicBtn.classList.toggle('playing', playing);
}


/* ═══════════════════════════════════════════════════
   BURST AL ABRIR
═══════════════════════════════════════════════════ */
function createBurst(x, y) {
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement('div');
    spark.className = 'cursor-sparkle';
    const angle = (i / 14) * Math.PI * 2;
    const dist  = 18 + Math.random() * 45;
    spark.style.left   = x + 'px';
    spark.style.top    = y + 'px';
    spark.style.width  = spark.style.height = (1.5 + Math.random() * 2.5) + 'px';
    spark.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
    spark.style.setProperty('--ty', (Math.sin(angle) * dist).toFixed(1) + 'px');
    spark.style.animationDuration = (0.5 + Math.random() * 0.4) + 's';
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 900);
  }
}


/* ═══════════════════════════════════════════════════
   NAVEGACIÓN
═══════════════════════════════════════════════════ */
function goToFlowers(e) {
  const btn  = document.getElementById('ctaBtn');
  const rect = btn.getBoundingClientRect();
  createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

  const s1 = document.getElementById('screen1');
  const s2 = document.getElementById('screen2');
  s1.classList.add('hidden');
  setTimeout(() => {
    s2.classList.remove('hidden');
    void s2.offsetHeight;
    s2.classList.add('active');
  }, 350);
  tryPlayMusic();
}

function goToBook() {
  const s2 = document.getElementById('screen2');
  const s3 = document.getElementById('screen3');
  s2.classList.add('hidden');
  setTimeout(() => {
    s3.classList.remove('hidden');
    void s3.offsetHeight;
    s3.scrollTop = 0;
    buildReasonsList();
    initOneReasonObserver();
  }, 350);
}

function goBack() {
  const s2 = document.getElementById('screen2');
  const s3 = document.getElementById('screen3');
  s3.classList.add('hidden');
  setTimeout(() => {
    s2.classList.remove('hidden');
  }, 350);
}


/* ═══════════════════════════════════════════════════
   CUADERNO — FECHA
═══════════════════════════════════════════════════ */
function setNotebookDate() {
  const el = document.getElementById('nbDate');
  if (!el) return;
  const d  = new Date();
  const months = ['enero','febrero','marzo','abril','mayo','junio',
                  'julio','agosto','septiembre','octubre','noviembre','diciembre'];
  el.textContent = `${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
}


/* ═══════════════════════════════════════════════════
   CUADERNO — GENERAR 100 RAZONES
═══════════════════════════════════════════════════ */
let reasonsBuilt = false;

function buildReasonsList() {
  if (reasonsBuilt) return;
  reasonsBuilt = true;

  const list = document.getElementById('reasonsList');
  REASONS.forEach((text, i) => {
    const div = document.createElement('div');
    div.className = 'reason';
    div.innerHTML =
      `<span class="r-num">${String(i + 1).padStart(2, '0')}</span>` +
      `<span class="r-text">${text}</span>`;
    list.appendChild(div);
  });

  // Intersection Observer para revelar razones al hacer scroll
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  list.querySelectorAll('.reason').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 0.06}s`;
    obs.observe(el);
  });
}


/* ═══════════════════════════════════════════════════
   "1 RAZÓN PARA DEJARTE IR" — Reveal al scroll
═══════════════════════════════════════════════════ */
let oneReasonObserved = false;

function initOneReasonObserver() {
  if (oneReasonObserved) return;
  oneReasonObserved = true;

  const el = document.getElementById('oneReason');
  if (!el) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, root: document.getElementById('screen3') });

  obs.observe(el);
}


/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  animateName();
  initCursorTrail();
  initClickRipple();
  setNotebookDate();
});
