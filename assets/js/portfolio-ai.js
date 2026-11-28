/**
 * Chetas Patel — Portfolio AI Engine
 * Semantic query understanding, contextual responses, and dynamic markdown synthesis.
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

    return html;
  }

  /**
   * Helper to search through files semantically if exact intent pattern doesn't fire
   */
  function semanticSearchFiles(q, files) {
    if (!files) return null;
    const searchTerms = q.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    if (!searchTerms.length) return null;

    let bestScore = 0;
    let bestSection = null;
    let bestFile = null;

    for (const [fileName, rawContent] of Object.entries(files)) {
      if (fileName === 'resume.md') continue;
      const text = plainText(rawContent);
      const sections = text.split(/(?=\n#{1,3}\s)/);

      for (const section of sections) {
        const lowerSection = section.toLowerCase();
        let score = 0;

        for (const term of searchTerms) {
          if (lowerSection.includes(term)) {
            score += 2;
            const headingMatch = section.match(/^#+\s*(.*)/);
            if (headingMatch && headingMatch[1].toLowerCase().includes(term)) {
              score += 4;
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

    if (bestScore >= 3 && bestSection) {
      const cleanSnippet = bestSection
        .split('\n')
        .slice(0, 6)
        .join('\n')
        .replace(/^[#-]+\s*/, '');

      return {
        text: `Here is the most relevant information from Chetas's workspace:\n\n` +
              `> ${cleanSnippet.replace(/\n/g, '\n> ')}\n\n` +
              `For full details, explore [${bestFile.replace('.md', '')}](${bestFile})!`,
        files: [bestFile]
      };
    }

    return null;
  }

  /**
   * Comprehensive intelligent agent logic that accurately answers questions about Chetas
   */
  function generateAgentResponse(query, files) {
    const q = query.trim().toLowerCase();

    // 1. Greetings & Small Talk
    if (/^(hi|hello|hey|greetings|good (morning|afternoon|evening)|howdy|sup)\b/i.test(q)) {
      return {
        text: `Hello! I am Chetas Patel's portfolio assistant.\n\n` +
              `I can answer questions about his **engineering projects**, **open-source contributions**, **technical stack (C++, Python)**, **education at Newton School of Technology**, or provide his **verified resume**.\n\n` +
              `What would you like to know about Chetas?`,
        files: ['README.md']
      };
    }

    if (/\b(how are you|how do you do|what('s| is) up)\b/i.test(q)) {
      return {
        text: `I'm doing great, thank you! I'm ready to walk you through Chetas Patel's projects, technical skills, open-source work, and achievements. How can I help you today?`,
        files: ['README.md']
      };
    }

    if (/\b(thank you|thanks|appreciate it|awesome|great|cool|good job)\b/i.test(q)) {
      return {
        text: `You're very welcome! If you have any more questions about Chetas's codebases, hackathons, or career aspirations, feel free to ask!`,
        files: ['README.md']
      };
    }

    // 2. Identity, Bio & Overview ("Who is Chetas", "Tell me about yourself", "Introduce Chetas")
    if (/\b(who is chetas|about chetas|introduce|who are you|tell me about yourself|tell me about chetas|background|biography|bio|profile|summary)\b/i.test(q)) {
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

    // 3. Resume / CV / Download
    if (/\b(resume|cv|biodata|curriculum vitae|download resume|pdf)\b/i.test(q)) {
      return {
        text: `Here is Chetas Patel's official verified resume. You can download the PDF directly below:`,
        isResume: true,
        files: ['resume.md']
      };
    }

    // 4. Internships, Jobs & Hiring ("Are you open to internships?", "Why should we hire Chetas?")
    if (/\b(hire|interns?|internships?|jobs?|opportunit(y|ies)|work with|employment|why hire|hire him|looking for)\b/i.test(q)) {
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

    // 5. Specific PR Status Inquiry ("Are your PRs merged?", "Why are they open?", "Status of contributions")
    if (/\b(merged|are (the |your )?prs merged|status of (the )?prs|why (are they|is it) open|open prs|will (it|they) count)\b/i.test(q)) {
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

    // 6. Specific Contribution Tasks (Task #50 through Task #41)
    if (/\b(task\s*(#|no\.?|number)?\s*50|combination sum)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*49|weighted word)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*48|removevomer)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*47|sql case)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*46|sha-?256|node.*crypto|digest)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*45|bitap)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*44|odd[\s-]?even)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*43|queue reversal)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*42|cocktail shaker)\b/i.test(q)) {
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

    if (/\b(task\s*(#|no\.?|number)?\s*41|modular exponentiation)\b/i.test(q)) {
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

    // 7. General Contributions Overview
    if (/\b(contributions|contribution|pr|prs|pull request|pull requests|open-?source|open source|algo|openvino|minigit)\b/i.test(q)) {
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

    // 8. Projects Overview ("What projects did you build?", "Show me projects")
    if (/\b(all projects|show (me )?projects?|what (projects?|work)|portfolio projects?|creations?|applications?|what did (he|chetas|you) (build|make))\b/i.test(q) || q === 'projects') {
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

    // 9. Specific Project: Tilth
    if (/\b(tilth|agri|agriculture|crop|crops|soil|farming|farmer|disease detection|team echo|vanguards)\b/i.test(q)) {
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

    // 10. Specific Project: Bridge
    if (/\b(bridge|sign language|sign-to-speech|sign to speech|speech|deaf|accessibility|isl|construct 2\.0|gesture)\b/i.test(q)) {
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

    // 11. Specific Project: PQQ & Tokenizer
    if (/\b(pqq|tokenizer|compiler|parser|lexer|ast|language internals|programming language)\b/i.test(q)) {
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

    // 12. Specific Project: Peroliment
    if (/\b(peroliment|periodic table|chemistry|elements)\b/i.test(q)) {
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

    // 13. Specific Project: Coca-Cola 3D Web
    if (/\b(coca[\s-]?cola|cocacola|3d web|webgl|soda can|3d can)\b/i.test(q)) {
      return {
        text: `### Coca-Cola — Interactive 3D Web Experience\n\n` +
              `A high-fidelity spatial brand showcase featuring real-time 3D rendering:\n\n` +
              `- **Highlights:** Interactive 3D can geometry, WebGL rendering canvas, responsive camera movement, and smooth mouse-tracking choreography.\n` +
              `- **Repository:** [github.com/orewachetas/coca-cola](https://github.com/orewachetas/coca-cola)\n\n` +
              `Explore more in [Coca-Cola](coca-cola.md)!`,
        files: ['coca-cola.md']
      };
    }

    // 14. Specific Project: Cupid & Password Manager
    if (/\b(cupid)\b/i.test(q)) {
      return {
        text: `### CUPID — Interactive Web Application\n\n` +
              `**CUPID** is a modern frontend web application focused on interactive, responsive user experiences and deployed on Vercel.\n\n` +
              `- **Repository:** [github.com/orewachetas/CUPID](https://github.com/orewachetas/CUPID)\n\n` +
              `Learn more in [CUPID](cupid.md)!`,
        files: ['cupid.md']
      };
    }

    if (/\b(password manager|passwords|vault|credentials)\b/i.test(q)) {
      return {
        text: `### Password Manager\n\n` +
              `A standalone Python security utility exploring cryptographic credential vaults, password hashing, and local encrypted key-value storage.\n\n` +
              `- **Repository:** [github.com/orewachetas/Password-Manager](https://github.com/orewachetas/Password-Manager)\n\n` +
              `Learn more in [Password Manager](password-manager.md)!`,
        files: ['password-manager.md']
      };
    }

    // 15. Inquiries about JavaScript or Three.js
    if (/\b(javascript|three\.js|threejs|js)\b/i.test(q)) {
      return {
        text: `### Note on Technical Focus\n\n` +
              `Chetas’s core engineering focus centers on **C++** for algorithms and systems, **Python** for machine learning and language internals, and **HTML5 & CSS3** for clean frontend interfaces.\n\n` +
              `He prioritizes verified, deeply understood languages and frameworks over claiming broad technologies without extensive production testing. Explore his verified stack in [Toolkit & Skills](toolkit.md)!`,
        files: ['toolkit.md']
      };
    }

    // 16. Specific Skills: C++
    if (/(?:^|\W)(c\+\+|cpp)(?:$|\W)/i.test(q)) {
      return {
        text: `### C++ Development & Systems\n\n` +
              `Chetas uses **C++** for core data structures, algorithm implementations, and invariant-driven testing:\n\n` +
              `- **Experience:** Authored comprehensive mutation testing suites, contract boundary verifications, and asymptotic optimizations across 10 pull requests on \`algo\`.\n` +
              `- **Core Strengths:** Pointer safety, copy vs reference semantics (\`const string&\`), recursion depth bounds, and custom sorting invariants.\n\n` +
              `See practical C++ implementations in [Contributions](contributions.md) and [Toolkit](toolkit.md)!`,
        files: ['toolkit.md', 'contributions.md']
      };
    }

    // 17. Specific Skills: Python
    if (/\b(python)\b/i.test(q)) {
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

    // 18. Specific Skills: OpenCV & Computer Vision
    if (/\b(opencv|computer vision|cv|image processing)\b/i.test(q)) {
      return {
        text: `### OpenCV & Computer Vision\n\n` +
              `Chetas applies **OpenCV** for real-time visual feature detection, image filtering, and pattern analysis:\n\n` +
              `- **Tilth:** Analyzed agricultural image datasets for soil texture assessment and leaf disease recognition.\n` +
              `- **Peroliment:** Computer vision tracking for interactive chemistry learning.\n\n` +
              `Read more in [Toolkit](toolkit.md) and [Tilth](tilth.md)!`,
        files: ['toolkit.md', 'tilth.md']
      };
    }

    // 19. All Skills / Toolkit / Stack
    if (/\b(toolkit|skills?|tech\s*stack|technologies|tech|languages?|tools?|what (can|does) (he|chetas|you) (know|do|use))\b/i.test(q)) {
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

    // 20. Education & College ("Where do you study?", "Newton School of Technology", "ADYPU")
    if (/\b(education|college|university|newton|adypu|btech|b\.tech|degree|study|studying|student|school|year|graduation)\b/i.test(q)) {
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

    // 21. Achievements & Hackathons ("Hacktoberfest", "Construct 2.0", "Awards")
    if (/\b(achievements|achievement|hackathon|hackathons|hacktoberfest|vanguard|vanguards|competitions|events)\b/i.test(q)) {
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

    // 22. Contact Details & Socials ("How to reach Chetas?", "Email", "LinkedIn", "GitHub", "Where is he located?")
    if (/\b(contact|email|phone|reach|talk|call|message|linkedin|github|locat(ion|ed|e)|pune|address|where.*(live|stay|located|from))\b/i.test(q)) {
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

    // 23. Fallback: Semantic Search Across Workspace Files
    const semanticMatch = semanticSearchFiles(q, files);
    if (semanticMatch) {
      return semanticMatch;
    }

    // 24. Final Contextual Overview Fallback
    return {
      text: `I'm Chetas Patel's portfolio assistant. Here are quick ways to explore his work:\n\n` +
            `- **[Contributions](contributions.md):** 10 verified pull requests with mutation tests and rationales.\n` +
            `- **[Featured Projects](projects.md):** [Tilth](tilth.md) (AgriTech), [Bridge](bridge.md) (Sign-to-Speech), and [PQQ](pqq.md) (Tokenizer).\n` +
            `- **[Toolkit & Skills](toolkit.md):** C++, Python, HTML5, CSS3, Git, and OpenCV.\n` +
            `- **[Education](education.md) & [Achievements](achievements.md):** First-year B.Tech CSE (AI & ML) at Newton School of Technology.\n` +
            `- **[Resume](resume.md):** Download his verified PDF resume.\n\n` +
            `Try asking me something specific like *"What did Chetas build in Tilth?"*, *"Are your PRs merged?"*, or *"Why should we hire Chetas?"*!`,
      files: ['README.md']
    };
  }

  window.PortfolioAI = {
    generateAgentResponse,
    streamStaticText,
    renderAnswer
  };
})();
