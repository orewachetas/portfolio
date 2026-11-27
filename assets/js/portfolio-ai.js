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

  async function streamStaticText(text, onChunk, wait = () => new Promise(resolve => setTimeout(resolve, 20))) {
    const words = String(text || '').match(/\S+\s*/g) || [];
    for (let index = 0; index < words.length; index += 4) {
      const chunk = words.slice(index, index + 4).join('');
      if (onChunk(chunk) === false) return;
      if (index + 4 < words.length) await wait();
    }
  }

  function renderAnswer(markdown, fileKeys = []) {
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

  /**
   * Smart client-side agent logic that dynamically answers questions about Chetas
   */
  function generateAgentResponse(query, files) {
    const q = query.toLowerCase();

    // 1. Resume / CV
    if (/\b(resume|cv|biodata|curriculum vitae)\b/i.test(q)) {
      return {
        text: `Here is Chetas Patel's official verified resume. You can download the PDF directly below:`,
        isResume: true,
        files: ['resume.md']
      };
    }

    // 2. Technical Skills / Toolkit / Languages (Matches exact screenshot query)
    if (/\b(toolkit|skill|skills|stack|technologies|know|languages|tools|tech|c\+\+|python)\b/i.test(q)) {
      return {
        text: `# Toolkit & Skills\n\n` +
              `<div class="meta">PROGRAMMING LANGUAGES · WEB TECHNOLOGIES · TOOLS & DOMAINS</div>\n\n` +
              `## Programming Languages\n` +
              `- **Python:** Applied in machine learning experimentation, computer vision algorithms with OpenCV, and custom language tokenizer parsing logic.\n` +
              `- **C++:** Data structures, algorithms, memory-conscious development, mutation testing harnesses, and contract boundary assertions.\n\n` +
              `## Frontend Development\n` +
              `- **HTML5:** Semantic markup, accessible component structures, and modal dialogs.\n` +
              `- **CSS3:** Responsive layout systems (CSS Grid & Flexbox), custom properties, and zero-dependency dark themes.\n\n` +
              `## Libraries, Tools & Platforms\n` +
              `- **OpenCV:** Real-time computer vision, image processing, edge detection, and visual feature extraction.\n` +
              `- **Git & GitHub:** Version control, collaborative workflows, PR reviews, and open-source contributions.\n` +
              `- **VS Code:** Primary development environment, compilation diagnostics, and virtual environment debugging.\n` +
              `- **Vercel:** Cloud deployment, serverless hosting, and preview environments.\n\n` +
              `## Technical Areas\n` +
              `- **Artificial Intelligence & Machine Learning:** Neural networks, pattern recognition, and predictive systems.\n` +
              `- **Software Development & Architecture:** Modular codebases, invariants, and clean systems design.\n` +
              `- **Programming Language Development:** Tokenization algorithms, lexical grammar analysis, and AST construction.\n` +
              `- **Open-Source Development:** Active contributor to [S-AI-Projects/algo](contributions.md).\n\n` +
              `Check out his [S&AI Contributions](contributions.md) to inspect pull requests supporting these skills!`,
        files: ['toolkit.md', 'contributions.md']
      };
    }

    // 3. S&AI Open-Source Contributions
    if (/\b(sai|s&ai|contributions|contribution|pr|prs|pull request|pull requests|algo|task|tasks|combination sum|weighted word|bitap|odd even)\b/i.test(q)) {
      return {
        text: `### S&AI Open-Source Contributions (3.0 Marks)\n\n` +
              `Chetas has submitted **10 verified pull requests** to the **S-AI-Projects/algo** repository under the S&AI Projects curriculum:\n\n` +
              `- **Task #50 (PR #83):** Mutation testing and executable verification for Combination Sum in C++.\n` +
              `- **Task #49 (PR #80):** Copy semantics and \`const string&\` memory optimization for Weighted Word Mapping.\n` +
              `- **Task #48 (PR #66):** Contract boundaries and block reduction for RemovevomeR.\n` +
              `- **Task #47 (PR #59):** SQL CASE derivation and three-valued logic boundary tests with DDL fixtures.\n` +
              `- **Task #46 (PR #58):** Node.js path normalization and SHA-256 byte stream crypto digests.\n` +
              `- **Task #45 (PR #57):** Bitap string matching algorithm with locale fixture and unsigned char indexing.\n` +
              `- **Task #44 (PR #55):** Odd-Even Sort loop invariant proof and 7 bounded test variations.\n` +
              `- **Task #43 (PR #54):** Queue reversal comparative analysis (iterative auxiliary stack vs recursive call frame).\n` +
              `- **Task #42 (PR #53):** Cocktail Shaker Sort boundary conditions and non-null assertions.\n` +
              `- **Task #41 (PR #51):** Modular exponentiation automated Python verification harness.\n\n` +
              `All pull requests are actively open and verifiable on GitHub. Explore the full [S&AI Contributions](contributions.md) section!`,
        files: ['contributions.md']
      };
    }

    // 4. Tilth Project
    if (/\b(tilth|agri|agriculture|crop|soil|farming)\b/i.test(q)) {
      return {
        text: `### Tilth — Smart Agriculture Platform\n\n` +
              `**Tilth** is an agricultural knowledge and soil health platform:\n\n` +
              `- **Objective:** Democratize localized crop cultivation advice, soil nutrient analysis, and disease diagnosis for farmers.\n` +
              `- **Tech Stack:** HTML5, CSS3, Python, OpenCV, Vercel.\n` +
              `- **Role:** Strategist & Researcher in **Team Echo** (NST Vanguards).\n` +
              `- **Live Link:** [tilthsoil.vercel.app](https://tilthsoil.vercel.app)\n` +
              `- **Repository:** [github.com/orewachetas/tilth-](https://github.com/orewachetas/tilth-)\n\n` +
              `Read the complete architecture breakdown in [Tilth](tilth.md)!`,
        files: ['tilth.md']
      };
    }

    // 5. Bridge Project
    if (/\b(bridge|sign|speech|deaf|accessibility|isl|construct)\b/i.test(q)) {
      return {
        text: `### Bridge — Sign Language to Speech Converter\n\n` +
              `**Bridge** was developed during the **Construct 2.0 Hackathon**:\n\n` +
              `- **Objective:** Convert Indian Sign Language gestures into audible speech in real time.\n` +
              `- **Tech Stack:** React, Vite, Web Speech API, Firebase, Vercel.\n` +
              `- **Live Link:** [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)\n` +
              `- **Repository:** [github.com/orewachetas/signal-ISL](https://github.com/orewachetas/signal-ISL)\n\n` +
              `Read the complete architecture breakdown in [Bridge](bridge.md)!`,
        files: ['bridge.md']
      };
    }

    // 6. PQQ & Tokenizer
    if (/\b(pqq|tokenizer|compiler|parser|lexer|language|ast)\b/i.test(q)) {
      return {
        text: `### PQQ & Tokenizer — Language Internals\n\n` +
              `**PQQ** is Chetas's exploratory programming language and tokenizer project:\n\n` +
              `- **Objective:** Dissect compiler and interpreter mechanics from first principles.\n` +
              `- **Implementation:** Tokenization state machines, regex grammar parsing, and AST construction in Python.\n` +
              `- **Live Playground:** [tokenizer-eosin-eight.vercel.app](https://tokenizer-eosin-eight.vercel.app/)\n` +
              `- **Repository:** [github.com/orewachetas/Tokenizer](https://github.com/orewachetas/Tokenizer)\n\n` +
              `Explore the full project spec in [PQQ & Tokenizer](pqq.md)!`,
        files: ['pqq.md']
      };
    }

    // 7. Education
    if (/\b(education|college|university|newton|adypu|btech|degree|study|studying)\b/i.test(q)) {
      return {
        text: `### Education & Academics\n\n` +
              `- **Degree:** Bachelor of Technology (B.Tech) in Computer Science and Engineering\n` +
              `- **Specialization:** Artificial Intelligence and Machine Learning (AI & ML)\n` +
              `- **Institution:** Newton School of Technology (Ajeenkya DY Patil University, Pune)\n` +
              `- **Academic Status:** First Year Undergraduate (2026–Present, Expected Graduation: 2030)\n` +
              `- **Key Areas:** Data Structures & Algorithms in C++, Python ML workflows, OpenCV, and discrete mathematics.\n\n` +
              `See the full academic overview in [Education](education.md)!`,
        files: ['education.md']
      };
    }

    // 8. Achievements
    if (/\b(achievements|achievement|hackathon|hackathons|hacktoberfest|vanguard|vanguards)\b/i.test(q)) {
      return {
        text: `### Verified Achievements & Participation\n\n` +
              `1. **Hacktoberfest (October 2026):** Open-source collaborative development participation with an engineering team, peer code reviews, and Git branching workflows.\n` +
              `2. **Construct 2.0 Hackathon (2026):** Developed the Bridge sign-to-speech assistive technology application.\n` +
              `3. **NST Vanguards (2026):** Strategist & Researcher for Team Echo on the Tilth smart agriculture platform.\n\n` +
              `Read more in [Achievements](achievements.md)!`,
        files: ['achievements.md']
      };
    }

    // 9. Contact details
    if (/\b(contact|email|phone|reach|talk|call|hire|linkedin|github)\b/i.test(q)) {
      return {
        text: `You can reach Chetas Patel directly through the following channels:\n\n` +
              `- **Email:** [chetaspatel2008@gmail.com](mailto:chetaspatel2008@gmail.com)\n` +
              `- **Phone:** [+91 7610469950](tel:+917610469950)\n` +
              `- **GitHub (Primary):** [github.com/orewachetas](https://github.com/orewachetas)\n` +
              `- **GitHub (User Profile):** [github.com/chetaspatel2008](https://github.com/chetaspatel2008)\n` +
              `- **LinkedIn:** [linkedin.com/in/chetas-patel-076449422](https://www.linkedin.com/in/chetas-patel-076449422/)\n` +
              `- **Location:** Pune, Maharashtra, India\n\n` +
              `You can explore the full [Contact](contact.md) page for more info!`,
        files: ['contact.md']
      };
    }

    // Default overview
    return {
      text: `Hello! I am Chetas Patel's portfolio assistant. You can ask me about:\n\n` +
            `- **S&AI Contributions:** 10 verified pull requests on \`S-AI-Projects/algo\` ([Open Contributions](contributions.md))\n` +
            `- **Featured Projects:** [Tilth](tilth.md) (AgriTech), [Bridge](bridge.md) (Sign-to-Speech), or [PQQ](pqq.md) (Tokenizer)\n` +
            `- **Technical Skills:** C++, Python, HTML5, CSS3, Git, and OpenCV ([Open Toolkit](toolkit.md))\n` +
            `- **Education & Hackathons:** [Education](education.md) & [Achievements](achievements.md)\n` +
            `- **Resume:** Ask for his resume to download the verified PDF!`,
      files: ['README.md']
    };
  }

  window.PortfolioAI = {
    generateAgentResponse,
    streamStaticText,
    renderAnswer
  };
})();
