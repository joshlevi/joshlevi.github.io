(() => {
  'use strict';
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const projectList = document.querySelector('#project-list');
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[char]);

  function projectVisual(project, index) {
    const number = String(index + 1).padStart(2, '0');
    const label = `<span class="visual-label">${escapeHTML(project.label || 'Project')} · ${number}</span>`;
    const open = `<span class="visual-cta">Open project <span aria-hidden="true">↗</span></span>`;
    if (project.visual === 'water') {
      return `<a class="project-visual cyma-visual" href="${escapeHTML(project.href)}" aria-label="Open ${escapeHTML(project.title)}">${label}<div class="water-rings" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>${open}</a>`;
    }
    if (project.visual === 'palette' && Array.isArray(project.swatches)) {
      const swatches = project.swatches.map(([color, name]) => `<span style="--sw:${escapeHTML(color)}">${escapeHTML(name)}</span>`).join('');
      return `<a class="project-visual quint-visual" href="${escapeHTML(project.href)}" aria-label="Open ${escapeHTML(project.title)}">${swatches}${label}${open}</a>`;
    }
    if (project.visual === 'blackhole') {
      return `<a class="project-visual blackhole-visual" href="${escapeHTML(project.href)}" target="_blank" rel="noopener" aria-label="Explore ${escapeHTML(project.title)} on GitHub">${label}<span class="blackhole-system" aria-hidden="true"><i></i><b></b><em></em></span>${open}</a>`;
    }
    if (project.visual === 'messages' && Array.isArray(project.messages)) {
      const messages = project.messages.map(([side, text]) => `<p class="bubble ${escapeHTML(side)}">${escapeHTML(text)}</p>`).join('');
      return `<div class="project-visual phone-visual" aria-label="${escapeHTML(project.title)} simulation">${label}<div class="phone-shell"><div class="phone-top"><span>9:41</span><span>Calderon Barbershop</span></div><div class="phone-thread">${messages}</div></div><button class="visual-cta demo-trigger" type="button" data-demo-trigger>Replay conversation</button></div>`;
    }
    return `<a class="project-visual signal-visual" href="${escapeHTML(project.href)}" aria-label="Open ${escapeHTML(project.title)}">${label}<span class="signal-glyph" aria-hidden="true"></span>${open}</a>`;
  }

  if (projectList) {
    if (!projects.length) {
      projectList.innerHTML = '<p class="project-fallback">New work is being tuned. Browse the archive in the meantime.</p>';
    } else {
      projectList.innerHTML = projects.map((project, index) => {
        const tags = (project.tags || []).map(tag => `<li>${escapeHTML(tag)}</li>`).join('');
        return `<article class="project project-${escapeHTML(project.slug || index)} entrance">
          ${projectVisual(project, index)}
          <div class="project-copy">
            <div class="project-meta"><span>${escapeHTML(project.discipline)}</span><span>${escapeHTML(project.year)}</span></div>
            <h3>${escapeHTML(project.title)}</h3>
            <p>${escapeHTML(project.description)}</p>
            <ul>${tags}</ul>
            <a class="text-link" href="${escapeHTML(project.href)}"${/^https?:/.test(project.href) ? ' target="_blank" rel="noopener"' : ''}>${escapeHTML(project.action || 'Open project')} <span aria-hidden="true">↗</span></a>
          </div>
        </article>`;
      }).join('');
    }
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const jump = new URLSearchParams(location.search).get('jump');
  if (jump !== null) history.scrollRestoration = 'manual';
  document.querySelector('[data-year]').textContent = new Date().getFullYear();
  const canvas = document.querySelector('#signal-canvas');
  const ctx = canvas.getContext('2d');
  let filmProgress = 0;

  function resizeCanvas() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSignal(filmProgress);
  }
  function drawSignal(p) {
    const w = innerWidth, h = innerHeight;
    ctx.clearRect(0, 0, w, h);
    const dark = p > .34 && p < .59 ? 20 : 7;
    ctx.fillStyle = `rgb(${dark},${dark + 2},${dark + 1})`;
    ctx.fillRect(0, 0, w, h);
    if (p > .31 && p < .57) return;
    const y = h * (.5 + Math.sin(p * Math.PI * 2) * .035);
    const amp = 10 + Math.sin(Math.min(1, p * 4) * Math.PI) * Math.min(95, h * .14);
    const freq = 2.5 + p * 8;
    ctx.beginPath();
    for (let x = -5; x <= w + 5; x += 4) {
      const nx = x / w, envelope = Math.pow(Math.max(0, Math.sin(Math.PI * nx)), .55);
      let wave = Math.sin(nx * Math.PI * 2 * freq + p * 10) * amp * envelope;
      if (p > .63) wave *= Math.max(0, 1 - (p - .63) / .3);
      const py = y + wave;
      x < 0 ? ctx.moveTo(x, py) : ctx.lineTo(x, py);
    }
    ctx.strokeStyle = p > .73 ? '#D8FF57' : '#F1EDE4';
    ctx.lineWidth = p > .7 ? 2 : 1.25;
    ctx.stroke();
    if (p > .1 && p < .33) {
      const q = (p - .1) / .23;
      ctx.save(); ctx.translate(w * .52, h * .52); ctx.scale(1, .26);
      for (let i = 0; i < 6; i++) {
        ctx.beginPath(); ctx.arc(0, 0, (q * 60 + i * 45) % 300, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(216,255,87,${.35 - i * .04})`; ctx.stroke();
      }
      ctx.restore();
    }
  }
  addEventListener('resize', resizeCanvas, { passive: true });
  resizeCanvas();

  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (jump === null && window.Lenis) {
      const lenis = new Lenis({ lerp: .085, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    const chapters = ['Signal', 'Resonance', 'Spectrum', 'System', 'Connection'];
    const tl = gsap.timeline({ scrollTrigger: {
      trigger: '[data-film]', start: 'top top', end: 'bottom bottom', scrub: .6,
      onUpdate(self) {
        filmProgress = self.progress; drawSignal(filmProgress);
        const i = Math.min(4, Math.floor(self.progress * 5));
        document.querySelector('.chapter-no').textContent = String(i + 1).padStart(2, '0');
        document.querySelector('.chapter-name').textContent = chapters[i];
        document.querySelector('.film-progress i').style.transform = `scaleX(${self.progress})`;
      }
    }});
    tl.to('.beat-hero',{opacity:0,yPercent:-7,duration:.1},.11)
      .to('.beat-resonance',{opacity:1,duration:.06},.14)
      .fromTo('.beat-resonance h2',{yPercent:12},{yPercent:0,duration:.08},.14)
      .to('.beat-resonance',{opacity:0,yPercent:-5,duration:.06},.3)
      .to('.spectrum',{opacity:1,clipPath:'inset(0% 0 0% 0)',duration:.09},.31)
      .to('.beat-spectrum',{opacity:1,duration:.06},.36)
      .to('.beat-spectrum',{opacity:0,duration:.05},.49)
      .to('.spectrum i',{flexGrow:0,width:'2px',stagger:.012,duration:.08},.51)
      .to('.spectrum',{opacity:.18,duration:.04},.56)
      .to('.code-field',{opacity:1,duration:.06},.54)
      .to('.beat-system',{opacity:1,duration:.06},.58)
      .to('.beat-system',{opacity:0,duration:.05},.72)
      .to('.code-field',{opacity:.08,xPercent:-8,duration:.08},.7)
      .to('.message-field',{opacity:1,duration:.06},.72)
      .from('.message',{y:25,opacity:0,scale:.95,stagger:.035,duration:.07},.73)
      .to('.beat-connection',{opacity:1,duration:.07},.82)
      .to('.message-field',{opacity:.22,duration:.07},.88);

    // Ambient/content triggers are intentionally created after the pinned film.
    gsap.utils.toArray('.entrance').forEach(el => gsap.to(el,{opacity:1,y:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 84%',once:true}}));
    gsap.to('.contact-orbit',{rotate:35,scale:1.12,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:true}});
    if (jump !== null) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        ScrollTrigger.refresh(); scrollTo(0, Number(jump) || 0); ScrollTrigger.update(); drawSignal(filmProgress); window.__ready = true;
      }));
    } else window.__ready = true;
  } else window.__ready = true;

  document.querySelector('[data-demo-trigger]')?.addEventListener('click', () => {
    document.querySelectorAll('.phone-thread .bubble').forEach((b, i) => b.animate(
      [{opacity:0,transform:'translateY(12px) scale(.96)'},{opacity:1,transform:'none'}],
      {duration:500,delay:i*650,fill:'both',easing:'cubic-bezier(.16,1,.3,1)'}
    ));
  });
})();
