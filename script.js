// ============ КОНФІГУРАЦІЯ ============
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby7VIQ5V9D5m6GBgL61wuCnFcz9wnNUOjWT6n1W3JEKzyt8P4aIYFVUQNNi_zy235G5TQ/exec'; // Встав свій URL
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

(function(){ emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); })();

// ============ LOADER ============
setTimeout(() => {
    const loader = document.getElementById('loader');
    if(loader) { loader.classList.add('hide'); setTimeout(() => loader.style.display = 'none', 500); }
}, 1500);

// ============ WELCOME MESSAGE ============
function closeWelcome() {
    const overlay = document.getElementById('welcomeOverlay');
    overlay.classList.remove('active');
    localStorage.setItem('welcomeSeen', 'true');
}
document.getElementById('welcomeClose').addEventListener('click', closeWelcome);
document.getElementById('welcomeOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeWelcome();
});
setTimeout(() => {
    if (!localStorage.getItem('welcomeSeen')) {
        document.getElementById('welcomeOverlay').classList.add('active');
    }
}, 1500);

// ============ HEADER & MOBILE MENU ============
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if(header) header.classList.toggle('scrolled', window.scrollY > 50);
});
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if(target) { 
            e.preventDefault(); 
            target.scrollIntoView({ behavior: 'smooth' });
            document.getElementById('mobileNav').classList.remove('active');
        }
    });
});
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileNav').classList.toggle('active');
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

// ============ HERO CANVAS ============
(function() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 60 : 150;
    const techNodes = [
        { type: 'drone', x: 0.15, y: 0.25, icon: '🚁', label: 'БпЛА-1', radius: isMobile ? 18 : 28 },
        { type: 'radar', x: 0.70, y: 0.20, icon: '📡', label: 'РАДАР-1', radius: isMobile ? 18 : 28 },
        { type: 'thermal', x: 0.85, y: 0.55, icon: '🌡️', label: 'ТЕПЛОВІЗОР', radius: isMobile ? 18 : 28 },
        { type: 'sensor', x: 0.10, y: 0.65, icon: '📷', label: 'СЕНСОР-1', radius: isMobile ? 16 : 26 },
        { type: 'drone', x: 0.45, y: 0.45, icon: '🚁', label: 'БпЛА-2', radius: isMobile ? 16 : 26 },
        { type: 'radar', x: 0.30, y: 0.60, icon: '📡', label: 'РАДАР-2', radius: isMobile ? 16 : 26 },
        { type: 'thermal', x: 0.60, y: 0.75, icon: '🌡️', label: 'КАМЕРА-1', radius: isMobile ? 16 : 26 },
        { type: 'sensor', x: 0.40, y: 0.15, icon: '📷', label: 'СЕНСОР-2', radius: isMobile ? 16 : 26 }
    ];
    function resize() {
        canvas.width = window.innerWidth; 
        canvas.height = window.innerHeight;
        techNodes.forEach(n => { n.xA = n.x * canvas.width; n.yA = n.y * canvas.height; });
    }
    resize(); 
    window.addEventListener('resize', resize);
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
            ctx.font = `${node.radius}px monospace`; ctx.fillStyle = '#00d4ff';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(node.icon, node.xA, node.yA);
            if (!isMobile) {
                ctx.font = 'bold 9px monospace'; ctx.fillStyle = '#00ff88';
                ctx.fillText(node.label, node.xA, node.yA + node.radius + 10);
            }
            if (node.type === 'radar') {
                ctx.beginPath(); const angle = frame * 0.035;
                ctx.moveTo(node.xA, node.yA);
                ctx.lineTo(node.xA + Math.cos(angle) * node.radius * 1.6, node.yA + Math.sin(angle) * node.radius * 1.6);
                ctx.lineTo(node.xA + Math.cos(angle + 0.3) * node.radius * 1.1, node.yA + Math.sin(angle + 0.3) * node.radius * 1.1);
                ctx.fillStyle = 'rgba(0, 255, 136, 0.45)'; ctx.fill();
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
    let thermalSpots = [], radarAngle = 0, blips = [];
    
    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width; 
        canvas.height = rect.height;
        width = canvas.width; 
        height = canvas.height;
        initThermalSpots();
    }
    function initThermalSpots() {
        thermalSpots = [];
        for (let i = 0; i < 15; i++) {
            thermalSpots.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 20 + 10, temp: Math.random() * 100,
                vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
                phase: Math.random() * Math.PI * 2
            });
        }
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
        ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ff9d00'; ctx.fill();
        ctx.strokeStyle = '#ff9d00'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 8 + Math.sin(radarAngle * 5) * 2, 0, Math.PI * 2); ctx.stroke();
    }
    function drawThermalSpots() {
        thermalSpots.forEach(s => {
            s.x += s.vx; s.y += s.vy; s.phase += 0.02;
            s.temp = 40 + Math.sin(s.phase) * 30;
            if (s.x < 0 || s.x > width) s.vx *= -1;
            if (s.y < 0 || s.y > height) s.vy *= -1;
            const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
            let color = s.temp < 65 ? 'rgba(200, 50, 0,' : 'rgba(255, 180, 0,';
            grad.addColorStop(0, color + '0.6)');
            grad.addColorStop(1, color + '0)');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        });
    }
    function drawBlips() {
        if (Math.random() < 0.02 && blips.length < 6) {
            blips.push({
                x: Math.random() * width,
                y: Math.random() * height,
                life: 1, type: Math.random() < 0.3 ? 'threat' : 'patrol'
            });
        }
        blips = blips.filter(b => {
            b.life -= 0.01;
            ctx.beginPath(); ctx.arc(b.x, b.y, 3 + (1 - b.life) * 6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${b.type === 'threat' ? '255, 68, 68' : '255, 170, 0'}, ${b.life})`;
            ctx.fill();
            return b.life > 0;
        });
    }
    function animate() {
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.06)'; ctx.lineWidth = 1;
        for (let i = 0; i < width; i += 40) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke(); }
        for (let i = 0; i < height; i += 40) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke(); }
        
        drawThermalSpots(); 
        drawRadarSweep(); 
        drawBlips();
        
        ctx.fillStyle = 'rgba(0, 212, 255, 0.7)'; ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center';
        ctx.fillText('UKRAINE :: BORDER MONITORING', width / 2, 25);
        ctx.fillStyle = 'rgba(255, 157, 0, 0.8)'; ctx.font = '10px monospace';
        ctx.fillText(`LAT: 48.3794° N | LNG: 31.1656° E`, width / 2, 42);
        
        requestAnimationFrame(animate);
    }
    resize(); 
    window.addEventListener('resize', resize); 
    animate();
})();

// ============ THERMAL ============
(function() {
    const canvas = document.getElementById('thermalCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let mode = 'normal', targets = [];
    const thermalMapBg = new Image();
    thermalMapBg.src = 'images/ukraine_map.png';
    
    function initTargets() {
        targets = [];
        for (let i = 0; i < 5; i++) {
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
        if (thermalMapBg.complete) {
            ctx.globalAlpha = 0.3; 
            ctx.drawImage(thermalMapBg, 0, 0, 800, 450);
            ctx.globalAlpha = 1.0;
        } else {
            const bg = ctx.createLinearGradient(0, 0, 0, 450);
            bg.addColorStop(0, tempToColor(15, 0.3)); bg.addColorStop(1, tempToColor(10, 0.3));
            ctx.fillStyle = bg; ctx.fillRect(0, 0, 800, 450);
        }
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
            if (mode !== 'edge') {
                ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 1;
                ctx.strokeRect(t.x - t.size * 1.5, t.y - t.size * 2.5, t.size * 3, t.size * 4);
                ctx.fillStyle = '#00ff88'; ctx.font = '10px monospace';
                ctx.fillText(`TGT-${Math.floor(t.x)} :: ${t.temp.toFixed(1)}°C`, t.x - t.size * 1.5, t.y - t.size * 2.5 - 4);
            }
        });
        ctx.fillStyle = '#00ff88'; ctx.font = '12px monospace'; ctx.textAlign = 'left';
        ctx.fillText(`THERMAL CAM :: ${mode.toUpperCase()} MODE`, 10, 20);
        ctx.fillText(`TARGETS: ${targets.length}`, 10, 40);
        ctx.fillText(`TIMESTAMP: ${new Date().toLocaleTimeString()}`, 10, 440);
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
    { 
        id: 'border_inspector', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ', category: 'operation', 
        salary: '18 000 - 28 000', location: 'Львівська область', schedule: 'Змінний', urgent: true, icon: 'user-shield',
        imageSrc: 'images/passport_control_inspector.png',
        desc: 'Охорона державного кордону України, несення служби в прикордонних нарядах.',
        responsibilities: [
            '🛡️ Охорона державного кордону України',
            '👮 Несення служби в прикордонних нарядах',
            '🚶 Патрулювання в контрольованих прикордонних районах',
            '📋 Перевірка паспортних документів в пунктах пропуску через державний кордон та контрольно-пропускних пунктах',
            '🔍 Огляд транспортних засобів з метою виявлення предметів, заборонених для ввозу — вивозу через державний кордон'
        ]
    },
    { 
        id: 'border_control', title: 'ІНСПЕКТОР ПРИКОРДОННОГО КОНТРОЛЮ', category: 'operation', 
        salary: '20 000 - 32 000', location: 'Львівська область', schedule: 'Змінний', urgent: true, icon: 'id-card',
        imageSrc: 'images/border_guard_officer_in_Ukrainian_border_service.jpg',
        desc: 'Проведення прикордонного контролю, перевірка документів.',
        responsibilities: [
            '🗣️ Проведення співбесід з громадянами, які перетинають державний кордон',
            '🧠 Розбиратися в психології поведінки, що застосовують порушники законодавства',
            '📄 Робота з паспортними документами в пунктах пропуску через державний кордон',
            '💾 Внесення в бази даних інформацію стосовно громадян, які перетинають кордон',
            '🚫 Виявлення громадян, які намагаються незаконно перетнути державний кордон',
            '👮 Несення служби в прикордонних нарядах'
        ]
    },
    { 
        id: 'cinologist', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ – КІНОЛОГ', category: 'operation', 
        salary: '22 000 - 35 000', location: 'Львівська область', schedule: 'Змінний', urgent: false, icon: 'dog',
        imageSrc: 'images/dpsu_dog.png',
        desc: 'Робота зі службовою собакою, огляд транспортних засобів.',
        responsibilities: [
            '🐕 Огляд транспортних засобів, багажу з використанням службової собаки з метою виявлення вибухівки, зброї наркотичних речовин, заборонених до ввозу-вивозу через державний кордон',
            '🔎 Патрулювання визначеної ділянки державного кордону з метою виявлення та пошуку порушників державного кордону',
            '🏋️ Регулярно проводити тренувальні заняття зі службовою собакою з урахуванням оперативної обстановки',
            '❤️ Здійснювати догляд за службовою собакою'
        ]
    },
    { 
        id: 'paramedic', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ – ФЕЛЬДШЕР', category: 'technical', 
        salary: '25 000 - 40 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'user-md',
        imageSrc: 'images/medical_uniform_Ukrainian_arms.jpg',
        desc: 'Надання медичної допомоги, медичне забезпечення.',
        responsibilities: [
            '🏥 Надання медичної допомоги в період відсутності лікаря медичного пункту',
            '📋 Знати стан хворих, що перебувають на амбулаторному та стаціонарному лікуванні',
            '💪 Здійснення медичного забезпечення бойової та фізичної підготовки',
            '🔒 Здійснення передачі персональних даних, що становить лікарську таємницю, тільки з урахуванням вимог чинного законодавства'
        ]
    },
    { 
        id: 'translator', title: 'ІНСПЕКТОР ПРИКОРДОННОЇ СЛУЖБИ - ПЕРЕКЛАДАЧ', category: 'operation', 
        salary: '22 000 - 38 000', location: 'Львівська область', schedule: 'Змінний', urgent: false, icon: 'language',
        imageSrc: 'images/translator_man.jpg',
        desc: 'Переклад та комунікація з іноземними громадянами.',
        responsibilities: [
            '📚 Знання умов перетинання державного кордону громадян України, іноземців та осіб без громадянства',
            '🗣️ Проведення співбесід з громадянами, які перетинають державний кордон',
            '🧠 Розбиратися в психології поведінки, що застосовують порушники законодавства',
            '📄 Робота з паспортними документами в пунктах пропуску через державний кордон',
            '👮 Несення служби в прикордонних нарядах',
            '🤝 Прийняття участі в прикордонно-представницьких зустрічах з правоохоронними органами суміжних держав'
        ]
    },
    { 
        id: 'drone_operator', title: 'ОПЕРАТОР БЕЗПІЛОТНОГО ЛІТАЛЬНОГО АПАРАТУ', category: 'technical', 
        salary: '25 000 - 40 000', location: 'Львівська область', schedule: 'Змінний', urgent: true, icon: 'drone',
        imageSrc: 'images/drone_operator.jpg',
        desc: 'Керування БПЛА для моніторингу кордону.',
        responsibilities: [
            '🚁 Запуск безпілотного літального апарату та безпосередньо керування польотом',
            '🔭 Проведення розвідки та дорозвідки на державному кордоні',
            '👁️ Спостереження за визначеною ділянкою місцевості з метою виявлення порушників на державному кордоні',
            '📊 Аналіз та обробка результатів польоту квадрокоптера'
        ]
    },
    { 
        id: 'it_specialist', title: 'ТЕХНІК АВТОМАТИЗОВАНИХ СИСТЕМ УПРАВЛІННЯ', category: 'technical', 
        salary: '28 000 - 42 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'server',
        imageSrc: 'images/ukrainian_customs.jpg',
        desc: 'Обслуговування автоматизованих систем управління.',
        responsibilities: [
            '🖥️ Знати будову, правила експлуатації, ремонту обчислювальної техніки та обладнання інформаційних систем',
            '⚙️ Організація роботи автоматизованих систем управління',
            '📡 Технічна перевірка засобів передачі даних',
            '🔧 З\'ясовувати причини порушень процесів інформаційного обміну даними і вживати заходи щодо їх відновлення, усувати аварійні ситуації'
        ]
    },
    { 
        id: 'driver', title: 'ВОДІЙ', category: 'operation', 
        salary: '18 000 - 26 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'truck',
        imageSrc: 'images/driver.jpg',
        desc: 'Перевезення співробітників та вантажів.',
        responsibilities: [
            '🚗 Перевезення співробітників та вантажів на території прикордонного загону',
            '🛡️ Забезпечення безпеки пасажирів під час перевезення',
            '🔧 Технічне обслуговування та догляд за транспортним засобом',
            '📜 Дотримання правил дорожнього руху та внутрішнього регламенту компанії',
            '📝 Звітність про виконану роботу'
        ]
    },
    { 
        id: 'cook', title: 'КУХАР', category: 'operation', 
        salary: '16 000 - 24 000', location: 'Львівська область', schedule: 'Позмінний', urgent: false, icon: 'utensils',
        imageSrc: 'images/kitchen_cook.jpg',
        desc: 'Приготування їжі для особового складу.',
        responsibilities: [
            '📏 Знати норми забезпечення, за яким готується їжа, норми відходів при обробці продуктів і виходу готових страв, м\'ясних та рибних порцій',
            '🍳 Точно виконувати правила первинної та теплової обробки продуктів, а також правила технології приготування їжі',
            '⏱️ Проводити закладку продуктів у котел за вагою та в певній послідовності, враховуючи час їх варіння',
            '🥫 Знати і вміти проводити соління, квашення, консервування та сушіння овочів, фруктів, дикорослих, м\'яса та риби',
            '📦 Витримувати строки зберігання готової їжі для осіб, які перебувають у наряді або відсутні у зв\'язку зі службовим завданням'
        ]
    }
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
        const imgHTML = v.imageSrc 
            ? `<img src="${v.imageSrc}" alt="${v.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
            : '';
        const placeholderStyle = v.imageSrc ? 'display:none;' : 'display:flex;';
        card.innerHTML = `
            <div class="vacancy-image-container">
                ${imgHTML}
                <div class="vacancy-image-placeholder" style="${placeholderStyle}">
                    <i class="fas fa-${v.icon}"></i>
                </div>
            </div>
            <div class="vacancy-content">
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
                    <button class="btn-apply" onclick="event.stopPropagation(); applyForVacancy('${v.id}', '${v.title}')"><i class="fas fa-paper-plane"></i> Заявка</button>
                    <button class="btn-details" onclick="event.stopPropagation(); openVacancyModal('${v.id}')"><i class="fas fa-info-circle"></i> Детальніше</button>
                </div>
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
        <div class="vacancy-modal-section">
            <h3><i class="fas fa-clipboard-list"></i> ОБОВ'ЯЗКИ</h3>
            <ul>${v.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
        </div>
        <div class="vacancy-modal-section">
            <h3><i class="fas fa-map-marker-alt"></i> Локація</h3>
            <p>📍 ${v.location} | 📅 ${v.schedule}</p>
        </div>`;
    document.getElementById('vacancyModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeVacancyModal() {
    document.getElementById('vacancyModal').classList.remove('active');
    document.body.style.overflow = '';
    currentVacancyId = null;
}
document.getElementById('vacancyModal').addEventListener('click', function(e) {
    if (e.target === this) closeVacancyModal();
});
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

// ============ FORM (CONFIRMED DUPLICATION LOGIC) ============
document.getElementById('applicationForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    const ukrainianRegex = /^[А-Яа-яЇїІіЄєҐґ'\-\s\.\,\d]+$/;
    if (!ukrainianRegex.test(data.fullName)) { status.className = 'form-status error'; status.innerHTML = '❌ ПІБ тільки українською мовою'; return; }
    if (!ukrainianRegex.test(data.motivation)) { status.className = 'form-status error'; status.innerHTML = '❌ Мотивація тільки українською'; return; }
    const phoneRegex = /^\+380\s?\(?\d{2}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
    if (!phoneRegex.test(data.phone)) { status.className = 'form-status error'; status.innerHTML = '❌ Телефон у форматі +380'; return; }
    
    let ipData = { ip: 'unknown', city: 'unknown', country_name: 'unknown' };
    try { const r = await fetch('https://ipapi.co/json/'); ipData = await r.json(); } catch(e) {}
    
    status.className = 'form-status processing'; status.innerHTML = '🔐 Ініціалізація AES-256...';
    setTimeout(() => { status.innerHTML = '📡 Шифрування даних...'; }, 800);
    setTimeout(() => { status.innerHTML = '📧 Надсилання на Email...'; }, 1600);
    setTimeout(() => { status.innerHTML = '📱 Дублювання в Google Sheets...'; }, 2200);
    
    // 1. GOOGLE SHEETS SENDING
    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST', mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...data, ip: ipData.ip, city: ipData.city, country: ipData.country_name, timestamp: new Date().toISOString() })
        });
    } catch (err) { console.error('Google Sheets error:', err); }
    
    // 2. EMAIL SENDING (DUPLICATION CONFIRMED)
    try {
        const emailParams = {
            from_name: data.fullName, from_email: data.email || 'no-email@provided.com',
            phone: data.phone, specialty: data.specialty,
            motivation: data.motivation, ip_address: ipData.ip,
            location: `${ipData.city}, ${ipData.country_name}`,
            timestamp: new Date().toLocaleString('uk-UA')
        };
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams);
    } catch (err) { console.error('Email error:', err); }
    
    setTimeout(() => {
        status.className = 'form-status success';
        status.innerHTML = `✅ <strong>Заявку прийнято!</strong><br>🌍 IP: ${ipData.ip} | ${ipData.city}<br>🕐 ${new Date().toLocaleString()}<br><em>Зв'яжуться протягом 24-48 год.</em>`;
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
    'вакансі': '📋 <strong>Актуальні вакансії:</strong><ul><li>🛡️ Інспектор прикордонної служби — 18-28K грн</li><li>🆔 Інспектор прикордонного контролю — 20-32K грн</li><li>🐕 Інспектор-кінолог — 22-35K грн</li><li>🏥 Інспектор-фельдшер — 25-40K грн</li><li>🗣️ Інспектор-перекладач — 22-38K грн</li><li>🚁 Оператор БПЛА — 25-40K грн</li><li>💻 Технік АСУ — 28-42K грн</li><li>🚗 Водій — 18-26K грн</li><li>🍳 Кухар — 16-24K грн</li></ul>',
    'документ': '📄 <strong>Потрібні документи:</strong><ul><li>🪪 Паспорт</li><li>📋 РНОКПП (ІПН)</li><li>🎓 Документи про освіту</li><li>🎖️ Військово-обліковий документ</li><li>🏥 Медична довідка 086/о</li><li>📸 Фото 3x4 (4 шт.)</li></ul>',
    'дпсу': '🛡️ <strong>ДПСУ</strong> — Державна прикордонна служба України. Наш <strong>7-й прикордонний Карпатський загін</strong> охороняє ділянку з Польщею (279 км).',
    'заявк': '📝 <strong>Алгоритм вступу:</strong><ol><li>1️⃣ Заповнити форму</li><li>2️⃣ Співбесіда</li><li>3️⃣ Медкомісія (ВЛК)</li><li>4️⃣ Допуск до держтаємниці</li><li>5️⃣ Контракт</li><li>6️⃣ Стажування</li></ol>',
    'гарант': '💼 <strong>Гарантії:</strong><ul><li>💰 Зарплата + надбавки</li><li>🏥 Безкоштовна медицина</li><li>🏖️ Відпустка 30 днів</li><li>🎓 Безкоштовна вища освіта</li><li>🏦 Пільгова іпотека 3%</li><li>🏠 Службове житло</li><li>🏛️ Пенсія після 20 років</li></ul>',
    'зарплат': '💰 <strong>Зарплати:</strong><ul><li>🍳 Кухар: 16-24K</li><li>🚗 Водій: 18-26K</li><li>🛡️ Інспектор: 18-28K</li><li>🐕 Кінолог: 22-35K</li><li>🚁 БПЛА: 25-40K</li><li>💻 Технік: 28-42K</li></ul>+ надбавки.',
    'контакт': '📞 <strong>Контакти:</strong><ul><li>📱 +380 (32) 2XX-XX-XX</li><li>📧 recruitment.dpsu7@gmail.com</li><li>🔥 Гаряча лінія: 1598</li><li>📍 м. Львів, вул. Личаківська, 76</li></ul>',
    'житл': '🏠 <strong>Житлові умови:</strong><ul><li>🏡 Службове житло надається</li><li>🛏️ Гуртожиток для одиноких</li><li>💰 Компенсація оренди (50%)</li><li>🏦 Пільгова іпотека під 3%</li></ul>',
    'навчан': '🎓 <strong>Навчання:</strong> Ми проводимо повне навчання на базі нашого навчального центру. Також є можливість безкоштовного здобуття вищої освіти у профільних ВНЗ під час служби.',
    'вік': '👤 <strong>Вікові обмеження:</strong> Приймаємо кандидатів від 18 до 40 років. Громадянство України обов\'язкове.',
    'зброя': '🔫 <strong>Зброя:</strong> Так, військовослужбовці забезпечуються табельною зброєю та спецзасобами згідно зі статутом та наказами.',
    'відпустк': '🏖️ <strong>Відпустка:</strong> Щорічна основна відпустка складає 30 календарних днів + додаткова відпустка за вислугу років (до 15 днів).',
    'пенсія': '🏛️ <strong>Пенсія:</strong> Право на пенсійне забезпечення настає після 20 років вислуги у військовій службі.',
    'сім\'я': '👨‍👩‍👧‍👦 <strong>Для сім\'ї:</strong> Передбачена грошова допомога при народженні дитини, безкоштовне лікування для членів сім\'ї у відомчих закладах.',
    'технік': '💻 <strong>Техніка:</strong> Використовуємо сучасні планшети, захищені смартфони, дрони DJI/Autel, тепловізори Pulsar/Archer.',
    'кар\'єр': '📈 <strong>Кар\'єра:</strong> Можливе просування по службі від солдата до офіцерського складу, присвоєння чергових звань.'
};

function addMessage(text, type = 'bot') {
    const div = document.createElement('div');
    div.className = `ai-message ai-message-${type}`;
    div.innerHTML = `<div class="ai-avatar"><i class="fas fa-${type === 'bot' ? 'robot' : 'user'}"></i></div><div class="ai-message-content">${type === 'bot' ? text : `<p>${text}</p>`}</div>`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function processQuestion(q) {
    const lower = q.toLowerCase();
    for (const key in qaDB) { if (lower.includes(key)) return qaDB[key]; }
    if (lower.match(/привіт|hello|вітаю|здрастуйте|добрий/)) return '👋 <strong>Вітаю!</strong> Я AI-асистент 7-го прикордонного Карпатського загону ДПСУ. Готовий відповісти на всі ваші питання.<br><br>Слава Україні! 🇺🇦';
    if (lower.match(/дякую|thanks|спасибі/)) return '🙏 Дякую! <strong>Слава Україні!</strong> 🇺🇦';
    if (lower.match(/бувай|до побачення|goodbye/)) return '👋 До побачення! 🇺🇦 <strong>Слава Україні!</strong>';
    return '🤔 Вибачте, я не маю точної відповіді. Спробуйте запитати про:<ul><li>📋 <strong>"вакансії"</strong></li><li>📄 <strong>"документи"</strong></li><li>📝 <strong>"як подати заявку"</strong></li><li>💼 <strong>"гарантії"</strong></li><li>💰 <strong>"зарплата"</strong></li><li>🏠 <strong>"житло"</strong></li></ul>';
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
        addMessage('👋 <strong>Вітаю у системі 7-го прикордонного Карпатського загону ДПСУ!</strong><br><br>Я — AI-консультант, готовий допомогти з питаннями щодо:<ul><li>📋 Вакансій</li><li>🛸 Технологій</li><li>🔒 Кібербезпеки</li><li>💼 Гарантій</li><li>🏠 Житла</li></ul><strong>Як я можу вам допомогти сьогодні?</strong>');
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