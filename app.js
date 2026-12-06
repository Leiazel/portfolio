document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. Navigation and Mobile Menu
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navLinksList = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  let lastScrollY = window.scrollY;

  // Hiding navbar on scroll down, showing on scroll up, plus Scroll-to-Top visibility
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scroll-up');
    } else {
      navbar.classList.remove('scroll-up');
    }

    if (window.scrollY > lastScrollY && window.scrollY > 150 && !navLinks.classList.contains('active')) {
      navbar.classList.add('scroll-down');
    } else {
      navbar.classList.remove('scroll-down');
    }
    lastScrollY = window.scrollY;

    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
    
    highlightNavOnScroll();
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Menu Toggle with accessible aria-expanded
  function setMobileMenuState(isOpen) {
    navLinks.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    const icon = menuToggle.querySelector('i');
    if (icon) {
      icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }
  }

  menuToggle.addEventListener('click', () => {
    const willOpen = !navLinks.classList.contains('active');
    setMobileMenuState(willOpen);
  });

  // Close Mobile Menu on Link Click or Escape Key
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      setMobileMenuState(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      setMobileMenuState(false);
      menuToggle.focus();
    }
  });

  // Highlight Nav Links on Scroll
  function highlightNavOnScroll() {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
        navLinksList.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${section.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ==========================================================================
     2. Interactive Terminal Simulator
     ========================================================================== */
  const terminal = document.getElementById('terminal');
  const terminalBody = document.getElementById('terminal-body');
  const terminalInput = document.getElementById('terminal-input');

  // Focus terminal input on click anywhere inside the terminal body
  terminalBody.addEventListener('click', () => {
    terminalInput.focus();
  });

  // Command History
  let commandHistory = [];
  let historyIndex = -1;

  // Quick-Action Command Chips
  document.querySelectorAll('.cmd-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        processCommand(cmd);
        commandHistory.push(cmd);
        historyIndex = commandHistory.length;
      }
    });
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = terminalInput.value.trim();
      processCommand(inputVal);
      if (inputVal) {
        commandHistory.push(inputVal);
        historyIndex = commandHistory.length;
      }
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  function processCommand(cmd) {
    const cleanCmd = cmd.toLowerCase().trim();
    
    // Create element for old prompt & command
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-line';
    commandLine.innerHTML = `<span class="t-prompt">damian@pc:~$</span> <span class="t-command">${escapeHtml(cmd)}</span>`;
    
    // Insert before the input line
    const activeLine = document.querySelector('.active-line');
    terminalBody.insertBefore(commandLine, activeLine);

    // Command Router
    if (cleanCmd === '') {
      // Just press Enter
    } else if (cleanCmd === 'help') {
      printOutput(`Comandos disponibles:<br>
  &nbsp;&nbsp;<span class="text-cyan">about</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Perfil profesional de Damián.<br>
  &nbsp;&nbsp;<span class="text-cyan">projects</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Lista de proyectos con enlaces directos.<br>
  &nbsp;&nbsp;<span class="text-cyan">skills</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Análisis de tecnologías, cloud y metodologías.<br>
  &nbsp;&nbsp;<span class="text-cyan">certificados</span>&nbsp;- Certificaciones oficiales y credenciales verificables.<br>
  &nbsp;&nbsp;<span class="text-cyan">education</span>&nbsp;&nbsp;&nbsp;&nbsp;- Trayectoria académica y formación continua.<br>
  &nbsp;&nbsp;<span class="text-cyan">contact</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Información de contacto (mail, cel, redes).<br>
  &nbsp;&nbsp;<span class="text-cyan">cv</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Descarga del CV actualizado 2026 en PDF.<br>
  &nbsp;&nbsp;<span class="text-cyan">clear</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Limpia la pantalla de la terminal.`);
    } else if (cleanCmd === 'about') {
      printOutput(`Damián Ezequiel Fernández — AI Solutions Developer &amp; Estudiante avanzado de Licenciatura en Informática (UNLP).<br>
Especializado en el diseño e implementación de soluciones con Inteligencia Artificial orientadas a producción: sistemas RAG híbridos, agentes conversacionales de voz en tiempo real (FastAPI + WebSockets), Function Calling, guardrails y desarrollo Full Stack.<br>
Contribuidor seleccionado oficialmente en <a href="https://hub.xerj.org/contributors/Leiazel" target="_blank" class="text-cyan underline">XERJ Corpus Hub</a> por la arquitectura abierta de su agente conversacional de voz.<br>
Certificado en Análisis de Datos con Python (Fundación CILSA), Project Management + IA (Fundación YPF) y Fundamentos de AWS (Commit Academy).<br>
<i class="fa-solid fa-location-dot text-magenta" aria-hidden="true"></i> Ubicación: Ensenada, Buenos Aires, Argentina.`);
    } else if (cleanCmd === 'projects') {
      printOutput(`Proyectos destacados:<br><br>
  <span class="text-green font-mono">1. Voice Agent AI — Trattoria Bella Vista [Python 3.12, FastAPI, WebSockets, Gemini, Whisper, Silero VAD]</span><br>
  &nbsp;&nbsp;Agente de voz conversacional en tiempo real (latencia end-to-end ~565ms p50) para reservas gastronómicas, con barge-in y validación tipada Pydantic v2.<br>
  &nbsp;&nbsp;🏆 <em>Selección Oficial en XERJ Corpus Hub</em> (commit 08673e9 indexado en corpus global abierto).<br>
  &nbsp;&nbsp;Repo: <a href="https://github.com/Leiazel/voice-agent" target="_blank" class="text-cyan underline">github.com/Leiazel/voice-agent</a> | Hub: <a href="https://hub.xerj.org/contributors/Leiazel" target="_blank" class="text-cyan underline">hub.xerj.org/contributors/Leiazel</a><br><br>
  <span class="text-green font-mono">2. Mini-Football &amp; Champions v2 [Godot Engine 4.3, GDScript]</span><br>
  &nbsp;&nbsp;Videojuego completo de fútbol 2D con control fluido, físicas avanzadas y modo torneo de selecciones en Godot 4.3.<br>
  &nbsp;&nbsp;Repo v1: <a href="https://github.com/Leiazel/Mini-Football" target="_blank" class="text-cyan underline">github.com/Leiazel/Mini-Football</a> | v2: <a href="https://github.com/Leiazel/mini-football-champions" target="_blank" class="text-cyan underline">github.com/Leiazel/mini-football-champions</a><br><br>
  <span class="text-green font-mono">3. Bob el Alquilador [Python, REST APIs, Scrum]</span><br>
  &nbsp;&nbsp;Backend académico basado en patrones de diseño y OOP en Python.<br>
  &nbsp;&nbsp;Repo: <a href="https://github.com/juani48/IS2-BEA" target="_blank" class="text-cyan underline">github.com/juani48/IS2-BEA</a><br><br>
  <span class="text-green font-mono">4. SICURA [React 19, TypeScript, Node.js, Express, MySQL]</span><br>
  &nbsp;&nbsp;Plataforma web e-commerce y cotizador guiado para empresa de seguridad privada y partner oficial ADT.<br>
  &nbsp;&nbsp;Repo: <a href="https://github.com/franpa13/sicura" target="_blank" class="text-cyan underline">github.com/franpa13/sicura</a><br><br>
  <span class="text-green font-mono">5. ComfyChair [React, TypeScript, Tailwind CSS, Shadcn/ui] (En curso)</span><br>
  &nbsp;&nbsp;Proyecto académico en grupos (MAPAW - UNLP). Módulo asignado: Tareas de Administración (Admin/Chair), conferencias, sesiones, usuarios y corte de aceptación.<br>
  &nbsp;&nbsp;Repo: <a href="https://github.com/MAPAW-UNLP/comfy-chair-2026" target="_blank" class="text-cyan underline">github.com/MAPAW-UNLP/comfy-chair-2026</a><br><br>
  <span class="text-green font-mono">6. L&amp;D™ Streetwear &amp; Footwear [React 19, Vite 6, Node.js, Express 5, MySQL 8.0, JWT]</span><br>
  &nbsp;&nbsp;E-commerce Full Stack unificado (TFI Full Stack CILSA): API REST modular, base relacional de 9 tablas, checkout transaccional, Google Sign-In y 28 tests automatizados.<br>
  &nbsp;&nbsp;Repo: <a href="https://github.com/Leiazel/tienda-curso-full-stack" target="_blank" class="text-cyan underline">github.com/Leiazel/tienda-curso-full-stack</a>`);
    } else if (cleanCmd === 'skills') {
      printOutput(`Fichero de competencias técnicas cargado:<br>
  &nbsp;&nbsp;- <span class="text-cyan">IA, LLMs &amp; Voice:</span> RAG Híbrido (FTS5/BM25 + RRF), FastEmbed ONNX, Gemini API, Ollama, Function Calling, Guardrails, Whisper, Silero VAD, MCP<br>
  &nbsp;&nbsp;- <span class="text-cyan">Backend &amp; Lenguajes:</span> Python 3.12, FastAPI, WebSockets, Pydantic v2, Node.js, Express 5, TypeScript, JavaScript, Java, SQL, GDScript<br>
  &nbsp;&nbsp;- <span class="text-cyan">Datos &amp; Cloud:</span> Análisis de Datos con Python (CILSA), Pandas, SQLite (WAL), MySQL 8.0, PostgreSQL, AWS Cloud &amp; Serverless, Pytest<br>
  &nbsp;&nbsp;- <span class="text-cyan">Gestión &amp; Ágil:</span> Project Management + IA (Fundación YPF - 36 hs), Scrum, Kanban, Jira, Trabajo en Equipo<br>
  &nbsp;&nbsp;- <span class="text-cyan">Reconocimientos:</span> Selección Oficial XERJ Corpus Hub (arquitectura abierta para agentes de IA)<br>
  &nbsp;&nbsp;- <span class="text-cyan">Idiomas:</span> Español (Nativo), Inglés (B1 - Intermedio / Técnico)`);
    } else if (cleanCmd === 'certificados' || cleanCmd === 'certs' || cleanCmd === 'certificaciones') {
      printOutput(`Certificaciones técnicas oficiales y credenciales verificables (7):<br><br>
  <span class="text-yellow font-mono">1. Selección Oficial en XERJ Corpus Hub</span><br>
  &nbsp;&nbsp;Plataforma: XERJ Corpus Hub (xerj.org) | Contribuidor: Damián Ezequiel Fernández<br>
  &nbsp;&nbsp;Selección: Repository voice-agent (commit 08673e9, 18 archivos, 413 líneas Python)<br>
  &nbsp;&nbsp;Verificación: <a href="https://hub.xerj.org/contributors/Leiazel" target="_blank" class="text-cyan underline">hub.xerj.org/contributors/Leiazel</a><br><br>
  <span class="text-cyan font-mono">2. Análisis de Datos con Python (36 Horas)</span><br>
  &nbsp;&nbsp;Emisor: Fundación CILSA &amp; Banco Galicia | Titular: Damián Ezequiel Fernández<br>
  &nbsp;&nbsp;Fechas: 16 Jul 2026 – 01 Oct 2026 | Modalidad Virtual | Capacitador: Nahuel González<br><br>
  <span class="text-yellow font-mono">3. Project Management + IA (36 Horas Sincrónicas)</span><br>
  &nbsp;&nbsp;Emisor: Fundación YPF | Titular: Damián Ezequiel Fernández<br>
  &nbsp;&nbsp;Fechas: 18 Ago 2026 – 09 Oct 2026 | Firma: Gustavo Schiappacasse (Director Ejecutivo)<br><br>
  <span class="text-yellow font-mono">4. Fundamentos de AWS: Cloud, Serverless y Operación</span><br>
  &nbsp;&nbsp;Emisor: Commit Academy | Credencial ID: <span class="font-mono text-cyan">cert_y9aBrU6p8h</span><br>
  &nbsp;&nbsp;Verificación: <a href="https://www.commitacademy.io/app/verify-certificate/cert_y9aBrU6p8h" target="_blank" class="text-cyan underline">Verificar en Commit Academy</a><br><br>
  <span class="text-magenta font-mono">5. Inmersión Inteligencia Artificial en la Práctica</span><br>
  &nbsp;&nbsp;Emisor: Daxus Latam (8 hs) | Fecha: Octubre 2026<br><br>
  <span class="text-cyan font-mono">6. Domina la IA con Gemini</span><br>
  &nbsp;&nbsp;Emisor: Santander Open Academy &amp; Google Gemini | Serial ID: <span class="font-mono text-cyan">OA-2026-0913003188378</span><br><br>
  <span class="text-yellow font-mono">7. Liderazgo</span><br>
  &nbsp;&nbsp;Emisor: Santander Open Academy (8.0 hs) | Serial ID: <span class="font-mono text-cyan">OA-2026-1008003302801</span>`);
    } else if (cleanCmd === 'education' || cleanCmd === 'formacion') {
      printOutput(`Trayectoria académica y formación continua:<br>
  &nbsp;&nbsp;◈ <span class="text-cyan">Licenciatura en Informática</span> — UNLP (2018 – Actualidad)<br>
  &nbsp;&nbsp;◈ <span class="text-cyan">Project Management + IA</span> — Fundación YPF (18 Ago 2026 – 09 Oct 2026 | 36 hs · Certificado)<br>
  &nbsp;&nbsp;◈ <span class="text-cyan">Análisis de Datos con Python</span> — Fundación CILSA (16 Jul 2026 – 01 Oct 2026 | 36 hs · Certificado)<br>
  &nbsp;&nbsp;◈ <span class="text-cyan">Desarrollo Web Full Stack</span> — Fundación CILSA (Ago 2026 – Actualidad)`);
    } else if (cleanCmd === 'contact') {
      printOutput(`Información de contacto oficial:<br>
  &nbsp;&nbsp;- <span class="text-cyan">Correo:</span> <a href="mailto:Fz.damian99@gmail.com" class="text-cyan">Fz.damian99@gmail.com</a><br>
  &nbsp;&nbsp;- <span class="text-cyan">Celular:</span> <a href="tel:+542214358177" class="text-cyan">+54 221 4358177</a><br>
  &nbsp;&nbsp;- <span class="text-cyan">LinkedIn:</span> <a href="https://www.linkedin.com/in/fz-damian99" target="_blank" class="text-cyan">linkedin.com/in/fz-damian99</a><br>
  &nbsp;&nbsp;- <span class="text-cyan">GitHub:</span> <a href="https://github.com/Leiazel" target="_blank" class="text-cyan">github.com/Leiazel</a>`);
    } else if (cleanCmd === 'cv') {
      printOutput(`<span class="text-green">Iniciando descarga de CV actualizado (AI Solutions Developer) en formato PDF...</span>`);
      const link = document.createElement('a');
      link.href = 'CV%20-%20Fernandez,%20Damian%20Ezequiel.pdf';
      link.download = 'CV - Fernandez, Damian Ezequiel - AI Solutions.pdf';
      link.click();
    } else if (cleanCmd === 'clear') {
      clearTerminal();
      return;
    } else {
      printOutput(`<span class="text-magenta">bash: comando no encontrado: ${escapeHtml(cleanCmd)}.</span> Escribe <span class="text-cyan">'help'</span> para ver los comandos de consola disponibles.`);
    }

    // Scroll terminal to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function printOutput(outputHtml) {
    const outputLine = document.createElement('div');
    outputLine.className = 'terminal-line';
    outputLine.innerHTML = `<span class="t-output">${outputHtml}</span>`;
    
    const activeLine = document.querySelector('.active-line');
    terminalBody.insertBefore(outputLine, activeLine);
  }

  function clearTerminal() {
    // Keep only active line
    const activeLine = document.querySelector('.active-line');
    terminalBody.innerHTML = '';
    terminalBody.appendChild(activeLine);
    
    printOutput(`<span class="t-output font-mute">[SYSTEM] Terminal limpia. Escribe 'help' para obtener ayuda.</span>`);
    terminalBody.scrollTop = 0;
  }

  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
  }

  /* ==========================================================================
     3. Programmer Contact Form Simulation
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status-output');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    const subject = `Nuevo mensaje de contacto de ${name} (Portfolio)`;
    const body = `Nombre: ${name}\nEmail: ${email}\n\n${message}`;

    formStatus.className = 'form-status-output font-mono';
    formStatus.style.display = 'block';
    formStatus.classList.remove('success', 'error');
    formStatus.innerHTML = '&gt; Transmitiendo mensaje al servidor...';

    const isGitHubPages = window.location.hostname.includes('github.io');
    const isFileProtocol = window.location.protocol === 'file:';

    let delivered = false;
    let feedbackMsg = '';

    // 1. Try local Python Flask backend or Vercel serverless /api/contact if not on static GitHub Pages
    if (!isGitHubPages && !isFileProtocol) {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, subject, body })
        });

        const text = await response.text();
        let result = {};
        try { result = JSON.parse(text); } catch (err) { result = { message: text }; }

        if (response.ok) {
          delivered = true;
          feedbackMsg = result.message || 'Mensaje enviado exitosamente.';
        } else {
          console.warn('Backend /api/contact devolvió error:', response.status, result);
        }
      } catch (err) {
        // Backend not available or 404, fallback to client-side FormSubmit below
        console.warn('Backend /api/contact no disponible, probando servicio alternativo...', err);
      }
    }

    // 2. If not delivered (e.g. GitHub Pages static deploy, local static or backend error), send via FormSubmit.co AJAX
    if (!delivered) {
      try {
        const fsResponse = await fetch('https://formsubmit.co/ajax/Fz.damian99@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            _subject: subject,
            message: message,
            _captcha: 'false'
          })
        });

        const fsData = await fsResponse.json().catch(() => ({}));
        if (fsResponse.ok && (fsData.success === 'true' || fsData.success === true)) {
          delivered = true;
          feedbackMsg = 'Mensaje transmitido y enviado a Fz.damian99@gmail.com con éxito.';
        } else if (fsData.message && fsData.message.toLowerCase().includes('activate')) {
          delivered = true;
          feedbackMsg = 'FormSubmit requiere activación única. Por favor abre el correo de confirmación enviado a Fz.damian99@gmail.com.';
        } else {
          throw new Error((fsData && fsData.message) || 'Servicio de correo externo no respondió.');
        }
      } catch (fsError) {
        console.warn('Fallo FormSubmit, usando mailto:', fsError);
        // 3. Ultimate Fallback: open mailto
        window.location.href = `mailto:Fz.damian99@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        delivered = true;
        feedbackMsg = 'Abriendo tu cliente de correo (Fz.damian99@gmail.com)...';
      }
    }

    if (delivered) {
      formStatus.classList.add('success');
      formStatus.innerHTML = `&gt; ${feedbackMsg}`;
      contactForm.reset();
    } else {
      formStatus.classList.add('error');
      formStatus.innerHTML = '&gt; Error al enviar el mensaje. Puedes escribirme directamente a Fz.damian99@gmail.com';
    }
  });

  /* ==========================================================================
     4. Project Media Galleries (Carousels)
     ========================================================================== */
  const galleries = document.querySelectorAll('.project-gallery');
  
  galleries.forEach(gallery => {
    const track = gallery.querySelector('.gallery-track');
    const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
    const prevBtn = gallery.querySelector('.prev-arrow');
    const nextBtn = gallery.querySelector('.next-arrow');
    const indicatorsContainer = gallery.querySelector('.gallery-indicators');
    
    // Only set up carousel if there are multiple slides
    if (slides.length <= 1) {
      return; // Leave controls hidden
    }
    
    // Show arrows
    prevBtn.classList.add('visible');
    nextBtn.classList.add('visible');

    // Add slide counter badge (e.g. 1 / 6)
    const countBadge = document.createElement('span');
    countBadge.className = 'gallery-count-badge';
    countBadge.textContent = `1 / ${slides.length}`;
    gallery.appendChild(countBadge);
    
    // Setup indicators
    indicatorsContainer.innerHTML = '';
    slides.forEach((_, index) => {
      const indicator = document.createElement('span');
      indicator.className = `indicator visible ${index === 0 ? 'active' : ''}`;
      indicator.setAttribute('data-index', index);
      indicatorsContainer.appendChild(indicator);
    });
    
    const indicators = Array.from(indicatorsContainer.querySelectorAll('.indicator'));
    let currentSlideIndex = 0;
    
    const updateGallery = (newIndex) => {
      // Pause any video playing in the active slide
      const currentActiveSlide = slides[currentSlideIndex];
      const video = currentActiveSlide.querySelector('video');
      if (video) {
        video.pause();
      }
      
      // Update slide index
      currentSlideIndex = newIndex;
      if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
      } else if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
      }
      
      // Set active classes
      slides.forEach((slide, idx) => {
        if (idx === currentSlideIndex) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });
      
      indicators.forEach((indicator, idx) => {
        if (idx === currentSlideIndex) {
          indicator.classList.add('active');
        } else {
          indicator.classList.remove('active');
        }
      });

      countBadge.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
    };
    
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateGallery(currentSlideIndex - 1);
    });
    
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateGallery(currentSlideIndex + 1);
    });
    
    indicatorsContainer.addEventListener('click', (e) => {
      const clickedIndicator = e.target.closest('.indicator');
      if (!clickedIndicator) return;
      e.stopPropagation();
      const targetIndex = parseInt(clickedIndicator.getAttribute('data-index'), 10);
      updateGallery(targetIndex);
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    gallery.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    gallery.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchEndX - touchStartX;
      if (swipeDistance > 45) {
        updateGallery(currentSlideIndex - 1);
      } else if (swipeDistance < -45) {
        updateGallery(currentSlideIndex + 1);
      }
    }, { passive: true });
  });

  /* ==========================================================================
     5. Lightbox — Image Zoom Viewer (with Caption & Focus Management)
     ========================================================================== */
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxImg     = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose   = document.getElementById('lightbox-close');
  const lightboxPrev    = document.getElementById('lightbox-prev');
  const lightboxNext    = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  let lbImages = [];   // array of { src, alt } for the current gallery
  let lbIndex  = 0;    // current position in lbImages
  let lastFocusedElement = null;

  function openLightbox(images, startIndex) {
    lastFocusedElement = document.activeElement;
    lbImages = images;
    lbIndex  = startIndex;
    renderLightbox();
    lightboxOverlay.classList.add('active');
    // Prevent background scroll while lightbox is open
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function renderLightbox() {
    const item = lbImages[lbIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.alt || '';
    }
    lightboxCounter.textContent = `${lbIndex + 1} / ${lbImages.length}`;

    // Show/hide arrows
    if (lbImages.length <= 1) {
      lightboxPrev.classList.add('hidden');
      lightboxNext.classList.add('hidden');
    } else {
      lightboxPrev.classList.remove('hidden');
      lightboxNext.classList.remove('hidden');
    }
  }

  function lbNavigate(dir) {
    lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
    // Fade-swap the image
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      renderLightbox();
      lightboxImg.style.opacity = '1';
    }, 160);
  }

  // Attach click listener to every gallery image
  document.querySelectorAll('.project-gallery').forEach(gallery => {
    gallery.addEventListener('click', (e) => {
      const clickedMedia = e.target.closest('.project-media');
      if (!clickedMedia || clickedMedia.tagName === 'VIDEO') return;

      // Build image list from this gallery's slides
      const allSlides = Array.from(gallery.querySelectorAll('.gallery-slide'));
      const images = allSlides
        .map(slide => {
          const img = slide.querySelector('img.project-media');
          return img ? { src: img.src, alt: img.alt } : null;
        })
        .filter(Boolean);

      // Find which image was clicked
      const clickedImgSrc = clickedMedia.src;
      const startIndex = images.findIndex(img => img.src === clickedImgSrc);

      openLightbox(images, startIndex >= 0 ? startIndex : 0);
    });
  });

  // Allow zooming Hero Profile Photo in Lightbox
  const heroAvatarFrame = document.getElementById('hero-avatar-frame');
  if (heroAvatarFrame) {
    const heroAvatarImg = heroAvatarFrame.querySelector('img');
    const openProfilePhoto = () => {
      if (!heroAvatarImg) return;
      openLightbox([{
        src: heroAvatarImg.src,
        alt: 'Damián Ezequiel Fernández — AI Solutions Developer & Backend Engineer'
      }], 0);
    };
    heroAvatarFrame.addEventListener('click', openProfilePhoto);
    heroAvatarFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProfilePhoto();
      }
    });
  }

  // Attach click and keyboard listeners to certificate previews and view buttons
  const certElements = Array.from(document.querySelectorAll('.cert-card'));
  const certImages = certElements.map(card => {
    const img = card.querySelector('.cert-preview-trigger');
    if (!img) return null;
    return {
      src: img.getAttribute('data-full') || img.src,
      alt: img.getAttribute('data-title') || img.alt || 'Certificado Oficial'
    };
  }).filter(Boolean);

  certElements.forEach((card, index) => {
    const triggerBox = card.querySelector('.cert-preview-box');
    const viewBtn = card.querySelector('.cert-view-action');

    const handleOpen = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openLightbox(certImages, index);
    };

    if (triggerBox) {
      triggerBox.addEventListener('click', handleOpen);
      triggerBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleOpen(e);
        }
      });
    }
    if (viewBtn) viewBtn.addEventListener('click', handleOpen);
  });

  // Controls
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click',  (e) => { e.stopPropagation(); lbNavigate(-1); });
  lightboxNext.addEventListener('click',  (e) => { e.stopPropagation(); lbNavigate(1);  });

  // Click outside the image to close
  lightboxOverlay.addEventListener('click', (e) => {
    if (e.target === lightboxOverlay) closeLightbox();
  });

  // Keyboard: Escape = close, ArrowLeft/Right = navigate, Tab = focus trap
  document.addEventListener('keydown', (e) => {
    if (!lightboxOverlay.classList.contains('active')) return;
    if (e.key === 'Escape')      { closeLightbox();    }
    if (e.key === 'ArrowLeft')   { lbNavigate(-1);     }
    if (e.key === 'ArrowRight')  { lbNavigate(1);      }
    if (e.key === 'Tab') {
      const focusable = [lightboxClose, lightboxPrev, lightboxNext].filter(
        el => !el.classList.contains('hidden')
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Touch swipe support for lightbox modal on mobile
  let lbTouchStartX = 0;
  let lbTouchStartY = 0;
  let lbTouchEndX = 0;
  let lbTouchEndY = 0;

  lightboxOverlay.addEventListener('touchstart', (e) => {
    lbTouchStartX = e.changedTouches[0].screenX;
    lbTouchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  lightboxOverlay.addEventListener('touchend', (e) => {
    lbTouchEndX = e.changedTouches[0].screenX;
    lbTouchEndY = e.changedTouches[0].screenY;
    const diffX = lbTouchEndX - lbTouchStartX;
    const diffY = lbTouchEndY - lbTouchStartY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX > 0) {
        lbNavigate(-1);
      } else {
        lbNavigate(1);
      }
    } else if (diffY > 90) {
      closeLightbox();
    }
  }, { passive: true });

  /* ==========================================================================
     6. Certificate Category Filter Tabs
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.cert-filter-btn');
  filterButtons.forEach(btn => {
    const filterKey = btn.getAttribute('data-filter');
    const countBadge = btn.querySelector('.filter-count');
    if (countBadge) {
      const matchingCount = filterKey === 'all'
        ? certElements.length
        : certElements.filter(card => (card.getAttribute('data-category') || '').split(/\s+/).includes(filterKey)).length;
      countBadge.textContent = String(matchingCount);
    }

    btn.addEventListener('click', () => {
      const selectedFilter = btn.getAttribute('data-filter');

      filterButtons.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      certElements.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        if (selectedFilter === 'all' || categories.includes(selectedFilter)) {
          card.classList.remove('filtered-hide');
        } else {
          card.classList.add('filtered-hide');
        }
      });
    });
  });

  /* ==========================================================================
     7. Smooth Scroll Reveal Observer
     ========================================================================== */
  const revealTargets = document.querySelectorAll(
    '.project-card, .cert-card, .edu-item, .pm-pillar-card, .contact-item, .skills-console'
  );

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

    const viewportBottom = window.innerHeight + 80;
    revealTargets.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportBottom) {
        el.classList.add('reveal-item', 'revealed');
      } else {
        el.classList.add('reveal-item');
        revealObserver.observe(el);
      }
    });
  }

});

