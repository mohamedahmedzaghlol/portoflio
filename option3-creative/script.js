// Particle animation
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2 + 1
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255, 107, 107, 0.6)';
  
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  
  requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Projects
const projects = [
  { title: 'Creative Portfolio', desc: 'Interactive portfolio with 3D animations', tags: ['Three.js', 'GSAP'] },
  { title: 'Music Visualizer', desc: 'Real-time audio visualization app', tags: ['Web Audio API', 'Canvas'] },
  { title: 'AR Experience', desc: 'Augmented reality web experience', tags: ['AR.js', 'WebXR'] },
  { title: 'Generative Art', desc: 'Algorithmic art generator', tags: ['p5.js', 'Canvas'] }
];

const grid = document.getElementById('projectsGrid');
projects.forEach(({ title, desc, tags }) => {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <h3>${title}</h3>
    <p>${desc}</p>
    <div class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
  `;
  grid.appendChild(card);
});

// Form
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  const msg = document.getElementById('formMsg');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 4000);
});
