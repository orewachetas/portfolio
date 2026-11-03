/**
 * Chetas Patel — Portfolio AI Engine
 * Handles semantic matching, streaming text synthesis, and markdown formatting.
 */
(() => {
  function plainText(content) {
    return String(content || '')
      .replace(/<img\b[^>]*\balt=["']([^"']*)["'][^>]*>/gi, '$1')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function buildPortfolioContext(files, selectedFiles) {
    const selected = Array.isArray(selectedFiles) ? new Set(selectedFiles) : null;
    return Object.entries(files)
      .filter(([name]) => !selected || selected.has(name))
      .map(([name, content]) => `### ${name}\n${plainText(content)}`)
      .join('\n\n');
  }

  function createTextStreamer(onText) {
    return {
      push(text) {
        if (text) onText(String(text));
      },
      finish() {
        return Promise.resolve();
      },
      reset() {}
    };
  }

  async function streamStaticText(text, onChunk, wait = () => new Promise(resolve => setTimeout(resolve, 25))) {
    const words = String(text || '').match(/\S+\s*/g) || [];
    for (let index = 0; index < words.length; index += 4) {
      const chunk = words.slice(index, index + 4).join('');
      if (onChunk(chunk) === false) return;
      if (index + 4 < words.length) await wait();
    }
  }

  function containsKorean(text) {
    return /[\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]/u.test(String(text || ''));
  }

  function renderAnswer(markdown, fileKeys = [], approvedLinks = []) {
    if (!markdown) return '';
    let html = markdown
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
      .replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>')
      .replace(/^- (.*)$/gm, '<li>$1</li>');

    html = html
      .split(/\n\n+/)
      .map(block => {
        if (/^<(h[1-3]|div|blockquote|li|ul|ol|img|p)/.test(block)) return block;
        if (block.startsWith('<li>')) return `<ul>${block}</ul>`;
        return `<p>${block}</p>`;
      })
      .join('\n');

    html = html
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, target) => {
        if (fileKeys.includes(target)) {
          return `<a href="#${target}" data-file="${target}">${label}</a>`;
        }
        return `<a href="${target}" target="_blank" rel="noreferrer">${label} ↗</a>`;
      });

    return html;
  }

  function isDailyQuotaError(error) {
    return error?.code === 'UPSTREAM_DAILY_QUOTA_EXHAUSTED';
  }

  function isUpstreamRateLimitError(error) {
    return isDailyQuotaError(error) || error?.code === 'UPSTREAM_RATE_LIMITED';
  }

  function isIncompleteModelOutputError(error) {
    return ['MODEL_OUTPUT_TRUNCATED', 'MODEL_OUTPUT_TOO_LONG', 'EMPTY_MODEL_RESPONSE', 'MODEL_OUTPUT_REJECTED'].includes(error?.code);
  }

  /**
   * Smart client-side agent logic that dynamically answers questions about Chetas
   */
  function generateAgentResponse(query, files) {
    const q = query.toLowerCase();

    // 1. Resume / CV
    if (/\b(resume|cv|biodata|curriculum vitae)\b/i.test(q)) {
      return {
        text: `Here is Chetas Patel's current resume. You can download the PDF directly below:`,
        isResume: true,
        files: ['resume.md']
      };
    }

    // 2. Contact details
    if (/\b(contact|email|phone|reach|talk|call|hire|linkedin|github|twitter|x\.com)\b/i.test(q)) {
      return {
        text: `You can reach Chetas Patel directly through the following channels:\n\n` +
              `- **Email:** [chetaspatel2008@gmail.com](mailto:chetaspatel2008@gmail.com)\n` +
              `- **Phone:** [+91 7610469950](tel:+917610469950)\n` +
              `- **LinkedIn:** [linkedin.com/in/chetas-patel-076449422](https://www.linkedin.com/in/chetas-patel-076449422/)\n` +
              `- **GitHub:** [github.com/chetaspatel2008](https://github.com/chetaspatel2008)\n` +
              `- **Twitter / X:** [x.com/orewachetas](https://x.com/orewachetas)\n` +
              `- **Location:** Pune, Maharashtra, India\n\n` +
              `You can explore the full [Contact](contact.md) page for more info!`,
        files: ['contact.md']
      };
    }

    // 3. Tilth
    if (/\b(tilth|agri|agriculture|farmer|soil|crop|harvest)\b/i.test(q)) {
      return {
        text: `**Tilth — Smart Agriculture Platform** is one of Chetas's core projects aimed at democratizing farming knowledge.\n\n` +
              `### Key Highlights:\n` +
              `- Built to make critical crop cultivation intelligence and farming tutorials readily accessible to farmers.\n` +
              `- Researched detailed crop lifecycles, seasonal sowing and harvesting cycles, and regional best practices.\n` +
              `- Conducted technical research and system planning for automated soil health assessment and crop disease detection.\n\n` +
              `Read the complete breakdown in [Tilth (Smart Agri)](tilth.md) or explore [All Projects](projects.md).`,
        files: ['tilth.md']
      };
    }

    // 4. Bridge (Sign Language)
    if (/\b(bridge|sign language|sign|speech|deaf|mute|accessibility|hearing)\b/i.test(q)) {
      return {
        text: `**Bridge — Sign Language to Speech Converter** is an assistive tech application developed by Chetas to dissolve communication barriers.\n\n` +
              `### Key Features:\n` +
              `- Conceptualized to bridge the gap between sign language users and non-signers.\n` +
              `- Focuses on capturing sign language gestures and converting them into synthesized, intelligible speech in real-time.\n` +
              `- Live deployment: [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)\n\n` +
              `Learn more in [Bridge Project](bridge.md) or test the live web app!`,
        files: ['bridge.md']
      };
    }

    // 5. Peroliment
    if (/\b(peroliment|periodic|element|chemistry|opencv|computer vision)\b/i.test(q)) {
      return {
        text: `**Peroliment** is an innovative interactive Periodic Table project combining web development with Computer Vision principles using **OpenCV**.\n\n` +
              `### Project Highlights:\n` +
              `- Designed to make exploring chemical elements visually engaging and interactive.\n` +
              `- Explores computer vision and OpenCV integration for visual element interactions.\n` +
              `- Live deployment: [peroliment.vercel.app](https://peroliment.vercel.app)\n\n` +
              `Check out the full overview in [Peroliment](peroliment.md).`,
        files: ['peroliment.md']
      };
    }

    // 6. Coca-Cola 3D Web
    if (/\b(coca|cola|three\.js|threejs|3d|webgl|animation|can)\b/i.test(q)) {
      return {
        text: `**Coca-Cola — Interactive 3D Website** is an exploratory graphics project built using **Three.js** and WebGL.\n\n` +
              `### Engineering Highlights:\n` +
              `- Rendered detailed 3D models with customized shaders, environment lighting, and metallic reflections.\n` +
              `- Developed scroll-driven camera choreography and interactive spatial navigation.\n` +
              `- Focused on 60 FPS rendering performance and immersive web interactions.\n\n` +
              `Read the full story in [Coca-Cola 3D Web](coca-cola.md).`,
        files: ['coca-cola.md']
      };
    }

    // 7. CUPID
    if (/\b(cupid|cupid-app|ui|frontend)\b/i.test(q)) {
      return {
        text: `**CUPID** is a web-based frontend development project engineered by Chetas that focuses on interactive user experiences and clean interface design.\n\n` +
              `### Overview:\n` +
              `- Built with a modern responsive frontend architecture.\n` +
              `- Emphasizes fluid micro-interactions and smooth user workflows.\n` +
              `- Live web app: [cupid-app.vercel.app](https://cupid-app.vercel.app)\n\n` +
              `Explore more details in [CUPID Web App](cupid.md).`,
        files: ['cupid.md']
      };
    }

    // 8. Password Manager
    if (/\b(password|manager|security|credential|encrypt|auth)\b/i.test(q)) {
      return {
        text: `**Password Manager** is a security-oriented software utility developed to organize and protect user credentials.\n\n` +
              `### Overview:\n` +
              `- Explores safe password storage, authentication paradigms, and clean architectural design.\n` +
              `- Built to provide users with a structured, reliable credential vault.\n\n` +
              `Read more in [Password Manager](password-manager.md).`,
        files: ['password-manager.md']
      };
    }

    // 9. Skills / Toolkit / Languages
    if (/\b(skills?|tech stack|toolkit|technology|technologies|languages?|c\+\+|python|javascript|html|css|opencv|git)\b/i.test(q)) {
      return {
        text: `Here is a summary of Chetas Patel’s technical skills and toolset:\n\n` +
              `- **Programming Languages:** C++, Python, JavaScript (ES6+)\n` +
              `- **Web Technologies:** HTML5, CSS3, Three.js, Responsive UI\n` +
              `- **Libraries & Tools:** OpenCV, Git, GitHub, VS Code, Vercel\n` +
              `- **Core Domains:** Artificial Intelligence & Machine Learning, Computer Vision, Software Engineering, Problem Solving\n\n` +
              `Browse the detailed breakdown on the [Toolkit](toolkit.md) page.`,
        files: ['toolkit.md']
      };
    }

    // 10. Education / College / Newton School
    if (/\b(education|college|university|school|degree|btech|b\.tech|study|adypu|newton)\b/i.test(q)) {
      return {
        text: `Chetas Patel is currently pursuing his **B.Tech in Computer Science and Engineering specializing in Artificial Intelligence and Machine Learning** at **Newton School of Technology (ADYPU, Pune)** (First Year | 2026 – Present).\n\n` +
              `His studies focus on hands-on software development, core data structures & algorithms in C++, applied machine learning, computer vision, and building end-to-end applications.\n\n` +
              `Check out the complete academic overview in [Education](education.md).`,
        files: ['education.md']
      };
    }

    // 11. Projects in general
    if (/\b(projects?|work|portfolio|built|apps?|creations?)\b/i.test(q)) {
      return {
        text: `Chetas has built and contributed to several standout projects:\n\n` +
              `1. [Tilth](tilth.md) — Smart Agriculture Platform for crop advisory & disease detection.\n` +
              `2. [Bridge](bridge.md) — Sign language to speech converter for seamless accessibility ([Live Demo](https://bridge-eosin-eta.vercel.app/)).\n` +
              `3. [Peroliment](peroliment.md) — Interactive Periodic Table with OpenCV integration ([Live Demo](https://peroliment.vercel.app)).\n` +
              `4. [Coca-Cola 3D](coca-cola.md) — Interactive 3D Web experience using Three.js.\n` +
              `5. [CUPID](cupid.md) — Interactive web application ([Live Demo](https://cupid-app.vercel.app)).\n` +
              `6. [Password Manager](password-manager.md) — Credential management and security tool.\n\n` +
              `Browse [All Projects](projects.md) to explore them in detail!`,
        files: ['projects.md']
      };
    }

    // 12. About Chetas / Who are you / General overview
    if (/\b(chetas|who|about|tell me|intro|introduction|background|yourself|him)\b/i.test(q)) {
      return {
        text: `**Chetas Patel** is a first-year Computer Science & Engineering student specializing in **AI and Machine Learning** at Newton School of Technology (ADYPU, Pune).\n\n` +
              `He is passionate about software engineering, computer vision, and building impactful, practical applications. His portfolio highlights hands-on work with C++, Python, JavaScript, Three.js, and OpenCV across projects in smart agriculture ([Tilth](tilth.md)), accessibility ([Bridge](bridge.md)), and interactive 3D graphics ([Coca-Cola](coca-cola.md)).\n\n` +
              `Explore his [About Me](about.md) page or [Portfolio Overview](README.md) to learn more!`,
        files: ['about.md', 'README.md']
      };
    }

    // Default Fallback
    return {
      text: `I'm Chetas Patel’s portfolio workspace assistant. I can help answer questions about his background, projects, skills, education, contact info, or share his resume.\n\n` +
            `Try exploring:\n` +
            `- [Portfolio Overview](README.md)\n` +
            `- [About Chetas](about.md)\n` +
            `- [Featured Projects](projects.md)\n` +
            `- [Toolkit & Skills](toolkit.md)\n` +
            `- [Education](education.md)\n` +
            `- [Download Resume](resume.md)\n` +
            `- [Contact Chetas](contact.md)`,
      files: ['README.md']
    };
  }

  const api = {
    plainText,
    buildPortfolioContext,
    createTextStreamer,
    streamStaticText,
    containsKorean,
    renderAnswer,
    isDailyQuotaError,
    isUpstreamRateLimitError,
    isIncompleteModelOutputError,
    generateAgentResponse
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof globalThis !== 'undefined') globalThis.PortfolioAI = api;
})();

