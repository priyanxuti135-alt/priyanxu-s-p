const loader=document.getElementById('loader');
const loadBar=document.getElementById('loadBar');
const loadCount=document.getElementById('loadCount');
const loadText=document.getElementById('loadText');
const typeWelcome=document.getElementById('typeWelcome');
const welcome='Welcome GUYSS';
const lines=['anime boot starting...','typing welcome...','blue red motion online...','phone layout fixed...','portfolio ready.'];
let p=0,t=0;
function typeLoop(){
  if(!typeWelcome)return;
  typeWelcome.textContent=welcome.slice(0,t);
  if(t<welcome.length){t++;setTimeout(typeLoop,45)}
}
typeLoop();
const timer=setInterval(()=>{
  p=Math.min(p+3,100);
  if(loadBar)loadBar.style.width=p+'%';
  if(loadCount)loadCount.textContent=p+'%';
  if(loadText)loadText.textContent=lines[Math.min(lines.length-1,Math.floor(p/22))];
  if(p===100){clearInterval(timer);setTimeout(()=>loader&&loader.classList.add('hide'),520)}
},34);
window.addEventListener('load',()=>setTimeout(()=>loader&&loader.classList.add('hide'),3000));

const roleEl=document.getElementById('role');
const roles=['futuristic websites','cinematic videos','motion graphics','clean UI designs'];let i=0;
if(roleEl){setInterval(()=>{i=(i+1)%roles.length;roleEl.textContent=roles[i]},1600)}
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
const hero=document.getElementById('tiltHero');
if(hero&&matchMedia('(pointer:fine)').matches){window.addEventListener('mousemove',e=>{const x=(e.clientX/window.innerWidth-.5)*10;const y=(e.clientY/window.innerHeight-.5)*-10;hero.style.transform=`rotateY(${x}deg) rotateX(${y}deg)`})}


// Review slider fix: duplicate cards on desktop for seamless marquee.
const reviewTrack = document.querySelector('.review-track');
if (reviewTrack && !reviewTrack.dataset.fixed) {
  reviewTrack.dataset.fixed = 'true';
  const cards = Array.from(reviewTrack.children);
  if (cards.length && window.matchMedia('(min-width: 901px)').matches) {
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      clone.classList.remove('reveal');
      clone.setAttribute('aria-hidden', 'true');
      reviewTrack.appendChild(clone);
    });
  }
}


// ===== KASHICORE EVENTS: add your real events here =====
// Figures as published on kashicore.in
const events = [
  { img:'dandiya.jpg', name:'Alive Event', when:'Influencer campaign', result:'70+ influencers on board. Event status: success.' },
  { img:'adani.jpeg', name:'Adani BHU Art Contest', when:'Adani Group, BHU', result:'1.2M+ reach, 47% engagement.' },
  { img:'magic.jpeg', name:'OP Sharma Magic Show', when:'Show campaign', result:'10K+ leads, 18.7% engagement.' },
  { img:'srs.webp', name:'Shree Ram & Son', when:'Creator campaign', result:'3L+ reach, 20% sales lift.' }
];
const box = document.getElementById('events');
events.forEach(ev => {
  const card = document.createElement('article'); card.className = 'tile';
  const pic = document.createElement('img');
  pic.src = 'https://kashicore.in/assets/' + ev.img; pic.alt = ev.name; pic.loading = 'lazy';
  card.appendChild(pic);
  [['h3', ev.name], ['p', ev.when], ['p', ev.result]].forEach(([tag, text]) => {
    const el = document.createElement(tag); el.textContent = text; card.appendChild(el);
  });
  box.appendChild(card);
});

// Cursor glow + 3D tilt
addEventListener('pointermove', e => {
  document.documentElement.style.setProperty('--x', e.clientX + 'px');
  document.documentElement.style.setProperty('--y', e.clientY + 'px');
});
if (matchMedia('(pointer:fine)').matches) document.querySelectorAll('.project,.tile').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});

// Connected-dots background
const cv = document.getElementById('net'), cx = cv.getContext('2d');
let dots = [], mouse = { x: -999, y: -999 };
function size() {
  cv.width = innerWidth; cv.height = innerHeight;
  dots = Array.from({ length: Math.min(80, innerWidth / 16 | 0) }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height, a: Math.random() - .5, b: Math.random() - .5
  }));
}
addEventListener('resize', size);
addEventListener('pointermove', e => mouse = { x: e.clientX, y: e.clientY });
size();
(function draw() {
  cx.clearRect(0, 0, cv.width, cv.height);
  dots.forEach((d, i) => {
    d.x = (d.x + d.a * .6 + cv.width) % cv.width; d.y = (d.y + d.b * .6 + cv.height) % cv.height;
    cx.fillStyle = '#93c5fd'; cx.fillRect(d.x, d.y, 2, 2);
    [...dots.slice(i + 1), mouse].forEach(o => {
      const l = Math.hypot(d.x - o.x, d.y - o.y);
      if (l < 120) { cx.strokeStyle = `rgba(167,139,250,${(1 - l / 120) * .5})`; cx.beginPath(); cx.moveTo(d.x, d.y); cx.lineTo(o.x, o.y); cx.stroke(); }
    });
  });
  requestAnimationFrame(draw);
})();

// Fit desktop-width website previews into their cards
const fit = new ResizeObserver(list => list.forEach(({ target }) => {
  // same wide view on every device, scaled to the card's width
  const s = target.clientWidth / 1200;
  target.querySelector('iframe').style.width = target.clientWidth / s + 'px';
  // stops iPhone Safari stretching the frame to the page's full size
  const f = target.querySelector('iframe');
  f.setAttribute('scrolling', 'no');
  f.style.minWidth = f.style.maxWidth = f.style.width;
  target.style.setProperty('--s', s);
  target.querySelector('iframe').style.height = target.clientHeight / s + 'px';
}));
document.querySelectorAll('.screen.live').forEach(el => fit.observe(el));
