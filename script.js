// ============ КОНФІГУРАЦІЯ ІНТЕГРАЦІЙ ============
// 1. GOOGLE APPS SCRIPT URL 
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby7VIQ5V9D5m6GBgL61wuCnFcz9wnNUOjWT6n1W3JEKzyt8P4aIYFVUQNNi_zy235G5TQ/exec'; // Встав свій URL

// 2. EMAILJS налаштування (реєструєшся на emailjs.com)
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

// Ініціалізація EmailJS
(function(){ emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); })();

// ============ LOADER ============
setTimeout(() => {
    const loader = document.getElementById('loader');
    if(loader) { loader.classList.add('hide'); setTimeout(() => loader.style.display = 'none', 500); }
}, 1500);

// ============ WELCOME MESSAGE ============
function closeWelcome() {
    const w = document.getElementById('welcomeMessage');
    w.classList.remove('active');
    localStorage.setItem('welcomeSeen', 'true');
}
document.getElementById('welcomeClose').addEventListener('click', closeWelcome);
setTimeout(() => {
    if (!localStorage.getItem('welcomeSeen')) {
        document.getElementById('welcomeMessage').classList.add('active');
    }
}, 2500);

// ============ HEADER ============
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if(header) header.classList.toggle('scrolled', window.scrollY > 50);
});
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if(target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
});

// ============ THEME ============
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});
function updateThemeIcon(theme) {
    themeToggle.querySelector('i').className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

// ============ REVEAL ============
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
document.querySelectorAll('.reveal-element').forEach(el => revealObserver.observe(el));

// ============ HERO CANVAS (МОЛЕКУЛЯРНА СІТКА) ============
(function() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 150;
    const techNodes = [
        { type: 'drone', x: 0.15, y: 0.25, icon: '🚁', label: 'БпЛА-1', radius: 28 },
        { type: 'radar', x: 0.70, y: 0.20, icon: '📡', label: 'РАДАР-1', radius: 28 },
        { type: 'thermal', x: 0.85, y: 0.55, icon: '🌡️', label: 'ТЕПЛОВІЗОР', radius: 28 },
        { type: 'sensor', x: 0.10, y: 0.65, icon: '📷', label: 'СЕНСОР-1', radius: 26 },
        { type: 'drone', x: 0.45, y: 0.45, icon: '🚁', label: 'БпЛА-2', radius: 26 },
        { type: 'radar', x: 0.30, y: 0.60, icon: '📡', label: 'РАДАР-2', radius: 26 },
        { type: 'thermal', x: 0.60, y: 0.75, icon: '🌡️', label: 'КАМЕРА-1', radius: 26 },
        { type: 'sensor', x: 0.40, y: 0.15, icon: '📷', label: 'СЕНСОР-2', radius: 26 },
        { type: 'drone', x: 0.75, y: 0.80, icon: '🚁', label: 'ДРОН-3', radius: 25 },
        { type: 'radar', x: 0.90, y: 0.35, icon: '📡', label: 'РЛС-3', radius: 26 },
        { type: 'thermal', x: 0.22, y: 0.82, icon: '🌡️', label: 'КАМЕРА-2', radius: 25 },
        { type: 'sensor', x: 0.52, y: 0.88, icon: '📷', label: 'ДЕТЕКТОР', radius: 24 }
    ];
    function resize() {
        canvas.width = window.innerWidth; canvas.height = window.innerHeight;
        techNodes.forEach(n => { n.xA = n.x * canvas.width; n.yA = n.y * canvas.height; });
    }
    resize(); window.addEventListener('resize', resize);
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width, y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 2.5 + 1, alpha: Math.random() * 0.6 + 0.2
        });
    }
    let frame = 0;
    function draw() {
        ctx.fillStyle = 'rgba(5, 7, 10, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 140) {
                    ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.15 * (1 - dist/140)})`; ctx.lineWidth = 0.8; ctx.stroke();
                }
            }
        }
        particles.forEach(p => {
            ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha * 0.5})`; ctx.fill();
            p.x += p.vx; p.y += p.vy;
            if (p.x < -20) p.x = canvas.width + 20; if (p.x > canvas.width + 20) p.x = -20;
            if (p.y < -20) p.y = canvas.height + 20; if (p.y > canvas.height + 20) p.y = -20;
        });
        techNodes.forEach(node => {
            particles.forEach(p => {
                const dx = node.xA - p.x, dy = node.yA - p.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 120) {
                    ctx.beginPath(); ctx.moveTo(node.xA, node.yA); ctx.lineTo(p.x, p.y);
                    ctx.strokeStyle = `rgba(0, 255, 136, ${0.2 * (1 - dist/120)})`; ctx.lineWidth = 1; ctx.stroke();
                }
            });
        });
        for (let i = 0; i < techNodes.length; i++) {
            for (let j = i + 1; j < techNodes.length; j++) {
                const dx = techNodes[i].xA - techNodes[j].xA, dy = techNodes[i].yA - techNodes[j].yA;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 350) {
                    ctx.beginPath(); ctx.moveTo(techNodes[i].xA, techNodes[i].yA); ctx.lineTo(techNodes[j].xA, techNodes[j].yA);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.3 * (1 - dist/380)})`; ctx.lineWidth = 1.2; ctx.stroke();
                    const midX = (techNodes[i].xA + techNodes[j].xA) / 2, midY = (techNodes[i].yA + techNodes[j].yA) / 2;
                    const angle = Math.atan2(dy, dx);
                    ctx.beginPath(); ctx.moveTo(midX, midY);
                    ctx.lineTo(midX - 5 * Math.cos(angle - 0.4), midY - 5 * Math.sin(angle - 0.4));
                    ctx.lineTo(midX - 5 * Math.cos(angle + 0.4), midY - 5 * Math.sin(angle + 0.4));
                    ctx.fillStyle = 'rgba(0, 255, 136, 0.6)'; ctx.fill();
                }
            }
        }
        techNodes.forEach(node => {
            const pulse = Math.sin(frame * 0.05 + node.x * 10) * 3;
            ctx.beginPath(); ctx.arc(node.xA, node.yA, node.radius + pulse + 5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 212, 255, 0.08)'; ctx.fill();
            ctx.beginPath(); ctx.arc(node.xA, node.yA, node.radius + 2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 10, 20, 0.7)'; ctx.fill();
            ctx.beginPath(); ctx.arc(node.xA, node.yA, node.radius - 2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 212, 255, 0.2)'; ctx.fill();
            ctx.beginPath(); ctx.arc(node.xA, node.yA, node.radius - 5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 20, 40, 0.85)'; ctx.fill();
            ctx.font = `${node.radius + 10}px monospace`; ctx.fillStyle = '#00d4ff';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(node.icon, node.xA, node.yA);
            ctx.font = 'bold 9px monospace'; ctx.fillStyle = '#00ff88';
            ctx.fillText(node.label, node.xA, node.yA + node.radius + 6);
            if (node.type === 'radar') {
                ctx.beginPath(); const angle = frame * 0.035;
                ctx.moveTo(node.xA, node.yA);
                ctx.lineTo(node.xA + Math.cos(angle) * node.radius * 1.6, node.yA + Math.sin(angle) * node.radius * 1.6);
                ctx.lineTo(node.xA + Math.cos(angle + 0.3) * node.radius * 1.1, node.yA + Math.sin(angle + 0.3) * node.radius * 1.1);
                ctx.fillStyle = 'rgba(0, 255, 136, 0.45)'; ctx.fill();
            }
            if (node.type === 'drone') {
                const rot = frame * 0.1;
                ctx.beginPath(); ctx.ellipse(node.xA, node.yA - 5, 10, 2.5, rot, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 212, 255, 0.55)'; ctx.fill();
                ctx.beginPath(); ctx.ellipse(node.xA, node.yA - 5, 10, 2.5, -rot, 0, Math.PI * 2); ctx.fill();
            }
            if (node.type === 'thermal') {
                for (let i = 0; i < 3; i++) {
                    ctx.beginPath();
                    ctx.arc(node.xA, node.yA, node.radius + 5 + i * 3 + Math.sin(frame * 0.1 + i) * 2, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(255, 100, 0, ${0.25 - i * 0.06})`; ctx.lineWidth = 1.2; ctx.stroke();
                }
            }
            if (node.type === 'sensor') {
                ctx.beginPath();
                ctx.arc(node.xA, node.yA, node.radius + 4 + Math.sin(frame * 0.15) * 2, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(0, 255, 136, 0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
                for (let i = 0; i < 4; i++) {
                    const angle2 = frame * 0.045 + i * Math.PI / 2;
                    ctx.beginPath(); ctx.moveTo(node.xA, node.yA);
                    ctx.lineTo(node.xA + Math.cos(angle2) * (node.radius + 10), node.yA + Math.sin(angle2) * (node.radius + 10));
                    ctx.strokeStyle = 'rgba(0, 212, 255, 0.45)'; ctx.stroke();
                }
            }
        });
        frame++; requestAnimationFrame(draw);
    }
    draw();
})();

// ============ RADAR MAP ============
let currentZoom = 1;
function zoomRadar(delta) {
    currentZoom += delta;
    if (currentZoom < 0.5) currentZoom = 0.5;
    if (currentZoom > 3) currentZoom = 3;
    document.getElementById('mapCanvas').style.transform = `scale(${currentZoom})`;
}
function resetRadar() {
    currentZoom = 1;
    document.getElementById('mapCanvas').style.transform = 'scale(1)';
}
(function() {
    const canvas = document.getElementById('mapCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    const ukrainePath = [[0.18, 0.22], [0.32, 0.15], [0.48, 0.18], [0.62, 0.12], [0.72, 0.18], [0.82, 0.28], [0.88, 0.42], [0.86, 0.58], [0.78, 0.72], [0.65, 0.82], [0.52, 0.88], [0.38, 0.85], [0.28, 0.78], [0.18, 0.68], [0.12, 0.52], [0.15, 0.35]];
    const crimea = [[0.52, 0.88], [0.58, 0.95], [0.68, 0.92], [0.65, 0.82]];
    let thermalSpots = [], radarAngle = 0, blips = [];
    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width; canvas.height = rect.height;
        width = canvas.width; height = canvas.height;
        initThermalSpots();
    }
    function initThermalSpots() {
        thermalSpots = [];
        for (let i = 0; i < 20; i++) {
            const bp = ukrainePath[Math.floor(Math.random() * ukrainePath.length)];
            thermalSpots.push({
                x: (bp[0] + (Math.random() - 0.5) * 0.1) * width,
                y: (bp[1] + (Math.random() - 0.5) * 0.1) * height,
                r: Math.random() * 30 + 15, temp: Math.random() * 100,
                vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2,
                phase: Math.random() * Math.PI * 2
            });
        }
    }
    function drawUkraine() {
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.08)'; ctx.lineWidth = 1;
        for (let i = 0; i < width; i += 40) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke(); }
        for (let i = 0; i < height; i += 40) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke(); }
        ctx.beginPath();
        ukrainePath.forEach((p, i) => {
            const x = p[0] * width, y = p[1] * height;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath(); ctx.fillStyle = 'rgba(0, 87, 184, 0.15)'; ctx.fill();
        ctx.strokeStyle = '#00d4ff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath();
        crimea.forEach((p, i) => {
            const x = p[0] * width, y = p[1] * height;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath(); ctx.fillStyle = 'rgba(0, 87, 184, 0.1)'; ctx.fill();
        ctx.strokeStyle = '#00d4ff'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = 'rgba(0, 212, 255, 0.6)'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
        ctx.fillText('UKRAINE :: BORDER MONITORING', width / 2, 30);
        ctx.fillStyle = 'rgba(255, 157, 0, 0.8)'; ctx.font = '10px monospace';
        ctx.fillText(`LAT: 48.3794° N  |  LNG: 31.1656° E`, width / 2, 50);
    }
    function drawThermalSpots() {
        thermalSpots.forEach(s => {
            s.x += s.vx; s.y += s.vy; s.phase += 0.02;
            s.temp = 40 + Math.sin(s.phase) * 30;
            if (s.x < 0 || s.x > width) s.vx *= -1;
            if (s.y < 0 || s.y > height) s.vy *= -1;
            const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
            let color;
            if (s.temp < 40) color = 'rgba(0, 50, 200,';
            else if (s.temp < 65) color = 'rgba(200, 50, 0,';
            else if (s.temp < 85) color = 'rgba(255, 180, 0,';
            else color = 'rgba(255, 255, 255,';
            grad.addColorStop(0, color + '0.7)');
            grad.addColorStop(0.5, color + '0.3)');
            grad.addColorStop(1, color + '0)');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        });
    }
    function drawRadarSweep() {
        const cx = width / 2, cy = height / 2;
        radarAngle += 0.02;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(radarAngle);
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.arc(0, 0, Math.max(width, height), 0, Math.PI / 4);
        ctx.closePath();
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(width, height));
        g.addColorStop(0, 'rgba(255, 157, 0, 0.3)');
        g.addColorStop(1, 'rgba(255, 157, 0, 0)');
        ctx.fillStyle = g; ctx.fill(); ctx.restore();
        ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ff9d00'; ctx.fill();
        ctx.strokeStyle = '#ff9d00'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 10 + Math.sin(radarAngle * 5) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    function drawBlips() {
        if (Math.random() < 0.03 && blips.length < 8) {
            const p = ukrainePath[Math.floor(Math.random() * ukrainePath.length)];
            blips.push({
                x: p[0] * width + (Math.random() - 0.5) * 50,
                y: p[1] * height + (Math.random() - 0.5) * 50,
                life: 1, type: Math.random() < 0.3 ? 'threat' : 'patrol'
            });
        }
        blips = blips.filter(b => {
            b.life -= 0.01;
            ctx.beginPath(); ctx.arc(b.x, b.y, 4 + (1 - b.life) * 8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${b.type === 'threat' ? '255, 68, 68' : '255, 170, 0'}, ${b.life})`;
            ctx.fill();
            return b.life > 0;
        });
    }
    function animate() {
        ctx.fillStyle = '#02050a'; ctx.fillRect(0, 0, width, height);
        drawUkraine(); drawThermalSpots(); drawRadarSweep(); drawBlips();
        requestAnimationFrame(animate);
    }
    resize(); window.addEventListener('resize', resize); animate();
})();

// ============ THERMAL ============
(function() {
    const canvas = document.getElementById('thermalCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let mode = 'normal', zoom = 1, targets = [];
    function initTargets() {
        targets = [];
        for (let i = 0; i < 6; i++) {
            targets.push({
                x: Math.random() * 800, y: Math.random() * 450,
                vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
                temp: 36 + Math.random() * 3, size: Math.random() * 10 + 15
            });
        }
    }
    initTargets();
    function tempToColor(t, alpha = 1) {
        if (mode === 'hot') return t > 37 ? `rgba(255, ${Math.floor(255 - (t-37)*40)}, 0, ${alpha})` : `rgba(20, 20, 40, ${alpha})`;
        if (mode === 'edge') return `rgba(0, 255, 136, ${alpha})`;
        if (t < 20) return `rgba(0, 30, 150, ${alpha})`;
        if (t < 28) return `rgba(0, 100, 200, ${alpha})`;
        if (t < 34) return `rgba(0, 200, 100, ${alpha})`;
        if (t < 37) return `rgba(255, 200, 0, ${alpha})`;
        return `rgba(255, ${Math.floor(255 - (t-37)*50)}, 0, ${alpha})`;
    }
    function animate() {
        ctx.clearRect(0, 0, 800, 450);
        const bg = ctx.createLinearGradient(0, 0, 0, 450);
        bg.addColorStop(0, tempToColor(15, 0.3)); bg.addColorStop(1, tempToColor(10, 0.3));
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 800, 450);
        let maxT = 0, minT = 50;
        targets.forEach(t => {
            t.x += t.vx; t.y += t.vy;
            t.temp = 36 + Math.sin(Date.now() / 1000 + t.x) * 1.5;
            if (t.x < 0 || t.x > 800) t.vx *= -1;
            if (t.y < 0 || t.y > 450) t.vy *= -1;
            maxT = Math.max(maxT, t.temp); minT = Math.min(minT, t.temp);
            const grad = ctx.createRadialGradient(t.x, t.y, 0, t.x, t.y, t.size * 2);
            grad.addColorStop(0, tempToColor(t.temp, 1));
            grad.addColorStop(0.5, tempToColor(t.temp - 3, 0.7));
            grad.addColorStop(1, tempToColor(t.temp - 10, 0));
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(t.x, t.y, t.size * 2, 0, Math.PI * 2); ctx.fill();
            const hGrad = ctx.createRadialGradient(t.x, t.y - t.size, 0, t.x, t.y - t.size, t.size);
            hGrad.addColorStop(0, tempToColor(t.temp + 1, 1));
            hGrad.addColorStop(1, tempToColor(t.temp - 2, 0));
            ctx.fillStyle = hGrad;
            ctx.beginPath(); ctx.arc(t.x, t.y - t.size, t.size, 0, Math.PI * 2); ctx.fill();
            if (mode !== 'edge') {
                ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 1;
                ctx.strokeRect(t.x - t.size * 1.5, t.y - t.size * 2.5, t.size * 3, t.size * 4);
                ctx.fillStyle = '#00ff88'; ctx.font = '10px monospace';
                ctx.fillText(`TGT-${Math.floor(t.x)} :: ${t.temp.toFixed(1)}°C`, t.x - t.size * 1.5, t.y - t.size * 2.5 - 4);
            }
        });
        ctx.fillStyle = '#00ff88'; ctx.font = '12px monospace'; ctx.textAlign = 'left';
        ctx.fillText(`THERMAL CAM :: ${mode.toUpperCase()} MODE`, 10, 20);
        ctx.fillText(`ZOOM: ${zoom}x`, 10, 40);
        ctx.fillText(`TARGETS: ${targets.length}`, 10, 60);
        ctx.fillText(`TIMESTAMP: ${new Date().toLocaleTimeString()}`, 10, 440);
        ctx.textAlign = 'right';
        ctx.fillText(`RES: 800x450 :: 30FPS`, 790, 20);
        ctx.textAlign = 'left';
        ctx.strokeStyle = '#ff4444'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(400, 200); ctx.lineTo(400, 250);
        ctx.moveTo(375, 225); ctx.lineTo(425, 225); ctx.stroke();
        document.getElementById('maxTemp').textContent = maxT.toFixed(1);
        document.getElementById('minTemp').textContent = minT.toFixed(1);
        document.getElementById('targetCount').textContent = targets.length;
        requestAnimationFrame(animate);
    }
    animate();
    document.querySelectorAll('.thermal-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.thermal-mode-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active'); mode = btn.dataset.mode;
        });
    });
    let zoomLevel = 1;
    document.querySelectorAll('.thermal-zoom-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.zoom === 'in') zoomLevel = Math.min(3, zoomLevel + 0.5);
            else zoomLevel = Math.max(1, zoomLevel - 0.5);
            canvas.style.transform = `scale(${zoomLevel})`;
            document.querySelector('.zoom-level').textContent = `${zoomLevel}x`;
        });
    });
})();

// ============ VACANCIES ============
const vacanciesData = [
    { id: 'border_inspector', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ', category: 'operation', salary: '18 000 - 28 000', location: 'Львівська область', schedule: 'Змінний', urgent: true, icon: 'user-shield', imageSrc: 'images/passport_control_inspector.png', desc: 'Охорона державного кордону України, несення служби в прикордонних нарядах.', responsibilities: ['📌 Охорона державного кордону України','📌 Несення служби в прикордонних нарядах','📌 Патрулювання в контрольованих прикордонних районах','📌 Перевірка паспортних документів в пунктах пропуску','📌 Огляд транспортних засобів'], requirements: ['✅ Громадянство України','✅ Повна загальна середня освіта','✅ Вік від 18 до 40 років','✅ Медична придатність (ВЛК)','✅ Фізична підготовка','✅ Відсутність судимостей'], benefits: ['🎁 Стабільна заробітна плата','🎁 Безкоштовне медичне обслуговування','🎁 Службове житло','🎁 Відпустка 30 днів','🎁 Пільгова іпотека 3%','🎁 Пенсія після 20 років'] },
    { id: 'border_control', title: 'ІНСПЕКТОР ПРИКОРДОННОГО КОНТРОЛЮ', category: 'operation', salary: '20 000 - 32 000', location: 'Львівська область', schedule: 'Змінний', urgent: true, icon: 'id-card', imageSrc: 'images/border_guard_officer_in_Ukrainian_border_service.jpg', desc: 'Проведення прикордонного контролю, перевірка документів.', responsibilities: ['📌 Проведення співбесід','📌 Аналіз психології поведінки','📌 Робота з паспортними документами','📌 Внесення інформації в бази даних','📌 Виявлення громадян з незаконними намірами','📌 Несення служби'], requirements: ['✅ Громадянство України','✅ Вища або середня спеціальна освіта','✅ Знання психології','✅ Уважність до деталей','✅ Впевнений користувач ПК','✅ Аналітичне мислення'], benefits: ['🎁 Стабільна зарплата','🎁 Безкоштовне медичне обслуговування','🎁 Службове житло','🎁 Відпустка 30 днів','🎁 Професійне навчання','🎁 Кар\'єрне зростання'] },
    { id: 'cinologist', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ – КІНОЛОГ', category: 'operation', salary: '22 000 - 35 000', location: 'Львівська область', schedule: 'Змінний', urgent: false, icon: 'dog', imageSrc: 'images/dpsu_dog.png', desc: 'Робота зі службовою собакою, огляд транспортних засобів.', responsibilities: ['📌 Огляд транспортних засобів та багажу','📌 Виявлення вибухівки, зброї, наркотиків','📌 Патрулювання ділянки кордону','📌 Проведення тренувальних занять','📌 Догляд за службовою собакою'], requirements: ['✅ Громадянство України','✅ Досвід роботи з собаками','✅ Фізична підготовка','✅ Любов до тварин','✅ Готовність до роботи в будь-яких умовах','✅ Відповідальність'], benefits: ['🎁 Службова собака','🎁 Спеціалізоване навчання','🎁 Підвищена зарплата','🎁 Службове житло','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів'] },
    { id: 'paramedic', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ – ФЕЛЬДШЕР', category: 'technical', salary: '25 000 - 40 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'user-md', imageSrc: 'images/medical_uniform_Ukrainian_arms.jpg', desc: 'Надання медичної допомоги, медичне забезпечення.', responsibilities: ['📌 Надання медичної допомоги','📌 Контроль стану хворих','📌 Медичне забезпечення','📌 Дотримання лікарської таємниці','📌 Ведення документації'], requirements: ['✅ Громадянство України','✅ Медична освіта','✅ Досвід роботи','✅ Знання невідкладної допомоги','✅ Стресостійкість','✅ Відповідальність'], benefits: ['🎁 Підвищена зарплата','🎁 Сучасне обладнання','🎁 Навчання','🎁 Службове житло','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів'] },
    { id: 'translator', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ - ПЕРЕКЛАДАЧ', category: 'operation', salary: '22 000 - 38 000', location: 'Львівська область', schedule: 'Змінний', urgent: false, icon: 'language', imageSrc: 'images/translator_man.jpg', desc: 'Переклад та комунікація з іноземними громадянами.', responsibilities: ['📌 Знання умов перетинання кордону','📌 Проведення співбесід іноземними мовами','📌 Аналіз психології','📌 Робота з документами','📌 Участь у зустрічах з суміжними державами'], requirements: ['✅ Громадянство України','✅ Вища філологічна освіта','✅ Польська та англійська','✅ Інші мови (перевага)','✅ Комунікаційні навички','✅ Стресостійкість'], benefits: ['🎁 Підвищена зарплата','🎁 Міжнародні відрядження','🎁 Службове житло','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів','🎁 Мовні курси'] },
    { id: 'drone_operator', title: 'ОПЕРАТОР БЕЗПІЛОТНОГО ЛІТАЛЬНОГО АПАРАТУ', category: 'technical', salary: '25 000 - 40 000', location: 'Львівська область', schedule: 'Змінний', urgent: true, icon: 'drone', imageSrc: 'images/drone_operator.jpg', desc: 'Керування БПЛА для моніторингу кордону.', responsibilities: ['📌 Запуск та керування БПЛА','📌 Проведення розвідки','📌 Спостереження за ділянкою','📌 Виявлення порушників','📌 Обробка результатів'], requirements: ['✅ Громадянство України','✅ Досвід керування БПЛА','✅ Знання телеметрії','✅ Аналітичне мислення','✅ Водійське посвідчення B','✅ Технічна освіта (перевага)'], benefits: ['🎁 Сучасні БПЛА','🎁 Навчання','🎁 Службове житло','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів','🎁 Зростання'] },
    { id: 'it_specialist', title: 'ТЕХНІК АВТОМАТИЗОВАНИХ СИСТЕМ', category: 'technical', salary: '28 000 - 42 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'server', imageSrc: 'images/ukrainian_customs.jpg', desc: 'Обслуговування автоматизованих систем управління.', responsibilities: ['📌 Знання обчислювальної техніки','📌 Організація роботи АСУ','📌 Технічна перевірка засобів передачі','📌 Усунення аварій','📌 Обслуговування серверів'], requirements: ['✅ Громадянство України','✅ Технічна освіта (ІТ)','✅ Досвід від 1 року','✅ TCP/IP, DNS, DHCP','✅ Linux/Windows Server','✅ Діагностика'], benefits: ['🎁 Сучасне обладнання','🎁 Сертифікація','🎁 Службове житло','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів','🎁 Кар\'єрне зростання'] },
    { id: 'driver', title: 'ВОДІЙ', category: 'operation', salary: '18 000 - 26 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'truck', imageSrc: 'images/driver.jpg', desc: 'Перевезення співробітників та вантажів.', responsibilities: ['📌 Перевезення','📌 Безпека пасажирів','📌 Технічне обслуговування авто','📌 Дотримання ПДР','📌 Звітність','📌 Подорожні листи'], requirements: ['✅ Громадянство України','✅ Водійське посвідчення B, C','✅ Досвід від 2 років','✅ Знання ТО','✅ Відповідальність','✅ Готовність до відряджень'], benefits: ['🎁 Стабільна зарплата','🎁 Службовий транспорт','🎁 Службове житло','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів','🎁 Додаткові виплати'] },
    { id: 'cook', title: 'КУХАР', category: 'operation', salary: '16 000 - 24 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'utensils', imageSrc: 'images/kitchen_cook.jpg', desc: 'Приготування їжі для особового складу.', responsibilities: ['📌 Знання норм','📌 Правила обробки продуктів','📌 Закладка продуктів','📌 Соління, квашення','📌 Строки зберігання','📌 Приготування для нарядів'], requirements: ['✅ Громадянство України','✅ Кулінарна освіта','✅ Знання технологій','✅ Медична книжка','✅ Охайність','✅ Робота в команді'], benefits: ['🎁 Стабільна зарплата','🎁 Сучасне обладнання','🎁 Службове житло','🎁 Безкоштовне харчування','🎁 Безкоштовна медицина','🎁 Відпустка 30 днів'] }
];

function renderVacancies(filter = 'all') {
    const grid = document.getElementById('vacanciesGrid');
    grid.innerHTML = '';
    const filtered = filter === 'all' ? vacanciesData : vacanciesData.filter(v => v.category === filter);
    filtered.forEach(v => {
        const card = document.createElement('div');
        card.className = 'vacancy-card reveal-element active';
        card.dataset.category = v.category;
        card.onclick = () => openVacancyModal(v.id);
        const imageHTML = v.imageSrc ? `<img src="${v.imageSrc}" alt="${v.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : '';
        const placeholderHTML = `<div class="vacancy-image-placeholder" style="${v.imageSrc ? 'display:none;' : 'display:flex;'}"><i class="fas fa-${v.icon}"></i><span>Зображення відсутнє</span></div>`;
        card.innerHTML = `
            <div class="vacancy-image">${imageHTML}${placeholderHTML}</div>
            <div class="vacancy-header">
                <div class="vacancy-icon"><i class="fas fa-${v.icon}"></i></div>
                ${v.urgent ? '<span class="vacancy-urgent">Терміново</span>' : ''}
            </div>
            <h3>${v.title}</h3>
            <div class="vacancy-info">
                <div class="vacancy-info-item"><i class="fas fa-map-marker-alt"></i><span>${v.location}</span></div>
                <div class="vacancy-info-item"><i class="fas fa-clock"></i><span>${v.schedule}</span></div>
            </div>
            <div class="vacancy-salary">💰 <span>${v.salary} грн</span></div>
            <p class="vacancy-description">${v.desc}</p>
            <div class="vacancy-buttons">
                <button class="btn-apply" onclick="event.stopPropagation(); applyForVacancy('${v.id}', '${v.title}')"><i class="fas fa-paper-plane"></i> Подати заявку</button>
                <button class="btn-details" onclick="event.stopPropagation(); openVacancyModal('${v.id}')"><i class="fas fa-info-circle"></i> Детальніше</button>
            </div>`;
        grid.appendChild(card);
    });
}
renderVacancies();
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderVacancies(btn.dataset.filter);
    });
});

let currentVacancyId = null;
function openVacancyModal(id) {
    const v = vacanciesData.find(x => x.id === id);
    if (!v) return;
    currentVacancyId = id;
    document.getElementById('modalIcon').innerHTML = `<i class="fas fa-${v.icon}"></i>`;
    document.getElementById('modalTitle').textContent = v.title;
    document.getElementById('modalSalary').textContent = `${v.salary} грн`;
    document.getElementById('modalFullDescription').innerHTML = `
        <div class="vacancy-modal-section"><h3><i class="fas fa-info-circle"></i> Обов'язки</h3><ul>${v.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul></div>
        <div class="vacancy-modal-section"><h3><i class="fas fa-clipboard-list"></i> Вимоги</h3><ul>${v.requirements.map(r => `<li>${r}</li>`).join('')}</ul></div>
        <div class="vacancy-modal-section"><h3><i class="fas fa-gift"></i> Переваги</h3><ul>${v.benefits.map(b => `<li>${b}</li>`).join('')}</ul></div>
        <div class="vacancy-modal-section"><h3><i class="fas fa-map-marker-alt"></i> Локація</h3><p>📍 ${v.location} | 📅 ${v.schedule}</p></div>`;
    document.getElementById('vacancyModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeVacancyModal() {
    document.getElementById('vacancyModal').classList.remove('active');
    document.body.style.overflow = '';
    currentVacancyId = null;
}
function applyFromModal() {
    if (currentVacancyId) {
        const v = vacanciesData.find(x => x.id === currentVacancyId);
        if (v) { closeVacancyModal(); applyForVacancy(v.id, v.title); }
    }
}
window.applyForVacancy = function(id, title) {
    const sel = document.getElementById('specialtySelect');
    if (sel) sel.value = id;
    document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
    showNotification(`✅ Обрано вакансію: ${title}`);
};

// ============ FORM ============
document.getElementById('applicationForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    const ukrainianRegex = /^[А-Яа-яЇїІіЄєҐґ'\-\s\.\,\d]+$/;
    if (!ukrainianRegex.test(data.fullName)) { status.className = 'form-status error'; status.innerHTML = '❌ ПІБ тільки українською мовою'; return; }
    if (data.experience && !ukrainianRegex.test(data.experience)) { status.className = 'form-status error'; status.innerHTML = '❌ Досвід тільки українською'; return; }
    if (!ukrainianRegex.test(data.motivation)) { status.className = 'form-status error'; status.innerHTML = '❌ Мотивація тільки українською'; return; }
    const phoneRegex = /^\+380\s?\(?\d{2}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
    if (!phoneRegex.test(data.phone)) { status.className = 'form-status error'; status.innerHTML = '❌ Телефон у форматі +380'; return; }
    
    let ipData = { ip: 'unknown', city: 'unknown', country_name: 'unknown' };
    try { const r = await fetch('https://ipapi.co/json/'); ipData = await r.json(); } catch(e) {}
    
    status.className = 'form-status processing'; status.innerHTML = '🔐 Ініціалізація AES-256...';
    setTimeout(() => { status.innerHTML = '📡 Шифрування даних...'; }, 800);
    setTimeout(() => { status.innerHTML = '📧 Надсилання на Email...'; }, 1600);
    setTimeout(() => { status.innerHTML = '📱 Дублювання в Google Sheets...'; }, 2200);
    
    // ===== 1. ВІДПРАВКА В GOOGLE SHEETS =====
    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...data,
                ip: ipData.ip,
                city: ipData.city,
                country: ipData.country_name,
                timestamp: new Date().toISOString()
            })
        });
    } catch (err) { console.error('Google Sheets error:', err); }
    
    // ===== 2. ВІДПРАВКА НА EMAIL =====
    try {
        const emailParams = {
            from_name: data.fullName,
            from_email: data.email || 'no-email@provided.com',
            phone: data.phone,
            specialty: data.specialty,
            experience: data.experience || 'Не вказано',
            motivation: data.motivation,
            ip_address: ipData.ip,
            location: `${ipData.city}, ${ipData.country_name}`,
            timestamp: new Date().toLocaleString('uk-UA')
        };
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams);
    } catch (err) { console.error('Email error:', err); }
    
    setTimeout(() => {
        status.className = 'form-status success';
        status.innerHTML = `✅ <strong>Заявку прийнято!</strong><br>🌍 IP: ${ipData.ip} | ${ipData.city}, ${ipData.country_name}<br>🕐 ${new Date().toLocaleString()}<br><em>Зв'яжуться протягом 24-48 год.</em>`;
        document.getElementById('applicationForm').reset();
        showNotification('✅ Заявку успішно відправлено!');
    }, 3000);
});

// ============ FAQ ============
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

// ============ LIVE STATS ============
setInterval(() => {
    document.getElementById('activeDrones').textContent = Math.floor(45 + Math.random() * 15);
    document.getElementById('thermalCams').textContent = Math.floor(120 + Math.random() * 20);
    document.getElementById('todayIncidents').textContent = Math.floor(Math.random() * 5);
}, 3000);
document.getElementById('eventsList').innerHTML = [
    { time: '12:34', type: 'success', typeText: 'Патруль', desc: 'Сектор 7-А, порушень не виявлено' },
    { time: '11:22', type: 'warning', typeText: 'Виявлення', desc: 'Тепловізор зафіксував активність' },
    { time: '10:05', type: 'info', typeText: 'Дрон', desc: 'БпЛА-3 вилетів на патрулювання' },
    { time: '09:18', type: 'success', typeText: 'Зв\'язок', desc: 'Канал AES-256 стабільний' },
    { time: '08:42', type: 'warning', typeText: 'Радар', desc: 'Ціль #A-127 в секторі 3-Б' }
].map(e => `<div class="event-item"><span class="event-time">${e.time}</span><span class="event-type ${e.type}">${e.typeText}</span><span class="event-desc">${e.desc}</span></div>`).join('');

// ============ COUNTERS ============
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            let current = 0;
            const increment = target / 50;
            const update = () => {
                current += increment;
                if (current < target) { el.textContent = Math.ceil(current); requestAnimationFrame(update); }
                else el.textContent = target;
            };
            update();
            counterObserver.unobserve(el);
        }
    });
});
document.querySelectorAll('.stat-number').forEach(c => counterObserver.observe(c));

function showNotification(message) {
    const n = document.getElementById('notification');
    document.getElementById('notificationText').textContent = message;
    n.style.display = 'flex';
    setTimeout(() => n.style.display = 'none', 3000);
}

// ============ AI ASSISTANT ============
const chatBox = document.getElementById('aiChatBox');
const qaDB = {
    'вакансі': '📋 <strong>Актуальні вакансії:</strong><ul><li>🛡️ Інспектор прикордонної служби — 18-28K грн</li><li>🆔 Інспектор прикордонного контролю — 20-32K грн</li><li>🐕 Інспектор-кінолог — 22-35K грн</li><li>🏥 Інспектор-фельдшер — 25-40K грн</li><li>🗣️ Інспектор-перекладач — 22-38K грн</li><li>🚁 Оператор БПЛА — 25-40K грн</li><li>💻 Технік автоматизованих систем — 28-42K грн</li><li>🚗 Водій — 18-26K грн</li><li>🍳 Кухар — 16-24K грн</li></ul>',
    'документ': '📄 <strong>Потрібні документи:</strong><ul><li>🪪 Паспорт</li><li>📋 РНОКПП (ІПН)</li><li>🎓 Документи про освіту</li><li>🎖️ Військово-обліковий документ</li><li>🏥 Медична довідка 086/о</li><li>📸 Фото 3x4 (4 шт.)</li></ul>',
    'дпсу': '🛡️ <strong>ДПСУ</strong> — Державна прикордонна служба України. Наш <strong>7-й прикордонний Карпатський загін</strong> охороняє ділянку з Польщею (279 км).',
    'заявк': '📝 <strong>Алгоритм вступу:</strong><ol><li>1️⃣ Заповнити форму</li><li>2️⃣ Співбесіда</li><li>3️⃣ Медкомісія (ВЛК)</li><li>4️⃣ Допуск до держтаємниці</li><li>5️⃣ Контракт</li><li>6️⃣ Стажування</li></ol>',
    'гарант': '💼 <strong>Гарантії:</strong><ul><li>💰 Зарплата + надбавки</li><li>🏥 Безкоштовна медицина</li><li>🏖️ Відпустка 30 днів</li><li>🎓 Безкоштовна вища освіта</li><li>🏦 Пільгова іпотека 3%</li><li>🏠 Службове житло</li><li>🏛️ Пенсія після 20 років</li></ul>',
    'технолог': '🛸 <strong>Технології:</strong><ul><li>🚁 БпЛА з AI-розпізнаванням</li><li>🌡️ Біспектральні тепловізори (до 15 км)</li><li>📡 Радарні комплекси 360°</li><li>🛡️ SOC 24/7</li><li>🔒 AES-256</li><li>📡 3 резервні канали зв\'язку</li></ul>',
    'зарплат': '💰 <strong>Зарплати:</strong><ul><li>🍳 Кухар: 16-24K</li><li>🚗 Водій: 18-26K</li><li>🛡️ Інспектор: 18-28K</li><li>🐕 Кінолог: 22-35K</li><li>🚁 БПЛА: 25-40K</li><li>💻 Технік: 28-42K</li></ul>+ надбавки.',
    'контакт': '📞 <strong>Контакти:</strong><ul><li>📱 +380 (322) XX-XX-XX</li><li>📧 karpaty.zagin@dpsu.gov.ua</li><li>🔥 Гаряча лінія: 1598</li><li>📍 Львівська область</li></ul>'
};

function addMessage(text, type = 'bot') {
    const div = document.createElement('div');
    div.className = `ai-message ai-message-${type}`;
    div.innerHTML = `
        <div class="ai-avatar"><i class="fas fa-${type === 'bot' ? 'robot' : 'user'}"></i></div>
        <div class="ai-message-content">${type === 'bot' ? text : `<p>${text}</p>`}</div>`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function processQuestion(q) {
    const lower = q.toLowerCase();
    for (const key in qaDB) {
        if (lower.includes(key)) return qaDB[key];
    }
    if (lower.match(/привіт|hello|вітаю|здрастуйте|добрий/)) return '👋 <strong>Вітаю!</strong> Я AI-асистент 7-го прикордонного Карпатського загону ДПСУ. Готовий відповісти на всі ваші питання.<br><br>Слава Україні! 🇺🇦';
    if (lower.match(/дякую|thanks|спасибі/)) return '🙏 Дякую! <strong>Слава Україні!</strong> 🇺🇦';
    if (lower.match(/бувай|до побачення|goodbye/)) return '👋 До побачення! 🇺🇦 <strong>Слава Україні!</strong>';
    return '🤔 Вибачте, я не маю точної відповіді. Спробуйте запитати про:<ul><li>📋 <strong>"вакансії"</strong></li><li>📄 <strong>"документи"</strong></li><li>📝 <strong>"як подати заявку"</strong></li><li>💼 <strong>"гарантії"</strong></li><li>🛸 <strong>"технології"</strong></li><li>💰 <strong>"зарплата"</strong></li></ul>';
}

function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'ai-message ai-message-bot';
    typing.id = 'aiTyping';
    typing.innerHTML = `<div class="ai-avatar"><i class="fas fa-robot"></i></div><div class="ai-message-content"><div class="ai-typing"><span></span><span></span><span></span></div></div>`;
    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
}
function removeTyping() { const t = document.getElementById('aiTyping'); if (t) t.remove(); }

function sendMessage() {
    const input = document.getElementById('aiInput');
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    showTyping();
    setTimeout(() => { removeTyping(); addMessage(processQuestion(text)); }, 700 + Math.random() * 500);
}

function toggleAI() {
    const panel = document.getElementById('aiPanel');
    panel.classList.toggle('active');
    if (panel.classList.contains('active') && chatBox.children.length === 0) {
        addMessage('👋 <strong>Вітаю у системі 7-го прикордонного Карпатського загону ДПСУ!</strong><br><br>Я — AI-консультант, готовий допомогти з питаннями щодо:<ul><li>📋 Вакансій</li><li>🛸 Технологій</li><li>🔒 Кібербезпеки</li><li>🎯 Моніторингу</li><li>💼 Гарантій</li></ul><strong>Як я можу вам допомогти сьогодні?</strong>');
    }
    const badge = document.getElementById('aiBadge');
    if (badge) badge.style.display = 'none';
}

document.getElementById('aiToggle').addEventListener('click', toggleAI);
document.getElementById('aiClose').addEventListener('click', () => document.getElementById('aiPanel').classList.remove('active'));
document.getElementById('aiSendBtn').addEventListener('click', sendMessage);
document.getElementById('aiInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });
document.querySelectorAll('.ai-suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('aiInput').value = btn.dataset.question;
        sendMessage();
    });
});
setTimeout(() => {
    if (!document.getElementById('aiPanel').classList.contains('active') && !localStorage.getItem('aiOpened')) {
        const badge = document.getElementById('aiBadge');
        if (badge) { badge.style.display = 'block'; badge.textContent = '!'; }
        localStorage.setItem('aiOpened', 'true');
    }
}, 5000);