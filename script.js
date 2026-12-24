
// NAVEGACIÓN ENTRE SECCIONES

function mostrarSeccion(seccionSeleccionada) {

    const secciones = document.querySelectorAll("main section");

    secciones.forEach(function(seccion) {

        seccion.style.display = "none";

    });

    document.getElementById(seccionSeleccionada).style.display = "block";

}


// APERTURA DE LA CARTA

const boton = document.getElementById("abrirCarta");

const contenidoCarta = document.getElementById("contenidoCarta");

let cartaAbierta = false;

boton.addEventListener("click", function() {

    if (cartaAbierta === false) {

        contenidoCarta.style.display = "block";

        boton.textContent = "Cerrar mi regalo 💌";

        cartaAbierta = true;

    } else {

        contenidoCarta.style.display = "none";

        boton.textContent = "Abrir mi regalo 💗";

        cartaAbierta = false;

    }

});

 // 1. Animación letra por letra para "Feliz Navidad"
    function renderAnimatedTitle(line1 = 'Feliz', line2 = 'Navidad') {
      const container = document.getElementById('titleText');
      container.innerHTML = '';

      let delay = 0.65;
      const buildLine = (text, extraClass = '') => {
        const line = document.createElement('span');
        line.className = `line ${extraClass}`;
        for (const ch of text) {
          if (ch === ' ') {
            const sp = document.createElement('span');
            sp.className = 'space';
            line.appendChild(sp);
            continue;
          }
          const span = document.createElement('span');
          span.className = 'char';
          span.textContent = ch;
          span.style.animationDelay = `${delay}s`;
          delay += 0.085;
          line.appendChild(span);
        }
        container.appendChild(line);
      };

      buildLine(line1, '');
      buildLine(line2, 'line-navidad');
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    // 2. Escena de Canvas
    const canvas = document.getElementById('scene');
    const ctx = canvas.getContext('2d');

    let W, H, centerX, treeTopY, treeHeight, baseWidth;
    let dispersed = false;
    let gesturesEnabled = false;
    let snowBoost = 1;
    let time = 0;

    const stars = [];
    const particles = [];
    const photoCards = [];
    const gifts = [];
    let shootingStar = null;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      centerX = W * 0.5;
      treeHeight = Math.min(H * 0.68, 530);
      treeTopY = H * 0.11;
      baseWidth = treeHeight * 0.64;
    }

    window.addEventListener('resize', () => {
      resize();
      initScene();
    });
    resize();

    function initStars() {
      stars.length = 0;
      const count = Math.floor((W * H) / 3600);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.5 + 0.35,
          alpha: Math.random(),
          speed: Math.random() * 0.02 + 0.005,
          drift: Math.random() * 0.25 + 0.08
        });
      }
    }

    const palette = [
      '#fff8dc', '#ffe082', '#ffd54f', '#ffb6c1',
      '#f8bbd0', '#ff8a80', '#ffffff', '#c5e1a5'
    ];

    function createTreeParticle() {
      const t = Math.pow(Math.random(), 0.78);
      const y = treeTopY + t * treeHeight;
      const maxRadius = (t * baseWidth) / 2;
      const angle = Math.random() * Math.PI * 2;
      const radius = maxRadius * (0.2 + 0.8 * Math.pow(Math.random(), 0.5));
      const tx = centerX + Math.cos(angle) * radius;
      const ty = y + Math.sin(angle) * radius * 0.13;

      const startAngle = Math.random() * Math.PI * 2;
      const startDist = Math.max(W, H) * (0.45 + Math.random() * 0.5);

      return {
        tx, ty,
        x: centerX + Math.cos(startAngle) * startDist,
        y: H * 0.5 + Math.sin(startAngle) * startDist,
        dx: (Math.random() - 0.5) * W * 1.25,
        dy: (Math.random() - 0.5) * H * 1.25,
        r: Math.random() * 2.3 + 0.65,
        color: palette[Math.floor(Math.random() * palette.length)],
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        ease: 0.022 + Math.random() * 0.032
      };
    }

    function createPhotoCards() {
      photoCards.length = 0;
      const cardCount = 18;
      const cardColors = ['#f6d6c2', '#d7e3fc', '#fde2e4', '#e2ece9', '#f9dcc4', '#cddafd'];

      for (let i = 0; i < cardCount; i++) {
        const t = 0.2 + (i / cardCount) * 0.72;
        const y = treeTopY + t * treeHeight;
        const maxR = (t * baseWidth) / 2;
        const x = centerX + (Math.random() - 0.5) * maxR * 1.55;

        photoCards.push({
          tx: x,
          ty: y,
          x: Math.random() * W,
          y: Math.random() * H,
          dx: (Math.random() - 0.5) * W,
          dy: (Math.random() - 0.5) * H,
          w: 17 + t * 15,
          h: 21 + t * 17,
          rot: (Math.random() - 0.5) * 0.35,
          fill: cardColors[i % cardColors.length],
          ease: 0.025 + Math.random() * 0.02
        });
      }
    }

    function createGifts() {
      gifts.length = 0;
      const baseY = treeTopY + treeHeight + 12;
      const specs = [
        { offset: -0.34, w: 34, h: 25, c: '#d87a80', rib: '#ffd88a' },
        { offset: -0.18, w: 28, h: 32, c: '#f2c1b6', rib: '#fff5e1' },
        { offset: -0.02, w: 40, h: 27, c: '#e8a87c', rib: '#ffd88a' },
        { offset: 0.16, w: 30, h: 24, c: '#c38d9e', rib: '#ffe8b6' },
        { offset: 0.32, w: 36, h: 30, c: '#d98a6c', rib: '#fff5e1' }
      ];
      specs.forEach(s => {
        gifts.push({
          x: centerX + s.offset * baseWidth - s.w / 2,
          y: baseY - s.h + Math.random() * 14,
          w: s.w,
          h: s.h,
          color: s.c,
          ribbon: s.rib,
          alpha: 0
        });
      });
    }

    function initScene() {
      dispersed = false;
      document.getElementById('btnDisperse').textContent = '✦ Dispersar';
      initStars();
      particles.length = 0;
      for (let i = 0; i < 1000; i++) {
        particles.push(createTreeParticle());
      }
      createPhotoCards();
      createGifts();
    }

    function drawBaseGlow(alpha) {
      const y = treeTopY + treeHeight + 10;
      ctx.save();
      ctx.globalAlpha = alpha * 0.7;
      ctx.strokeStyle = 'rgba(255, 224, 150, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(centerX, y, baseWidth * 0.56, 22, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawTopStar(alpha) {
      const sx = centerX;
      const sy = treeTopY - 6;
      const pulse = 1 + Math.sin(time * 0.06) * 0.14;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(sx, sy);
      ctx.scale(pulse, pulse);

      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 56);
      glow.addColorStop(0, 'rgba(255, 252, 230, 1)');
      glow.addColorStop(0.25, 'rgba(255, 215, 110, 0.75)');
      glow.addColorStop(1, 'rgba(255, 190, 80, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fffdf0';
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, -28);
        ctx.lineTo(3.2, -3.2);
        ctx.lineTo(0, 0);
        ctx.lineTo(-3.2, -3.2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawShootingStar() {
      if (!shootingStar && Math.random() < 0.008) {
        shootingStar = {
          x: W * (0.65 + Math.random() * 0.3),
          y: H * (0.08 + Math.random() * 0.2),
          vx: -8.5 - Math.random() * 4,
          vy: 3.8 + Math.random() * 2,
          alpha: 1
        };
      }
      if (shootingStar) {
        const s = shootingStar;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
        grad.addColorStop(0, `rgba(255, 255, 255, ${s.alpha})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14);
        ctx.stroke();

        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.015;
        if (s.alpha <= 0 || s.x < 0 || s.y > H) shootingStar = null;
      }
    }

    function animate() {
      time++;
      ctx.clearRect(0, 0, W, H);

      stars.forEach(st => {
        st.y += st.drift * snowBoost;
        if (st.y > H) st.y = 0;
        const a = 0.25 + 0.65 * Math.abs(Math.sin(time * st.speed + st.alpha * 10));
        ctx.fillStyle = `rgba(255, 255, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      });

      drawShootingStar();
      drawBaseGlow(dispersed ? 0.1 : 1);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      particles.forEach(p => {
        const targetX = dispersed ? centerX + p.dx : p.tx;
        const targetY = dispersed ? H * 0.5 + p.dy : p.ty;
        p.x += (targetX - p.x) * p.ease;
        p.y += (targetY - p.y) * p.ease;

        const twinkle = 0.45 + 0.55 * Math.sin(time * p.twinkleSpeed + p.twinkleOffset);
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      photoCards.forEach(c => {
        const targetX = dispersed ? centerX + c.dx : c.tx;
        const targetY = dispersed ? H * 0.5 + c.dy : c.ty;
        c.x += (targetX - c.x) * c.ease;
        c.y += (targetY - c.y) * c.ease;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 8;
        ctx.fillStyle = '#fff9f2';
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.fillStyle = c.fill;
        ctx.fillRect(-c.w / 2 + 2.5, -c.h / 2 + 2.5, c.w - 5, c.h - 7.5);
        ctx.restore();
      });

      const giftAlphaTarget = dispersed ? 0 : 1;
      gifts.forEach(g => {
        g.alpha += (giftAlphaTarget - g.alpha) * 0.03;
        ctx.save();
        ctx.globalAlpha = g.alpha;
        ctx.fillStyle = g.color;
        ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = g.ribbon;
        ctx.fillRect(g.x + g.w / 2 - 2.5, g.y, 5, g.h);
        ctx.fillRect(g.x, g.y + g.h / 2 - 2, g.w, 4);
        ctx.restore();
      });

      drawTopStar(dispersed ? 0.15 : 1);
      requestAnimationFrame(animate);
    }

    // 3. Sonido navideño suave con Web Audio API
    let audioCtx = null;
    let musicTimer = null;
    let soundOn = false;
    const notes = [
      [659.25, 0.35], [659.25, 0.35], [659.25, 0.7],
      [659.25, 0.35], [659.25, 0.35], [659.25, 0.7],
      [659.25, 0.35], [783.99, 0.35], [523.25, 0.45], [587.33, 0.25], [659.25, 0.9]
    ];

    function toggleSound() {
      const btn = document.getElementById('btnSound');
      soundOn = !soundOn;
      btn.classList.toggle('active', soundOn);

      if (!soundOn) {
        clearTimeout(musicTimer);
        showToast('Sonido pausado');
        return;
      }

      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      let idx = 0;

      const playStep = () => {
        if (!soundOn) return;
        const [freq, dur] = notes[idx % notes.length];
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
        idx++;
        musicTimer = setTimeout(playStep, dur * 1000);
      };

      playStep();
      showToast('Reproduciendo melodía');
    }

    // 4. Gestos (mover cursor/dedo inclina y dispersa si está activo)
    window.addEventListener('pointermove', (e) => {
      if (!gesturesEnabled) return;
      const offset = (e.clientX / W - 0.5) * 90;
      centerX = W * 0.5 + offset;
    });

    // Botones
    document.getElementById('btnDisperse').addEventListener('click', (e) => {
      dispersed = !dispersed;
      e.target.textContent = dispersed ? 'Reunir' :  'Dispersar';
    });

    document.getElementById('btnAdd').addEventListener('click', () => {
      for (let i = 0;i < 140; i++) particles.push(createTreeParticle());
      showToast('+140 luces añadidas');
    });

    document.getElementById('btnSound').addEventListener('click', toggleSound);

    document.getElementById('btnGestures').addEventListener('click', (e) => {
      gesturesEnabled = !gesturesEnabled;
      e.target.classList.toggle('active', gesturesEnabled);
      if (!gesturesEnabled) centerX = W * 0.5;
      showToast(gesturesEnabled ? 'Gestos activos (mueve el cursor/dedo)' : 'Gestos desactivados');
    });

    const moreMenu = document.getElementById('moreMenu');
    document.getElementById('btnMore').addEventListener('click', () => {
      moreMenu.classList.toggle('open');
    });

    document.getElementById('menuReplay').addEventListener('click', () => {
      moreMenu.classList.remove('open');
      renderAnimatedTitle();
      initScene();
    });

    document.getElementById('menuSnow').addEventListener('click', () => {
      moreMenu.classList.remove('open');
      snowBoost = snowBoost === 1 ? 2.6 : 1;
      showToast(snowBoost > 1 ? 'Nieve intensa' : 'Nieve normal');
    });

    document.getElementById('menuEditTitle').addEventListener('click', () => {
      moreMenu.classList.remove('open');
      const l1 = prompt('Primera línea:', 'Feliz') || 'Feliz';
      const l2 = prompt('Segunda línea:', 'Navidad') || 'Navidad';
      renderAnimatedTitle(l1, l2);
    });

    renderAnimatedTitle();
    initScene();
    animate();
