// Solid-colour overrides keep the visual system free of gradients on every breakpoint.
const solidTheme = document.createElement('style');
solidTheme.textContent = `
  .announcement{background:#f2e9ef!important}
  .brand-bloom{background:var(--rose)!important}
  .nav-button,.gradient-button{background:var(--plum)!important;border-color:var(--plum)!important}
  .hero{background:#faeee9!important}
  .bubble{background:#e6bfd0!important}
  .offset-shape{background:#f5e2e8!important}
  .gentle{background:#f7d2d0!important}
  .growth{background:#f0e1e8!important}
  .village{background:#e4d2e4!important}
  .stories{background:var(--deep)!important}
  @media (max-width:700px){
    .container{width:calc(100% - 28px)}
    .hero h1{font-size:clamp(2.35rem,11vw,3rem)}
    .hero-visual{min-height:390px}
    .hero-frame{width:78%;height:355px}
    .trust-row article{padding:14px}
    .section{padding:70px 0}
    .service-grid,.doctor-grid{grid-template-columns:1fr}
    .service-grid img{height:185px}
    .package{min-height:auto}
    .appointment-card{padding:22px 18px}
    .footer-grid{grid-template-columns:1fr}
  }
`;
document.head.appendChild(solidTheme);

// Keep the homepage and standalone pages connected through one navigation model.
const pageRoutes = {
  '#home': 'index.html#home',
  '#about': 'about.html',
  '#services': 'services.html',
  '#team': 'team.html',
  '#packages': 'packages.html',
  '#stories': 'testimonials.html',
  '#contact': 'contact.html',
  '#appointment': 'contact.html#appointment'
};
document.querySelectorAll('a[href]').forEach(link => {
  const route = pageRoutes[link.getAttribute('href')];
  if (route) link.setAttribute('href', route);
  if (link.classList.contains('login')) link.setAttribute('href', 'login.html');
});
document.querySelectorAll('img[src*="BabyCare_Website_Assets/"]').forEach((image, index) => {
  image.decoding = 'async';
  if (index > 3) image.loading = 'lazy';
});

// The original preview exports were thumbnail-sized (133–199px wide), so large
// placements looked soft. Use the sharper crops derived from the supplied visual
// reference for the hero and about artwork.
const heroImage = document.querySelector('img[alt="Mother holding her baby"]');
if (heroImage) { heroImage.src = 'BabyCare_Website_Assets/hero/hero-mother-baby-hd.jpg'; heroImage.addEventListener('error', () => { heroImage.src = 'BabyCare_Website_Assets/hero/hero-mother-baby-hd.png'; }, {once:true}); heroImage.fetchPriority = 'high'; heroImage.loading = 'eager'; }
const aboutImage = document.querySelector('img[alt="Baby Care medical team with newborn"]');
if (aboutImage) { aboutImage.src = 'BabyCare_Website_Assets/about/about-baby-care-hd.jpg'; aboutImage.addEventListener('error', () => { aboutImage.src = 'BabyCare_Website_Assets/about/about-baby-care-hd.png'; }, {once:true}); }
const collageLarge = document.querySelector('.collage-large');
if (collageLarge) { collageLarge.src = 'BabyCare_Website_Assets/hero/hero-mother-baby-hd.jpg'; collageLarge.addEventListener('error', () => { collageLarge.src = 'BabyCare_Website_Assets/hero/hero-mother-baby-hd.png'; }, {once:true}); }
const collageOne = document.querySelector('.collage-small.one');
if (collageOne) { collageOne.src = 'BabyCare_Website_Assets/about/about-baby-care-hd.jpg'; collageOne.addEventListener('error', () => { collageOne.src = 'BabyCare_Website_Assets/about/about-baby-care-hd.png'; }, {once:true}); }
const collageTwo = document.querySelector('.collage-small.two');
if (collageTwo) { collageTwo.src = 'BabyCare_Website_Assets/hero/hero-mother-baby-hd.jpg'; collageTwo.addEventListener('error', () => { collageTwo.src = 'BabyCare_Website_Assets/hero/hero-mother-baby-hd.png'; }, {once:true}); }

const storyTheme = document.createElement('style');
storyTheme.textContent = `
  .stories .story-copy,.stories .story-copy h2{color:#fff!important}
  .stories .story-copy .eyebrow{color:var(--pink)!important}
  .stories .story-copy h2 em{color:#f1a6b5!important}
  .stories .story-card{color:var(--ink)!important}
  .stories .story-card p{color:var(--ink)!important}
  .stories .story-card small{color:var(--muted)!important}
`;
document.head.appendChild(storyTheme);
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => { const open = nav?.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', open); });
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => nav?.classList.remove('open')));

document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const wasActive = trigger.classList.contains('active');
    const parent = trigger.parentElement;
    parent.querySelectorAll('.accordion-trigger').forEach(item => { item.classList.remove('active'); item.querySelector('b').textContent = '+'; });
    if (!wasActive) { trigger.classList.add('active'); trigger.querySelector('b').textContent = '−'; }
  });
});

const slides = [...document.querySelectorAll('.testimonial-slide')];
let currentSlide = 0;
const count = document.querySelector('.slide-count');
function showSlide(index){ slides.forEach((slide,i)=>slide.classList.toggle('active',i===index)); if(count) count.textContent = `0${index+1} / 0${slides.length}`; }
document.querySelector('.next')?.addEventListener('click',()=>{currentSlide=(currentSlide+1)%slides.length;showSlide(currentSlide)});
document.querySelector('.prev')?.addEventListener('click',()=>{currentSlide=(currentSlide-1+slides.length)%slides.length;showSlide(currentSlide)});

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelector('#booking-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const message = document.querySelector('#form-message');
  message.style.color = 'var(--plum)';
  message.textContent = 'Demo form validated. Connect your booking endpoint to submit requests.';
});
document.querySelector('#login-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const message = document.querySelector('#form-message');
  message.style.color = 'var(--plum)';
  message.textContent = 'Portal integration pending. Connect your secure authentication service here.';
});
