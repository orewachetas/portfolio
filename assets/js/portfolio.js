(() => {
  const files = {
    'README.md': `# Chetas Patel

<div class="meta">CSE AI/ML STUDENT · NEWTON SCHOOL OF TECHNOLOGY · PUNE, INDIA</div>

I build **practical software, intelligent AI systems, and interactive digital experiences.**

First-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology (ADYPU, Pune). I love turning ambitious ideas into functional, impactful products through code, experimentation, and relentless curiosity.

<div class="callout"><span class="metric">B.Tech AI/ML</span> building across computer vision, smart agriculture, assistive tech & interactive 3D web</div>

## The through-line

Technology becomes truly powerful when it bridges the gap between imagination and everyday real-world utility. I believe in learning by doing: whether it's developing accessible tools like sign-language-to-speech converters, designing smart agricultural advisory platforms for farmers, or crafting immersive 3D web interfaces.

I thrive at stepping outside my comfort zone, breaking down complex engineering challenges, and building solutions that create meaningful impact.

## Featured Work

- [Tilth — Smart Agriculture Platform](tilth.md) — Democratizing crop cultivation knowledge, soil health assessment, and disease detection.
- [Bridge — Sign Language to Speech](bridge.md) — Real-time assistive technology bridging communication barriers for sign language users.
- [Peroliment — Periodic Table & OpenCV](peroliment.md) — Interactive chemistry visualization powered by computer vision concepts.
- [Coca-Cola — Interactive 3D Web](coca-cola.md) — Immersive web experience with Three.js, visual animations, and scroll interactions.
- [CUPID — Interactive Web App](cupid.md) — High-touch frontend application focused on engaging digital experiences.
- [Password Manager](password-manager.md) — Security utility exploring credential management and software design.

## Explore more

Check out [all projects](projects.md), [toolkit & skills](toolkit.md), [education](education.md), or [download my resume](resume.md).`,

    'about.md': `# About me

<div class="meta">CSE (AI & ML) · NEWTON SCHOOL OF TECHNOLOGY ADYPU · PUNE, INDIA</div>

I am a first-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at **Newton School of Technology** (ADYPU, Pune).

I have a deep passion for software development, AI/ML, and building technology-driven solutions that solve tangible problems. I love understanding how things work under the hood, experimenting with cutting-edge tools, and turning creative concepts into rock-solid software.

## My Philosophy

> "I believe in learning by doing, thinking differently, embracing failures as part of the process, and continuously improving my ability to create meaningful and impactful solutions."

As someone who believes in continuous self-improvement, I actively seek out challenges that push me past conventional boundaries. Whether that involves digging into low-level C++ algorithms, training machine learning models in Python, or orchestrating responsive, animated web apps in JavaScript, I approach every project with curiosity and rigor.

## Core Interests

- **Artificial Intelligence & Machine Learning:** Neural networks, pattern recognition, predictive systems, and natural language processing.
- **Computer Vision:** Visual recognition, image processing with OpenCV, and gesture analysis (as explored in Bridge and Peroliment).
- **Interactive Web & Graphics:** Real-time 3D rendering with Three.js, reactive interfaces, and immersive user experiences.
- **Problem Solving & Software Architecture:** Designing modular, maintainable, and clean codebases in C++, Python, and modern web stacks.

## Personal Strengths

- **Curiosity & Rapid Learning:** Quickly absorbing and applying new frameworks, libraries, and paradigms.
- **Analytical & Systems Thinking:** Breaking multifaceted engineering requirements into clear, solvable modules.
- **Creative Experimentation:** Blending visual aesthetics with technical logic to build memorable experiences.
- **Resilience & Adaptability:** Eager to iterate, debug, and learn through hands-on development.`,

    'projects.md': `# All Projects

A curated selection of practical applications, assistive technologies, interactive graphics, and software solutions.

## 1. Tilth — Smart Agriculture Platform
A platform designed to make modern agricultural and crop cultivation knowledge accessible to farmers. Researched crop lifecycles, optimal sowing and harvesting seasons, agricultural tutorials, and formulated technical roadmaps for soil health assessment and automated crop disease detection.
- Deep dive: [Tilth platform overview](tilth.md)
- Domain: AgriTech · AI/ML · Knowledge Systems

## 2. Bridge — Sign Language to Speech Converter
Assistive technology conceptualized and developed to bridge communication gaps between sign language users and others. Focuses on capturing sign language gestures and translating them into clear, audible speech.
- Deep dive: [Bridge project overview](bridge.md)
- Live app: [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)
- Domain: Assistive Tech · Accessibility · Web Speech

## 3. Peroliment — Interactive Periodic Table with OpenCV
An innovative chemistry education project combining interactive periodic table exploration with computer vision techniques using OpenCV.
- Deep dive: [Peroliment project overview](peroliment.md)
- Live app: [peroliment.vercel.app](https://peroliment.vercel.app)
- Domain: Computer Vision · OpenCV · Interactive Web

## 4. Coca-Cola — Interactive 3D Web Experience
An immersive 3D promotional web project leveraging Three.js. Implements customized 3D models, smooth camera scroll-driven animations, dynamic lighting, and interactive spatial canvas elements.
- Deep dive: [Coca-Cola 3D project overview](coca-cola.md)
- Tech: Three.js · WebGL · 3D Modeling · JavaScript · CSS3

## 5. CUPID — Interactive Web Application
A modern, polished web project focused on delightful micro-interactions, responsive styling, and modern UI engineering.
- Deep dive: [CUPID project overview](cupid.md)
- Live app: [cupid-app.vercel.app](https://cupid-app.vercel.app)
- Domain: Frontend Engineering · Interactive UI · Vercel

## 6. Password Manager
A secure utility application focused on credential management, safe authentication workflows, and practical software design patterns.
- Deep dive: [Password Manager project overview](password-manager.md)
- Domain: Security · Application Architecture · Credential Vault`,

    'tilth.md': `# Tilth — Smart Agriculture Platform

<div class="meta">AGRITECH · AI/ML RESEARCH · KNOWLEDGE ACCESSIBILITY</div>

Contributed to a modern agricultural platform engineered to empower farmers with accessible cultivation intelligence and automated farm health advisory.

## The Challenge

Farmers often lack timely, localized knowledge on optimal crop rotation, disease recognition, and soil nutrient balancing. Traditional advisory channels are fragmented and slow, resulting in avoidable crop losses and suboptimal yields.

## Key Contributions & Research

- **Crop Intelligence Repository:** Conducted deep research on crop varieties, regional sowing and harvesting schedules, and structured educational farming tutorials.
- **Soil Health Assessment:** Planned data models and workflows to analyze soil quality parameters (pH, moisture, N-P-K balances) and recommend corrective soil treatments.
- **Automated Disease Detection:** Formulated system architecture for image-based plant pathology detection using computer vision to diagnose leaf anomalies before blight spreads.

## Future Roadmap

Integrating offline-first mobile sync and multilingual audio tutorials to reach rural farming communities regardless of network constraints.

<div class="callout">AgriTech · Crop Lifecycle Planning · Soil Analytics · Computer Vision</div>`,

    'bridge.md': `# Bridge — Sign Language to Speech Converter

<div class="meta">ASSISTIVE TECHNOLOGY · COMPUTER VISION · ACCESSIBILITY</div>

Conceptualized and built a real-time assistive solution aimed at dissolving communication barriers between sign language users and non-signing communities.

## The Problem

Over 70 million deaf individuals globally rely on sign language as their primary mode of communication. Everyday interactions with healthcare workers, service staff, and the general public often suffer from severe communication gaps.

## The System Architecture

- **Gesture Capture:** Ingests live video feed of hand gestures and spatial finger coordinates.
- **Pattern Translation:** Maps dynamic hand positions and gestures into recognized linguistic tokens and vocabulary.
- **Speech Synthesis:** Utilizes Web Speech API to convert identified sign phrases into natural, audible voice output in real-time.

## Live Deployment

Experience the live application here:
- **Live Demo:** [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)

<div class="callout">Accessibility · Sign-to-Speech · Gesture Recognition · Vercel Deployment</div>`,

    'peroliment.md': `# Peroliment — Periodic Table & OpenCV

<div class="meta">COMPUTER VISION · OPENCV · INTERACTIVE EDUCATION</div>

A personal development project fusing chemistry visualization with Computer Vision exploration.

## Overview

Peroliment reimagines the traditional Mendeleev periodic table as an interactive, intuitive software experience. It bridges visual data presentation with computer vision experiments using **OpenCV**.

## Engineering Highlights

- **Interactive Element Database:** Detailed thermodynamic, orbital, and atomic property cards for every chemical element.
- **OpenCV Integration:** Explored image-processing algorithms to recognize element markers, gestures, and visual card overlays.
- **Fluid Web Interface:** Responsive grid arrangement with instant search, category filtering (noble gases, alkali metals, halogens), and smooth transitions.

## Live Deployment

- **Live Application:** [peroliment.vercel.app](https://peroliment.vercel.app)

<div class="callout">OpenCV · Python · Computer Vision · Chemical Informatics · Vercel</div>`,

    'coca-cola.md': `# Coca-Cola — Interactive 3D Web Experience

<div class="meta">THREE.JS · WEBGL · 3D GRAPHICS · CREATIVE DEVELOPMENT</div>

An interactive 3D web experience built to push the limits of modern browser rendering, combining 3D product visualization with cinematic scroll choreographies.

## Creative Concept

Rather than displaying static 2D product photos, this project creates an immersive, spatial brand experience where users manipulate, rotate, and interact with a high-fidelity 3D Coca-Cola can.

## Technical Details

- **Three.js & WebGL Engine:** Configured perspective camera, ambient lights, directional spotlights, and environment reflection maps (PBR materials).
- **Scroll-Linked Animations:** Synchronized continuous 3D model rotation and camera panning to user scroll progress for a storytelling effect.
- **Performance Optimization:** Enforced efficient mesh geometry, low-overhead textures, and a fixed 60 FPS requestAnimationFrame loop across mobile and desktop.

<div class="callout">Three.js · WebGL · 3D Animation · Interactive Storytelling · Creative Dev</div>`,

    'cupid.md': `# CUPID — Interactive Web Application

<div class="meta">FRONTEND ENGINEERING · INTERACTIVE UI · MODERN WEB</div>

A modern web-based project built to explore high-touch interactive user experiences, modern animation principles, and responsive interface design.

## Technical Highlights

- **User-Centric Interface:** Designed clean, aesthetic layouts with smooth state transitions and interactive feedback.
- **Modern Web Practices:** Component-driven structure, responsive styling, and fast asset delivery.
- **Production Delivery:** Hosted and continuously deployed on Vercel with automated build pipelines.

## Live Application

- **Live Demo:** [cupid-app.vercel.app](https://cupid-app.vercel.app)

<div class="callout">Frontend Architecture · Responsive Design · Micro-interactions · Vercel</div>`,

    'password-manager.md': `# Password Manager

<div class="meta">SECURITY · SOFTWARE DESIGN · DATA PROTECTION</div>

A software utility exploring secure credential organization, encrypted local storage, and practical application security.

## Problem Statement

With hundreds of online accounts, users frequently reuse weak passwords or store them in unencrypted text files. This project was developed to implement secure password creation, storage, and retrieval workflows.

## Key Features

- **Safe Credential Vault:** Securely stores account names, usernames, and passwords with encryption.
- **Strong Password Generator:** Configurable entropy engine to generate randomized cryptographic passwords of custom lengths.
- **Clean Architecture:** Separation of cryptographic hashing/encryption routines from storage logic and UI layer.

<div class="callout">Application Security · Cryptography · Clean Architecture · Credential Management</div>`,

    'education.md': `# Education & Academics

<div class="meta">NEWTON SCHOOL OF TECHNOLOGY · ADYPU, PUNE</div>

## B.Tech in Computer Science and Engineering (AI & ML)
**Newton School of Technology (Ajeenkya DY Patil University)**  
*Pune, Maharashtra, India*  
*Duration: 2026 – Present (First Year)*

### Academic Specialization:
- Specialized in **Artificial Intelligence and Machine Learning**
- Focus on practical software engineering, low-level algorithms, data science, and modern system design.

### Key Focus Areas:
- **Data Structures & Algorithms:** Algorithmic problem-solving, complexity analysis, and object-oriented programming in C++.
- **Applied Artificial Intelligence:** Statistical modeling, machine learning fundamentals, and computer vision with Python and OpenCV.
- **Full-Stack Development:** Modern web architectures, 3D graphics (Three.js), responsive interface design, and deployment on Vercel.
- **Mathematics for Machine Learning:** Linear algebra, probability, calculus, and discrete mathematics.

### Hands-on Engineering Approach
Newton School of Technology emphasizes learning by building: shipping functional projects, participating in coding challenges, and collaborating on real-world software from day one.`,

    'toolkit.md': `# Toolkit & Skills

<div class="meta">PROGRAMMING LANGUAGES · WEB TECHNOLOGIES · TOOLS & DOMAINS</div>

## Programming Languages
- **C++:** Data structures, algorithms, object-oriented programming, and memory-conscious development.
- **Python:** Machine learning experimentation, automation, and computer vision with OpenCV.
- **JavaScript (ES6+):** Modern interactive web apps, DOM manipulation, asynchronous logic, and Three.js 3D pipelines.

## Web Technologies
- **HTML5 & CSS3:** Semantic markup, responsive layout systems (CSS Grid & Flexbox), CSS custom properties, and keyframe animations.
- **Three.js & WebGL:** 3D graphics rendering, mesh materials, camera animation, and spatial interactions.

## Libraries, Tools & Platforms
- **OpenCV:** Real-time computer vision, image processing, edge detection, and visual feature extraction.
- **Git & GitHub:** Version control, collaborative workflows, commit discipline, and open-source hosting.
- **VS Code:** Development environment, extensions, and integrated terminal debugging.
- **Vercel:** Cloud deployment, serverless hosting, and preview environments.

## Core Interests & Strengths
- Software Engineering & Architecture
- Artificial Intelligence & Machine Learning
- Computer Vision & Gesture Recognition
- Creative Problem Solving & Analytical Thinking
- Continuous Learning & Hands-On Experimentation`,

    'resume.md': `# Resume

Download Chetas Patel's official resume below or review the summary of skills, education, and projects.`,

    'contact.md': `# Contact

<div class="meta">GET IN TOUCH · PUNE, MAHARASHTRA, INDIA</div>

I am always excited to connect, collaborate on AI/ML or software development projects, discuss hackathons, or explore new ideas.

## Contact Information

- **Email:** [chetaspatel2008@gmail.com](mailto:chetaspatel2008@gmail.com)
- **Phone:** [+91 7610469950](tel:+917610469950)
- **GitHub:** [github.com/chetaspatel2008](https://github.com/chetaspatel2008)
- **LinkedIn:** [linkedin.com/in/chetas-patel-076449422](https://www.linkedin.com/in/chetas-patel-076449422/)
- **Twitter / X:** [x.com/orewachetas](https://x.com/orewachetas)
- **Location:** Pune, Maharashtra, India`
  };

  const sectionPrompts = {
    'README.md': 'Give me an overview of Chetas Patel',
    'about.md': 'Tell me about Chetas’s background and philosophy',
    'projects.md': 'Show me all of Chetas’s projects',
    'tilth.md': 'Tell me about Tilth — Smart Agriculture Platform',
    'bridge.md': 'Tell me about Bridge — Sign Language to Speech Converter',
    'peroliment.md': 'Tell me about Peroliment Periodic Table project',
    'coca-cola.md': 'Tell me about the Coca-Cola 3D Web experience',
    'cupid.md': 'Tell me about the CUPID web application',
    'password-manager.md': 'Tell me about the Password Manager project',
    'education.md': 'Where does Chetas study?',
    'toolkit.md': 'What skills and technologies does Chetas know?',
    'resume.md': 'Can I see Chetas Patel’s resume?',
    'contact.md': 'How can I contact Chetas Patel?'
  };

  const topics = [
    { key: 'tilth.md', aliases: ['tilth', 'agriculture', 'farming', 'crops', 'soil', 'farmer'], keywords: ['disease detection', 'smart agriculture', 'cultivation'] },
    { key: 'bridge.md', aliases: ['bridge', 'sign language', 'speech', 'deaf', 'accessibility', 'sign to speech'], keywords: ['gesture', 'converter', 'assistive'] },
    { key: 'peroliment.md', aliases: ['peroliment', 'periodic table', 'opencv', 'elements', 'chemistry'], keywords: ['periodic', 'table', 'computer vision'] },
    { key: 'coca-cola.md', aliases: ['coca cola', 'cocacola', 'coca-cola', 'three.js', 'threejs', '3d', 'can'], keywords: ['webgl', '3d web', 'animation'] },
    { key: 'cupid.md', aliases: ['cupid', 'cupid app', 'ui project'], keywords: ['frontend', 'interactive web', 'vercel'] },
    { key: 'password-manager.md', aliases: ['password manager', 'passwords', 'security', 'credentials'], keywords: ['credential vault', 'encryption', 'auth'] },
    { key: 'projects.md', aliases: ['projects', 'all projects', 'work', 'creations', 'apps', 'github repos'], keywords: ['portfolio', 'built', 'show projects'] },
    { key: 'about.md', aliases: ['about', 'who is chetas', 'background', 'bio', 'philosophy', 'strengths'], keywords: ['curious', 'learning by doing', 'ambitious'] },
    { key: 'education.md', aliases: ['education', 'college', 'university', 'newton school', 'adypu', 'btech', 'degree'], keywords: ['pune', 'academics', 'first year'] },
    { key: 'toolkit.md', aliases: ['skills', 'toolkit', 'tech stack', 'languages', 'technologies', 'tools', 'c++', 'python', 'javascript'], keywords: ['html', 'css', 'git', 'opencv', 'three.js'] },
    { key: 'resume.md', aliases: ['resume', 'cv', 'curriculum vitae', 'download resume', 'pdf'], keywords: ['resume pdf', 'experience summary'] },
    { key: 'contact.md', aliases: ['contact', 'email', 'phone', 'reach', 'talk', 'linkedin', 'twitter', 'github'], keywords: ['chetaspatel2008@gmail.com', 'hire', 'get in touch'] },
    { key: 'README.md', aliases: ['overview', 'introduction', 'home', 'summary'], keywords: ['my portfolio', 'portfolio workspace'] }
  ];

  function render(md) {
    let raw = md
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
      .replace(/^<div class="meta">(.*?)<\/div>$/gm, '<div class="meta">$1</div>')
      .replace(/^<div class="callout">(.*?)<\/div>$/gm, '<div class="callout">$1</div>')
      .replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>')
      .replace(/^- (.*)$/gm, '<li>$1</li>');

    raw = raw
      .split(/\n\n+/)
      .map(block => {
        if (/^<(h[1-3]|div|blockquote|li|ul|ol|img|p)/.test(block)) return block;
        if (block.startsWith('<li>')) return `<ul>${block}</ul>`;
        return `<p>${block}</p>`;
      })
      .join('\n');

    return raw
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, target) => {
        if (files[target]) {
          return `<a href="#${target}" data-file="${target}">${label}</a>`;
        }
        return `<a href="${target}" target="_blank" rel="noreferrer">${label} ↗</a>`;
      });
  }

  const tree = [...document.querySelectorAll('.tree-file')];
  const response = document.getElementById('response');
  const welcome = document.querySelector('.welcome');
  const chatInput = document.getElementById('chatInput');
  const sendButton = document.getElementById('sendButton');
  const explorer = document.getElementById('explorer');
  const explorerToggle = document.getElementById('explorerToggle');
  const sidebarCollapseToggle = document.getElementById('sidebarCollapseToggle');
  const newChatButton = document.getElementById('newChatButton');
  const searchButton = document.getElementById('searchButton');
  const searchDialog = document.getElementById('searchDialog');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const closeSearchButton = document.getElementById('closeSearchButton');
  const shareButton = document.getElementById('shareButton');
  const shareDialog = document.getElementById('shareDialog');
  const shareLinkInput = document.getElementById('shareLinkInput');
  const copyShareLinkButton = document.getElementById('copyShareLinkButton');
  const closeShareButton = document.getElementById('closeShareButton');
  const moreButton = document.getElementById('moreButton');
  const moreMenu = document.getElementById('moreMenu');
  const toast = document.getElementById('toast');
  const welcomeTitleText = document.getElementById('welcomeTitleText');
  const welcomeTitleCursor = document.getElementById('welcomeTitleCursor');
  const aiStatus = document.getElementById('aiStatus');

  let chatGeneration = 0;
  const resumePath = 'assets/files/Chetas_Patel_Resume.pdf';

  function resumeCard() {
    return `<a class="attachment-card" href="${resumePath}" download="Chetas_Patel_Resume.pdf">
      <span class="pdf-badge">PDF</span>
      <span class="attachment-name">
        <strong>Chetas_Patel_Resume.pdf</strong>
        <small>Chetas Patel · CSE AI/ML Student</small>
      </span>
      <span class="download-icon" aria-hidden="true">↓</span>
    </a>`;
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function resizeComposer() {
    chatInput.style.height = 'auto';
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 130)}px`;
    chatInput.style.overflowY = chatInput.scrollHeight > 130 ? 'auto' : 'hidden';
  }

  function updateSendButton() {
    sendButton.disabled = chatInput.disabled || !chatInput.value.trim();
  }

  function setSidebarOpen(isOpen) {
    explorer.classList.toggle('closed', !isOpen);
    for (const button of [explorerToggle, sidebarCollapseToggle]) {
      if (button) {
        button.setAttribute('aria-expanded', String(isOpen));
        button.setAttribute('aria-label', isOpen ? 'Collapse sidebar' : 'Open sidebar');
        button.textContent = isOpen ? '◧' : '☰';
      }
    }
  }

  if (explorerToggle) {
    explorerToggle.addEventListener('click', () => {
      setSidebarOpen(explorer.classList.contains('closed'));
    });
  }

  if (sidebarCollapseToggle) {
    sidebarCollapseToggle.addEventListener('click', () => {
      setSidebarOpen(false);
    });
  }

  function showFile(name, animate = true) {
    if (!files[name]) return;
    chatGeneration++;
    const generation = chatGeneration;
    chatInput.disabled = false;
    updateSendButton();

    tree.forEach(b => b.classList.toggle('selected', b.dataset.file === name));
    welcome.hidden = true;
    response.hidden = false;

    const body = render(files[name]) + (name === 'resume.md' ? resumeCard() : '');
    const userPrompt = sectionPrompts[name] || `Open ${name}`;

    response.innerHTML = `
      <div class="user-message">${userPrompt}</div>
      <div class="assistant-message">
        <div class="assistant-avatar">✳</div>
        <div class="assistant-content">${body}</div>
      </div>
    `;

    if (window.innerWidth <= 720) {
      setSidebarOpen(false);
    }

    const scrollContainer = document.querySelector('.chat-scroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;
  }

  function startNewChat() {
    chatGeneration++;
    response.hidden = true;
    response.innerHTML = '';
    welcome.hidden = false;
    tree.forEach(b => b.classList.remove('selected'));
    const defaultFile = tree.find(b => b.dataset.file === 'README.md');
    if (defaultFile) defaultFile.classList.add('selected');
    chatInput.value = '';
    chatInput.disabled = false;
    resizeComposer();
    updateSendButton();
    runTypewriter();
  }

  function runTypewriter() {
    if (!welcomeTitleText || !welcomeTitleCursor) return;
    welcomeTitleText.textContent = '';
    welcomeTitleCursor.classList.add('is-active');
    const phrase = 'What would you like to explore?';
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < phrase.length) {
        welcomeTitleText.textContent += phrase[idx];
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 45);
  }

  // Handle User Message Submission
  async function send() {
    const question = chatInput.value.trim();
    if (!question || sendButton.disabled) return;

    const generation = ++chatGeneration;
    welcome.hidden = true;
    response.hidden = false;

    const safeQuestion = question.replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));

    response.insertAdjacentHTML('beforeend', `<div class="user-message">${safeQuestion}</div>`);

    const pending = document.createElement('div');
    pending.className = 'assistant-message';
    pending.innerHTML = `
      <div class="assistant-avatar">✳</div>
      <div class="assistant-content">
        <div class="thinking-indicator"><span class="thinking-label">Thinking…</span></div>
        <div class="assistant-answer" aria-live="polite"></div>
      </div>
    `;
    response.append(pending);

    chatInput.value = '';
    resizeComposer();
    chatInput.disabled = true;
    sendButton.disabled = true;

    const scrollContainer = document.querySelector('.chat-scroll');
    if (scrollContainer) scrollContainer.scrollTop = scrollContainer.scrollHeight;

    const answerLine = pending.querySelector('.assistant-answer');
    const thinking = pending.querySelector('.thinking-indicator');
    const pendingContent = pending.querySelector('.assistant-content');

    // Simulate thinking delay then synthesize
    await new Promise(r => setTimeout(r, 450));
    if (generation !== chatGeneration) return;

    const agentResult = window.PortfolioAI
      ? window.PortfolioAI.generateAgentResponse(question, files)
      : { text: "I'm Chetas's portfolio assistant. Feel free to browse his projects or resume!" };

    thinking.hidden = true;

    let streamedText = '';
    if (window.PortfolioAI && window.PortfolioAI.streamStaticText) {
      await window.PortfolioAI.streamStaticText(agentResult.text, chunk => {
        if (generation !== chatGeneration) return false;
        streamedText += chunk;
        answerLine.innerHTML = window.PortfolioAI.renderAnswer(streamedText, Object.keys(files));
        if (scrollContainer) scrollContainer.scrollTop = scrollContainer.scrollHeight;
      });
    } else {
      answerLine.innerHTML = render(agentResult.text);
    }

    if (agentResult.isResume) {
      pendingContent.insertAdjacentHTML('beforeend', resumeCard());
    }

    chatInput.disabled = false;
    updateSendButton();
    chatInput.focus();
    if (scrollContainer) scrollContainer.scrollTop = scrollContainer.scrollHeight;
  }

  // Search Logic
  function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '<p class="search-empty">Type to search sections, skills, or projects…</p>';
      return;
    }

    const matches = [];
    for (const [fileName, content] of Object.entries(files)) {
      const titleMatch = content.match(/^#\s+(.*)$/m);
      const title = titleMatch ? titleMatch[1] : fileName;
      if (title.toLowerCase().includes(q) || content.toLowerCase().includes(q)) {
        matches.push({ fileName, title });
      }
    }

    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">No results found for “' + query + '”. Try another keyword.</p>';
      return;
    }

    searchResults.innerHTML = matches.map(m => `
      <button class="search-result" type="button" data-file="${m.fileName}">
        <strong>${m.title}</strong>
        <span style="display:block;color:#888;font-size:11px;margin-top:2px;">${m.fileName}</span>
      </button>
    `).join('');
  }

  // Event Listeners
  document.addEventListener('click', e => {
    // Links inside rendered markdown that point to other files
    const link = e.target.closest('a[data-file]');
    if (link) {
      e.preventDefault();
      showFile(link.dataset.file);
      return;
    }

    // Sidebar navigation files
    const treeFile = e.target.closest('.tree-file');
    if (treeFile) {
      showFile(treeFile.dataset.file);
      return;
    }

    // Welcome suggestion pills
    const suggestion = e.target.closest('.suggestions button[data-file]');
    if (suggestion) {
      showFile(suggestion.dataset.file);
      return;
    }

    // Search results item
    const searchRes = e.target.closest('.search-result[data-file]');
    if (searchRes) {
      searchDialog.close();
      showFile(searchRes.dataset.file);
      return;
    }

    // Brand Codex button
    if (e.target.closest('.codex-brand')) {
      showFile('README.md');
      return;
    }

    // Header More Menu Toggle
    if (e.target.closest('#moreButton')) {
      const isExpanded = moreButton.getAttribute('aria-expanded') === 'true';
      moreButton.setAttribute('aria-expanded', String(!isExpanded));
      moreMenu.hidden = isExpanded;
      return;
    } else if (!e.target.closest('.more-wrap') && moreMenu) {
      moreMenu.hidden = true;
      if (moreButton) moreButton.setAttribute('aria-expanded', 'false');
    }

    // Copy link inside moreMenu
    if (e.target.closest('[data-menu-action="copy-link"]')) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Portfolio link copied to clipboard!');
      moreMenu.hidden = true;
      return;
    }
  });

  if (chatInput) {
    chatInput.addEventListener('input', () => {
      resizeComposer();
      updateSendButton();
    });

    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send();
      }
    });
  }

  if (sendButton) {
    sendButton.addEventListener('click', send);
  }

  if (newChatButton) {
    newChatButton.addEventListener('click', startNewChat);
  }

  // Search Dialog handling
  if (searchButton && searchDialog) {
    searchButton.addEventListener('click', () => {
      searchDialog.showModal();
      searchInput.value = '';
      performSearch('');
      searchInput.focus();
    });

    closeSearchButton.addEventListener('click', () => searchDialog.close());

    searchInput.addEventListener('input', () => performSearch(searchInput.value));

    searchDialog.addEventListener('click', e => {
      if (e.target === searchDialog) searchDialog.close();
    });
  }

  // Share Dialog handling
  if (shareButton && shareDialog) {
    shareButton.addEventListener('click', () => {
      shareLinkInput.value = window.location.href;
      shareDialog.showModal();
    });

    closeShareButton.addEventListener('click', () => shareDialog.close());

    copyShareLinkButton.addEventListener('click', () => {
      navigator.clipboard.writeText(shareLinkInput.value);
      showToast('Link copied to clipboard!');
      shareDialog.close();
    });

    shareDialog.addEventListener('click', e => {
      if (e.target === shareDialog) shareDialog.close();
    });
  }

  // Keyboard shortcut Cmd+K or Ctrl+K for search
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchDialog) {
        if (searchDialog.open) searchDialog.close();
        else {
          searchDialog.showModal();
          searchInput.value = '';
          performSearch('');
          searchInput.focus();
        }
      }
    }
  });

  // App initialization
  function initApp() {
    setTimeout(() => {
      document.body.classList.remove('booting');
      document.body.classList.add('ready');
      runTypewriter();
    }, 400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();

