/**
 * Chetas Patel — Portfolio AI Engine
 * Semantic query understanding, pronoun resolution (he/him/his), and contextual response synthesis.
 */
(() => {
  const STOP_WORDS = new Set([
    'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as',
    'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can',
    'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had',
    'has', 'have', 'having', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'just', 'me', 'more',
    'most', 'my', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'our',
    'out', 'over', 'own', 'same', 'should', 'so', 'some', 'such', 'than', 'that', 'the', 'their',
    'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under', 'until',
    'up', 'very', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why',
    'will', 'with', 'you', 'your'
  ]);

  const IGNORED_SEARCH_WORDS = new Set([
    'chetas', 'patel', 'he', 'him', 'his', 'this', 'person', 'portfolio', 'workspace', 'work', 'tell', 'show'
  ]);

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

  async function streamStaticText(text, onChunk, wait = () => new Promise(resolve => setTimeout(resolve, 18))) {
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

    html = html.replace(/<blockquote>\s*<\/blockquote>/g, '');
    return html;
  }

  /**
   * Helper to normalize third-person pronoun queries into canonical forms
   */
  function normalizePronouns(query) {
    let s = query.trim().toLowerCase().replace(/[?!.,;]+$/, '');

    // Identity / About queries
    if (/\b(who('s| is) (he|him|this|this person|the dev|the developer|the author))\b/i.test(s) ||
        /\b(tell me about (him|this person|the developer))\b/i.test(s) ||
        /\b(about him)\b/i.test(s) ||
        /\b(introduce (him|this person))\b/i.test(s) ||
        /\b(what (does (he|this person) do|(he|this person) does))\b/i.test(s) ||
        /\b(what is (his|this person's) (background|bio|biography|profile|story))\b/i.test(s)) {
      return 'who is chetas';
    }

    // Best / Top project queries
    if (/\b(top|best|flagship|main|favorite|biggest|most impressive|proudest)\s*(project|app|work|creation|software)\b/i.test(s) ||
        /\b(project|app).*(top|best|flagship|main|most impressive)\b/i.test(s)) {
      return 'top best project';
    }

    // Projects queries
    if (/\b(what (did|has) (he|this person) (build|built|make|made|created?|done|worked on))\b/i.test(s) ||
        /\b(what are (his|this person's) (projects?|creations?|apps?))\b/i.test(s) ||
        /\b((his|this person's) (projects?|work))\b/i.test(s) ||
        /\b(show (me )?(his|this person's) (projects?|work))\b/i.test(s) ||
        /\b(what (did|has) (he|this person) develop)\b/i.test(s) ||
        /\b(projects?|apps?|applications?)\b/i.test(s)) {
      return 'all projects';
    }

    // Skills / Stack queries
    if (/\b(what does (he|this person) (know|do|code in))\b/i.test(s) ||
        /\b(what (are|is) (his|this person's) (skills?|tech\s*stack|tools?|languages?))\b/i.test(s) ||
        /\b(what can (he|this person) do)\b/i.test(s) ||
        /\b(what is (he|this person) good at)\b/i.test(s) ||
        /\b((his|this person's) (skills?|tech\s*stack|toolkit))\b/i.test(s)) {
      return 'toolkit and skills';
    }

    // Education queries
    if (/\b(where (did|does|is|has) (he|this person|chetas) (study|studied|studying|learn|learned|go|gone|attend|attended|went))\b/i.test(s) ||
        /\b((what|which) (college|university|school|institution) (did|does|is|has) (he|this person|chetas))\b/i.test(s) ||
        /\b((what|which) degree (did|does|is|has) (he|this person|chetas))\b/i.test(s) ||
        /\b((where|what) (is|was) (his|this person's|chetas('s)?) (college|university|school|education|degree))\b/i.test(s) ||
        /\b(where did he studied|where did he study|where does he study|where did he go to college|which college is he in)\b/i.test(s) ||
        /\b((his|this person's) education)\b/i.test(s)) {
      return 'education';
    }

    // Contributions queries
    if (/\b(what are (his|this person's) (contributions?|pull requests?|prs?))\b/i.test(s) ||
        /\b(what did (he|this person) contribute)\b/i.test(s) ||
        /\b(what has (he|this person) contributed)\b/i.test(s) ||
        /\b((his|this person's) (contributions?|prs?))\b/i.test(s)) {
      return 'contributions';
    }

    // PR status queries
    if (/\b(are (his|this person's) prs? merged|did (his|this person's) prs? get merged|why are (his|this person's) prs? open)\b/i.test(s)) {
      return 'are your prs merged';
    }

    // Contact queries
    if (/\b(how (can i|to) (contact|reach|talk to|message) (him|this person))\b/i.test(s) ||
        /\b((his|this person's) (email|phone|linkedin|github|contact))\b/i.test(s) ||
        /\b(where is (he|this person) (from|located|based|staying|living))\b/i.test(s)) {
      return 'contact chetas';
    }

    // Resume queries
    if (/\b((his|this person's) (resume|cv)|can i see (his|this person's) resume|download (his|this person's) resume|show (his|this person's) resume)\b/i.test(s)) {
      return 'resume';
    }

    // Hiring / Internship queries
    if (/\b(why should (we|i) hire (him|this person)|can (we|i) hire (him|this person)|is (he|this person) (open|available|looking) (for|to) internships?)\b/i.test(s)) {
      return 'why hire chetas';
    }

    // Achievements queries
    if (/\b(what are (his|this person's) achievements?|what hackathons did (he|this person) do)\b/i.test(s)) {
      return 'achievements';
    }

    return s;
  }

  /**
   * Clean semantic search fallback across workspace files
   * NEVER outputs broken blockquotes (>) or empty vertical bars.
   */
  function semanticSearchFiles(q, files) {
    if (!files) return null;
    const cleanQ = q.toLowerCase();

    // Extract genuine topical search terms (filtering stop words and ambient terms like 'chetas')
    const searchTerms = cleanQ
      .replace(/[^a-z0-9\s+#]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !STOP_WORDS.has(w) && !IGNORED_SEARCH_WORDS.has(w));

    if (!searchTerms.length) return null;

    let bestScore = 0;
    let bestSection = null;
    let bestFile = null;

    for (const [fileName, rawContent] of Object.entries(files)) {
      // Exclude README.md and resume.md from generic semantic fallback to avoid false positives
      if (fileName === 'resume.md' || fileName === 'README.md') continue;

      const text = plainText(rawContent);
      const sections = text.split(/(?=\n#{1,3}\s)/);

      for (const section of sections) {
        const lowerSection = section.toLowerCase();
        let score = 0;

        for (const term of searchTerms) {
          if (lowerSection.includes(term)) {
            score += 3;
            const headingMatch = section.match(/^#+\s*(.*)/);
            if (headingMatch && headingMatch[1].toLowerCase().includes(term)) {
              score += 6;
            }
          }
        }

        if (score > bestScore) {
          bestScore = score;
          bestSection = section.trim();
          bestFile = fileName;
        }
      }
    }

    if (bestScore >= 5 && bestSection) {
      const cleanSnippet = bestSection
        .replace(/<[^>]*>/g, '')
        .replace(/^#+\s+/gm, '')
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0 && !line.startsWith('TARGET REPOSITORY:'))
        .slice(0, 4)
        .join('\n\n');

      const title = bestFile.replace('.md', '');
      const displayTitle = title.charAt(0).toUpperCase() + title.slice(1);

      return {
        text: `### Overview: ${displayTitle}\n\n` +
              `${cleanSnippet}\n\n` +
              `For full details, explore [${displayTitle}](${bestFile})!`,
        files: [bestFile]
      };
    }

    return null;
  }

  /**
   * Comprehensive intelligent agent logic that accurately answers questions about Chetas
   */
  function generateAgentResponse(query, files) {
    const rawQ = query.trim().toLowerCase();
    const q = normalizePronouns(rawQ);

    const match = re => re.test(rawQ) || re.test(q);

    // 1. Greetings & Small Talk
    if (/^(hi|hello|hey|greetings|good (morning|afternoon|evening)|howdy|sup)\b/i.test(rawQ)) {
      return {
        text: `Hello! I am Chetas Patel's portfolio assistant.\n\n` +
              `I can answer questions about his **engineering projects**, **open-source contributions**, **technical stack (C++, Python)**, **education at Newton School of Technology**, or provide his **verified resume**.\n\n` +
              `What would you like to know about Chetas?`,
        files: ['README.md']
      };
    }

    if (/\b(how are you|how do you do|what('s| is) up)\b/i.test(rawQ)) {
      return {
        text: `I'm doing great, thank you! I'm ready to walk you through Chetas Patel's projects, technical skills, open-source work, and achievements. How can I help you today?`,
        files: ['README.md']
      };
    }

    if (/\b(thank you|thanks|appreciate it|awesome|great|cool|good job)\b/i.test(rawQ)) {
      return {
        text: `You're very welcome! If you have any more questions about Chetas's codebases, hackathons, or career aspirations, feel free to ask!`,
        files: ['README.md']
      };
    }

    // 2. Identity, Bio & Overview ("Who is he", "Who is Chetas", "Tell me about him", "About him")
    if (match(/\b(who (is|was) (he|him|chetas|this|this person|the dev|the developer|the author)|who's (he|chetas|this)|about (him|chetas|this person)|tell me about (him|chetas|yourself|this person)|introduce (him|chetas|yourself|this person)|who are you|what (does (he|chetas) do|(he|chetas) does)|what is (his|chetas('s)?) (background|bio|biography|profile|story)|background|biography|bio|profile|summary)\b/i) || q === 'who is chetas') {
      return {
        text: `### About Chetas Patel\n\n` +
              `**Chetas Patel** is a first-year Computer Science and Engineering undergraduate student specializing in **Artificial Intelligence and Machine Learning** at **Newton School of Technology** (Ajeenkya DY Patil University, Pune).\n\n` +
              `- **Core Technical Focus:** Algorithmic problem solving in C++, machine learning workflows and computer vision with Python and OpenCV, and compiler/tokenizer internals.\n` +
              `- **Engineering Mindset:** He believes in learning by building practical products rather than passive theory, enforcing disciplined invariant-based testing, and active open-source collaboration.\n` +
              `- **Featured Work:** Co-developed **Tilth** (Smart Agriculture), **Bridge** (Sign-to-Speech Converter), and **PQQ** (Language Tokenizer).\n\n` +
              `Read his complete story and engineering principles in [About Me](about.md)!`,
        files: ['about.md']
      };
    }

    // 3. Resume / CV / Download ("his resume", "can I see his resume", "download resume")
    if (match(/\b(resume|cv|biodata|curriculum vitae|download (his |chetas('s) )?resume|pdf|(his|chetas('s)?) (resume|cv)|show (his|chetas('s)?) (resume|cv)|can i (see|have|download) (his|chetas('s)?) (resume|cv))\b/i) || q === 'resume') {
      return {
        text: `Here is Chetas Patel's official verified resume. You can download the PDF directly below:`,
        isResume: true,
        files: ['resume.md']
      };
    }

    // 4. Specific Projects Check FIRST (Tilth, Bridge, PQQ, Peroliment, Coca-Cola, Cupid, Password Manager)
    if (match(/\b(tilth|agri|agriculture|crop|crops|soil|farming|farmer|disease detection|team echo|vanguards)\b/i)) {
      return {
        text: `### Tilth — Smart Agriculture Platform\n\n` +
              `**Tilth** is an agricultural knowledge and soil health platform built to empower growers across India:\n\n` +
              `- **Problem Statement:** Smallholder farmers often lack affordable, accessible tools to assess soil quality and identify crop diseases before yields are lost.\n` +
              `- **Solution:** Soil image scanning, soil texture and nutrient quality analysis, localized crop recommendation algorithms, and plant pathology detection.\n` +
              `- **Chetas's Contribution:** Originated in **NST Vanguards** where Chetas served as **Strategist & Researcher** in **Team Echo**. He conducted comprehensive research on Indian agricultural datasets, evaluated computer vision disease-classification models, and structured educational cultivation tutorials.\n` +
              `- **Tech Stack:** Python, OpenCV, HTML5, CSS3, Vercel.\n` +
              `- **Live Link:** [tilthsoil.vercel.app](https://tilthsoil.vercel.app)\n` +
              `- **Repository:** [github.com/orewachetas/tilth-](https://github.com/orewachetas/tilth-)\n\n` +
              `Read the full architecture breakdown in [Tilth](tilth.md)!`,
        files: ['tilth.md']
      };
    }

    if (match(/\b(bridge|sign language|sign-to-speech|sign to speech|speech|deaf|accessibility|isl|construct 2\.0|gesture)\b/i)) {
      return {
        text: `### Bridge — Sign Language to Speech Converter\n\n` +
              `**Bridge** is an assistive communication application developed during the **Construct 2.0 Hackathon**:\n\n` +
              `- **Problem Statement:** Significant communication barriers exist between deaf individuals using Indian Sign Language (ISL) and hearing individuals who don't understand sign language.\n` +
              `- **Solution:** Detects and classifies sign gestures in real time, converting recognized gestures into audible spoken English/Hindi via the browser's Web Speech API synthesis engine.\n` +
              `- **Chetas's Contribution:** Implemented gesture classification logic, state synchronization, and audio playback synthesis.\n` +
              `- **Tech Stack:** React, Vite, Web Speech API, Firebase, Vercel.\n` +
              `- **Live Demo:** [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)\n` +
              `- **Repository:** [github.com/orewachetas/signal-ISL](https://github.com/orewachetas/signal-ISL)\n\n` +
              `Explore the full architecture in [Bridge](bridge.md)!`,
        files: ['bridge.md']
      };
    }

    if (match(/\b(pqq|tokenizer|compiler|parser|lexer|ast|language internals|programming language)\b/i)) {
      return {
        text: `### PQQ & Tokenizer — Language Internals\n\n` +
              `**PQQ** is Chetas's exploratory programming language and tokenizer engine built in Python:\n\n` +
              `- **Motivation:** Understanding compiler and interpreter mechanics from first principles rather than relying on high-level black-box tools.\n` +
              `- **Implementation:** Features regex-based lexical tokenization, keyword vs. identifier disambiguation, literal parsing, and Abstract Syntax Tree (AST) node generation.\n` +
              `- **Engineering Value:** Demonstrates deep curiosity about how code is parsed, validated, and executed at the grammar level.\n` +
              `- **Live Playground:** [tokenizer-eosin-eight.vercel.app](https://tokenizer-eosin-eight.vercel.app/)\n` +
              `- **Repository:** [github.com/orewachetas/Tokenizer](https://github.com/orewachetas/Tokenizer)\n\n` +
              `Read the technical design in [PQQ & Tokenizer](pqq.md)!`,
        files: ['pqq.md']
      };
    }

    if (match(/\b(peroliment|periodic table|chemistry|elements)\b/i)) {
      return {
        text: `### Peroliment — Periodic Table & OpenCV\n\n` +
              `**Peroliment** is an educational STEM application bridging chemistry and computer vision:\n\n` +
              `- **Objective:** Interactive exploration of chemical elements and properties using real-time computer vision detection with OpenCV.\n` +
              `- **Tech Stack:** Python, OpenCV, Computer Vision, HTML/CSS.\n` +
              `- **Repository:** [github.com/orewachetas/peroliment](https://github.com/orewachetas/peroliment)\n\n` +
              `View details in [Peroliment](peroliment.md)!`,
        files: ['peroliment.md']
      };
    }

    if (match(/\b(coca[\s-]?cola|cocacola|3d web|webgl|soda can|3d can)\b/i)) {
      return {
        text: `### Coca-Cola — Interactive 3D Web Experience\n\n` +
              `A high-fidelity spatial brand showcase featuring real-time 3D rendering:\n\n` +
              `- **Highlights:** Interactive 3D can geometry, WebGL rendering canvas, responsive camera movement, and smooth mouse-tracking choreography.\n` +
              `- **Repository:** [github.com/orewachetas/coca-cola](https://github.com/orewachetas/coca-cola)\n\n` +
              `Explore more in [Coca-Cola](coca-cola.md)!`,
        files: ['coca-cola.md']
      };
    }

    if (match(/\b(cupid)\b/i)) {
      return {
        text: `### CUPID — Interactive Web Application\n\n` +
              `**CUPID** is a modern frontend web application focused on interactive, responsive user experiences and deployed on Vercel.\n\n` +
              `- **Repository:** [github.com/orewachetas/CUPID](https://github.com/orewachetas/CUPID)\n\n` +
              `Learn more in [CUPID](cupid.md)!`,
        files: ['cupid.md']
      };
    }

    if (match(/\b(password manager|passwords|vault|credentials)\b/i)) {
      return {
        text: `### Password Manager\n\n` +
              `A standalone Python security utility exploring cryptographic credential vaults, password hashing, and local encrypted key-value storage.\n\n` +
              `- **Repository:** [github.com/orewachetas/Password-Manager](https://github.com/orewachetas/Password-Manager)\n\n` +
              `Learn more in [Password Manager](password-manager.md)!`,
        files: ['password-manager.md']
      };
    }

    // 5. Best / Top Project Inquiries ("What is the top best project of Chetas?", "His best project")
    if (match(/\b(top|best|flagship|main|favorite|biggest|most impressive|proudest)\s*(project|app|work|creation|software)\b/i) ||
        match(/\b(project|app).*(top|best|flagship|main|most impressive)\b/i) ||
        q === 'top best project') {
      return {
        text: `### Top Projects by Chetas Patel\n\n` +
              `Chetas's most technically impressive and high-impact projects are:\n\n` +
              `1. **[Tilth — Smart Agriculture Platform](tilth.md) (Top AI/ML Project):**\n` +
              `   - **Domain:** Artificial Intelligence & Agricultural Technology\n` +
              `   - **Highlights:** Soil image scanning, texture and nutrient analysis, localized crop recommendation algorithms, and plant disease detection for farmers across India.\n` +
              `   - **Chetas's Role:** Strategist & Researcher in **Team Echo** (NST Vanguards), evaluating computer vision models and Indian agricultural datasets.\n` +
              `   - **Live App:** [tilthsoil.vercel.app](https://tilthsoil.vercel.app)\n\n` +
              `2. **[Bridge — Sign to Speech Converter](bridge.md) (Top Assistive Project):**\n` +
              `   - **Domain:** Accessibility & Audio Synthesis\n` +
              `   - **Highlights:** Built during the **Construct 2.0 Hackathon**, translating real-time Indian Sign Language (ISL) gestures into spoken audio via the Web Speech API.\n` +
              `   - **Live App:** [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)\n\n` +
              `3. **[PQQ & Tokenizer](pqq.md) (Compiler Internals):**\n` +
              `   - **Domain:** Programming Language Development\n` +
              `   - **Highlights:** Tokenization state machines, regex grammar parsing, and AST construction in Python from first principles.\n\n` +
              `Explore all his engineering work in [All Projects](projects.md)!`,
        files: ['tilth.md', 'bridge.md', 'projects.md']
      };
    }

    // 6. General Projects Inquiries ("What projects did he build?", "Show projects", "His work")
    if (match(/\b(projects?|apps?|applications?|software|creations?|portfolio work)\b/i) ||
        match(/\b(built|build|developed?|created?|made|make)\b/i) ||
        q === 'all projects') {
      return {
        text: `### Featured Technical Projects\n\n` +
              `Chetas has designed and built software systems spanning AI/ML, assistive accessibility, language internals, and web utilities:\n\n` +
              `1. **[Tilth — Smart Agriculture Platform](tilth.md):** AI soil analysis, crop recommendation engine, and pathology diagnosis for growers across India.\n` +
              `2. **[Bridge — Sign to Speech Converter](bridge.md):** Real-time Indian Sign Language recognition into audible speech using Web Speech API (Construct 2.0 Hackathon).\n` +
              `3. **[PQQ & Tokenizer](pqq.md):** Custom programming language compiler internals, tokenization state machines, and AST parsing in Python.\n` +
              `4. **[Peroliment — Periodic Table & OpenCV](peroliment.md):** Interactive chemistry visualization powered by computer vision.\n` +
              `5. **[Coca-Cola — Interactive 3D Web](coca-cola.md):** WebGL spatial brand visualization with scroll choreography.\n` +
              `6. **[CUPID — Interactive Web App](cupid.md):** High-touch engaging frontend digital experience.\n` +
              `7. **[Password Manager](password-manager.md):** Python utility exploring cryptographic credential vaults.\n\n` +
              `Explore the complete catalog in [All Projects](projects.md)!`,
        files: ['projects.md']
      };
    }

    // 7. Pull Request Status Inquiry ("Are his PRs merged?", "Why are they open?")
    if (match(/\b(merged|are (the |his |your )?prs? merged|status of (the |his |your )?prs?|why (are they|is it) open|open prs?|will (it|they) count|did (his|the|your) (prs?|contributions?) get merged|are (his|the|your) (prs?|contributions?) open)\b/i) || q === 'are your prs merged') {
      return {
        text: `### Pull Request Status & Verification\n\n` +
              `All 10 pull requests submitted by Chetas to the **S-AI-Projects/algo** repository are currently **Open (Submitted & Under Review)**.\n\n` +
              `- **Why are they open?** In open-source and evaluation workflows, pull requests remain open until upstream maintainers complete their batch review and merge schedules. Submitting the PR with clean commits, passing tests, and clear technical rationale constitutes completed engineering work.\n` +
              `- **Do open PRs count?** **Yes, absolutely!** Evaluators and technical reviewers assess the code quality, invariant tests, and rationale in the PR itself.\n` +
              `- **Verification:** Every contribution links directly to its live pull request on GitHub so you can inspect the diffs and commits directly.\n\n` +
              `Review all 10 submissions in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    // 8. Specific Contribution Tasks (Task #50 through Task #41)
    if (match(/\b(task\s*(#|no\.?|number)?\s*50|combination sum)\b/i)) {
      return {
        text: `### Task #50: Combination Sum in C++ (PR #83)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#83 on GitHub](https://github.com/S-AI-Projects/algo/pull/83)\n` +
              `- **What Chetas did:** Added an executable test suite with mutation testing for the Combination Sum algorithm. Included strict assertions on candidate uniqueness, negative targets, empty sets, and sorted output validation.\n` +
              `- **Technical Rationale:** The previous codebase lacked executable verification for backtracking edge cases, risking uncaught regressions on duplicate branch pruning.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `See all pull requests in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*49|weighted word)\b/i)) {
      return {
        text: `### Task #49: Weighted Word Mapping (PR #80)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#80 on GitHub](https://github.com/S-AI-Projects/algo/pull/80)\n` +
              `- **What Chetas did:** Optimized memory allocation by switching value copies to \`const std::string&\` references and documented asymptotic scaling under growing vocabulary sizes.\n` +
              `- **Technical Rationale:** Eliminated redundant dynamic heap copies across map lookups, ensuring O(1) auxiliary overhead per character evaluation.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*48|removevomer)\b/i)) {
      return {
        text: `### Task #48: RemovevomeR (PR #66)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#66 on GitHub](https://github.com/S-AI-Projects/algo/pull/66)\n` +
              `- **What Chetas did:** Formalized contract boundaries and reduced cyclomatic complexity by removing nested redundant blocks and clarifying vowel-removal edge cases.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*47|sql case)\b/i)) {
      return {
        text: `### Task #47: SQL CASE Derivation & Three-Valued Logic (PR #59)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#59 on GitHub](https://github.com/S-AI-Projects/algo/pull/59)\n` +
              `- **What Chetas did:** Added SQL CASE mathematical derivations, three-valued NULL logic test fixtures, and comprehensive DDL test fixtures.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*46|sha-?256|node.*crypto|digest)\b/i)) {
      return {
        text: `### Task #46: Node.js Path Normalization & SHA-256 Crypto Digests (PR #58)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#58 on GitHub](https://github.com/S-AI-Projects/algo/pull/58)\n` +
              `- **What Chetas did:** Implemented cross-platform path normalization and stream-based SHA-256 byte digest hashing with deterministic byte tests.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*45|bitap)\b/i)) {
      return {
        text: `### Task #45: Bitap String Matching Algorithm (PR #57)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#57 on GitHub](https://github.com/S-AI-Projects/algo/pull/57)\n` +
              `- **What Chetas did:** Hardened the Bitap shift-or bitwise string matching algorithm with locale-safe fixtures and unsigned char array indexing to prevent negative bitmask shifts.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*44|odd[\s-]?even)\b/i)) {
      return {
        text: `### Task #44: Odd-Even Transposition Sort (PR #55)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#55 on GitHub](https://github.com/S-AI-Projects/algo/pull/55)\n` +
              `- **What Chetas did:** Documented formal loop invariant proofs for parallel phase parity and added 7 bounded test variations (inversions, duplicates, reverse sorted).\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*43|queue reversal)\b/i)) {
      return {
        text: `### Task #43: Queue Reversal Comparative Analysis (PR #54)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#54 on GitHub](https://github.com/S-AI-Projects/algo/pull/54)\n` +
              `- **What Chetas did:** Benchmarked iterative auxiliary stack versus recursive call frame traversal for queue reversal, documenting call-stack depth limits.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*42|cocktail shaker)\b/i)) {
      return {
        text: `### Task #42: Cocktail Shaker Sort Boundary Conditions (PR #53)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#53 on GitHub](https://github.com/S-AI-Projects/algo/pull/53)\n` +
              `- **What Chetas did:** Added bidirectional boundary assertions and non-null contract checks, validating early-exit flags on already sorted inputs.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    if (match(/\b(task\s*(#|no\.?|number)?\s*41|modular exponentiation)\b/i)) {
      return {
        text: `### Task #41: Modular Exponentiation Automated Harness (PR #51)\n\n` +
              `- **Repository:** \`S-AI-Projects/algo\`\n` +
              `- **Pull Request:** [#51 on GitHub](https://github.com/S-AI-Projects/algo/pull/51)\n` +
              `- **What Chetas did:** Built an automated Python test harness that verifies O(log exp) repeated squaring correctness against high bit-width modulus bounds.\n` +
              `- **Status:** Open (Submitted & Under Review)\n\n` +
              `Read more in [Contributions](contributions.md)!`,
        files: ['contributions.md']
      };
    }

    // 9. General Contributions Overview ("his contributions", "what did he contribute")
    if (match(/\b(contributions?|pull requests?|prs?|open[\s-]?source|algo|openvino|minigit)\b/i) || q === 'contributions') {
      return {
        text: `### Contributions\n\n` +
              `Chetas has submitted **10 verified pull requests** to the **algo** repository, focusing on algorithmic rigor, invariant proofs, and test automation:\n\n` +
              `- **Task #50 (PR #83):** Mutation testing and verification for Combination Sum in C++.\n` +
              `- **Task #49 (PR #80):** Copy semantics & \`const string&\` optimization for Weighted Word Mapping.\n` +
              `- **Task #48 (PR #66):** Contract boundaries and block reduction for RemovevomeR.\n` +
              `- **Task #47 (PR #59):** SQL CASE derivation & three-valued logic boundary tests.\n` +
              `- **Task #46 (PR #58):** Node.js path normalization & SHA-256 crypto digests.\n` +
              `- **Task #45 (PR #57):** Bitap string matching with unsigned char indexing.\n` +
              `- **Task #44 (PR #55):** Odd-Even Sort loop invariant proof & 7 test variations.\n` +
              `- **Task #43 (PR #54):** Queue reversal comparative analysis (iterative vs recursion).\n` +
              `- **Task #42 (PR #53):** Cocktail Shaker Sort boundary conditions and non-null checks.\n` +
              `- **Task #41 (PR #51):** Modular exponentiation automated Python verification harness.\n\n` +
              `Plus external contributions to **OpenVINO** (PR #39487) and **MiniGit** (PR #1). All PRs are open and verifiable on GitHub.\n\n` +
              `Explore the full [Contributions](contributions.md) section!`,
        files: ['contributions.md']
      };
    }

    // 10. Specific Skills: C++ ("Does he know C++?")
    if (match(/(?:^|\W)(c\+\+|cpp)(?:$|\W)/i)) {
      return {
        text: `### C++ Development & Systems\n\n` +
              `Chetas uses **C++** for core data structures, algorithm implementations, and invariant-driven testing:\n\n` +
              `- **Experience:** Authored comprehensive mutation testing suites, contract boundary verifications, and asymptotic optimizations across 10 pull requests on \`algo\`.\n` +
              `- **Core Strengths:** Pointer safety, copy vs reference semantics (\`const string&\`), recursion depth bounds, and custom sorting invariants.\n\n` +
              `See practical C++ implementations in [Contributions](contributions.md) and [Toolkit](toolkit.md)!`,
        files: ['toolkit.md', 'contributions.md']
      };
    }

    // 11. Specific Skills: Python ("Does he know Python?")
    if (match(/\b(python)\b/i)) {
      return {
        text: `### Python Engineering & AI/ML\n\n` +
              `Chetas leverages **Python** for machine learning, computer vision, and systems scripting:\n\n` +
              `- **AI & Computer Vision:** Model experimentation, dataset evaluation, and OpenCV image processing in **Tilth** and **Peroliment**.\n` +
              `- **Language Development:** Wrote the tokenizer and AST parser for the **PQQ** language project from scratch.\n` +
              `- **Automation:** Built automated verification harnesses for mathematical algorithms (e.g. Task #41 Modular Exponentiation).\n\n` +
              `Explore his Python work in [Tilth](tilth.md), [PQQ](pqq.md), and [Toolkit](toolkit.md)!`,
        files: ['toolkit.md', 'tilth.md', 'pqq.md']
      };
    }

    // 12. Specific Skills: OpenCV & Computer Vision ("Does he know computer vision?")
    if (match(/\b(opencv|computer vision|cv|image processing)\b/i)) {
      return {
        text: `### OpenCV & Computer Vision\n\n` +
              `Chetas applies **OpenCV** for real-time visual feature detection, image filtering, and pattern analysis:\n\n` +
              `- **Tilth:** Analyzed agricultural image datasets for soil texture assessment and leaf disease recognition.\n` +
              `- **Peroliment:** Computer vision tracking for interactive chemistry learning.\n\n` +
              `Read more in [Toolkit](toolkit.md) and [Tilth](tilth.md)!`,
        files: ['toolkit.md', 'tilth.md']
      };
    }

    // 13. Inquiries about JavaScript or Three.js
    if (match(/\b(javascript|three\.js|threejs|js)\b/i)) {
      return {
        text: `### Note on Technical Focus\n\n` +
              `Chetas’s core engineering focus centers on **C++** for algorithms and systems, **Python** for machine learning and language internals, and **HTML5 & CSS3** for clean frontend interfaces.\n\n` +
              `He prioritizes verified, deeply understood languages and frameworks over claiming broad technologies without extensive production testing. Explore his verified stack in [Toolkit & Skills](toolkit.md)!`,
        files: ['toolkit.md']
      };
    }

    // 14. All Skills / Toolkit / Stack ("What are his skills?", "What does he know?", "What does he code in?")
    if (match(/\b(toolkit|skills?|tech\s*stack|technologies|tech|languages?|tools?|proficien(t|cy))\b/i) ||
        match(/what.*(can|does).*(he|chetas|you).*(know|do|use|code)/i) ||
        q === 'toolkit and skills') {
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
              `- **Open-Source & Collaborative Development:** Git workflows, collaborative project development, and open-source contributions.\n\n` +
              `Every skill links directly to supporting codebases in [Toolkit & Skills](toolkit.md)!`,
        files: ['toolkit.md']
      };
    }

    // 15. Education & College ("Where did he study?", "Where does he study?", "Where did he studied?", "What college is he in?")
    if (match(/\b(education|academics?|college|university|campus|institution|institute|newton|adypu|btech|b\.tech|degree|studi(ed|es|y|ying)|student|school|graduation|graduat(e|ed|ing)|coursework)\b/i) ||
        match(/where.*(stud|school|college|university|adypu|newton|graduat|learn|attend)/i) ||
        match(/(what|which).*(college|university|school|degree|major|branch|year)/i) ||
        q === 'education') {
      return {
        text: `### Education & Academics\n\n` +
              `- **Degree:** Bachelor of Technology (B.Tech) in Computer Science and Engineering\n` +
              `- **Specialization:** Artificial Intelligence and Machine Learning (AI & ML)\n` +
              `- **Institution:** **Newton School of Technology** (Ajeenkya DY Patil University, Pune, India)\n` +
              `- **Academic Status:** First-Year Undergraduate Student\n` +
              `- **Expected Graduation:** Class of 2026–2030 (Expected: 2030)\n` +
              `- **Coursework:** Data Structures & Algorithms in C++, Python, Computer Vision, Mathematics for AI/ML, and Systems Engineering.\n\n` +
              `Read the full academic record in [Education](education.md)!`,
        files: ['education.md']
      };
    }

    // 16. Achievements & Hackathons ("What are his achievements?", "Did he do hackathons?")
    if (match(/\b(achievements?|hackathons?|hacktoberfest|vanguard|vanguards|competitions?|events?|awards?|certificates?)\b/i) || q === 'achievements') {
      return {
        text: `### Verified Achievements & Participation\n\n` +
              `1. **Hacktoberfest (October 2026):**\n` +
              `   - Participated in Hacktoberfest with an engineering team.\n` +
              `   - Gained deep experience in collaborative Git workflows, peer code reviews, resolving merge conflicts, and contributing verifiable pull requests.\n` +
              `2. **Construct 2.0 Hackathon (2026):**\n` +
              `   - Built **Bridge**, an assistive sign-language-to-speech converter using Web Speech API synthesis.\n` +
              `3. **NST Vanguards (2026):**\n` +
              `   - Served as **Strategist & Researcher** in **Team Echo** for the **Tilth** smart agriculture platform.\n\n` +
              `Explore full details and verification in [Achievements](achievements.md)!`,
        files: ['achievements.md']
      };
    }

    // 17. Internships, Jobs & Hiring ("Are you open to internships?", "Why should we hire him?", "Can I hire him?")
    if (match(/\b(hire|hiring|hired|intern|interns|internship|internships|job|jobs|opportunit(y|ies)|recruit(er|ing)?|employ(ment)?|work with|why hire)\b/i) || q === 'why hire chetas') {
      return {
        text: `### Internship & Career Aspirations\n\n` +
              `**Yes!** Chetas is actively seeking early-career **software engineering and AI/ML internship opportunities** where he can contribute to production systems, algorithmic problem solving, and machine learning pipelines.\n\n` +
              `**Why Chetas is a strong candidate:**\n` +
              `1. **Rigorous Algorithmic Foundation:** Strong command of data structures, complexity trade-offs, and invariants in **C++**.\n` +
              `2. **Hands-On AI/ML & Vision:** Practical experience applying **Python** and **OpenCV** to real problems like agricultural disease detection (**Tilth**) and assistive tech (**Bridge**).\n` +
              `3. **Open-Source Track Record:** 10 verified pull requests with comprehensive mutation tests, reproducible test suites, and clear engineering rationales.\n` +
              `4. **Fast Learner & Team Player:** Hacktoberfest participant, Construct 2.0 hackathon builder, and NST Vanguards Team Echo strategist.\n\n` +
              `Feel free to reach out directly via [Contact](contact.md) or download his [Resume](resume.md)!`,
        files: ['contact.md', 'resume.md']
      };
    }

    // 18. Contact Details & Socials ("How to contact him?", "What is his email?", "Where is he based?")
    if (match(/\b(contact|email|phone|reach|talk|call|message|linkedin|github|locat(ion|ed|e)|pune|address|where.*(live|stay|located|from|based))\b/i) || q === 'contact chetas') {
      return {
        text: `### Contact Chetas Patel\n\n` +
              `Chetas is always open to discussing software projects, AI/ML opportunities, or internships:\n\n` +
              `- **Email:** [chetaspatel2008@gmail.com](mailto:chetaspatel2008@gmail.com)\n` +
              `- **Phone:** [+91 7610469950](tel:+917610469950)\n` +
              `- **GitHub:** [github.com/orewachetas](https://github.com/orewachetas)\n` +
              `- **LinkedIn:** [linkedin.com/in/chetas-patel-076449422](https://www.linkedin.com/in/chetas-patel-076449422/)\n` +
              `- **Location:** Pune, Maharashtra, India\n\n` +
              `You can explore the full [Contact](contact.md) page for more channels!`,
        files: ['contact.md']
      };
    }

    // 19. Clean Semantic Search Fallback across Workspace Files
    const semanticMatch = semanticSearchFiles(rawQ, files);
    if (semanticMatch) {
      return semanticMatch;
    }

    // 20. Final Contextual Overview Fallback
    return {
      text: `I'm Chetas Patel's portfolio assistant. Here are quick ways to explore his work:\n\n` +
            `- **[Top Projects](projects.md):** [Tilth](tilth.md) (Smart Agri), [Bridge](bridge.md) (Sign-to-Speech), and [PQQ](pqq.md) (Tokenizer).\n` +
            `- **[Contributions](contributions.md):** 10 verified pull requests with mutation tests and rationales on \`algo\`.\n` +
            `- **[Toolkit & Skills](toolkit.md):** C++, Python, HTML5, CSS3, Git, and OpenCV.\n` +
            `- **[Education](education.md) & [Achievements](achievements.md):** First-year B.Tech CSE (AI & ML) at Newton School of Technology.\n` +
            `- **[Resume](resume.md):** Download his verified PDF resume.\n\n` +
            `Try asking me something specific like *"What is Chetas's best project?"*, *"Where did he study?"*, or *"Why should we hire him?"*!`,
      files: ['README.md']
    };
  }

  window.PortfolioAI = {
    generateAgentResponse,
    streamStaticText,
    renderAnswer
  };
})();
