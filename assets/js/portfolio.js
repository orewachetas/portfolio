(() => {
  const files = {
    'README.md': `# Chetas Patel

<div class="meta">CSE AI/ML STUDENT · NEWTON SCHOOL OF TECHNOLOGY · PUNE, INDIA</div>

I build **practical software, intelligent AI systems, and robust algorithmic solutions.**

First-year Computer Science and Engineering undergraduate student specializing in Artificial Intelligence and Machine Learning at **Newton School of Technology** (ADYPU, Pune). I develop practical software products, implement algorithmic test suites, and build computer vision and machine learning applications.

<div class="callout"><span class="metric">B.Tech CSE (AI & ML)</span> · Class of 2026–2030 (Expected) · Newton School of Technology</div>

## Quick Access

- [Contributions](contributions.md) — 10 verified open-source pull requests on \`algo\` with Task IDs, tests & rationales.
- [Featured Technical Projects](projects.md) — Architectural deep-dives into Tilth, Bridge, and PQQ & Tokenizer.
- [Toolkit & Skills](toolkit.md) — Categorized skills in Python, C++, HTML5, CSS3, Git & GitHub.
- [Education & Academics](education.md) — Formal B.Tech curriculum and foundational coursework.
- [Achievements](achievements.md) — Hacktoberfest, Construct 2.0 Hackathon, and NST Vanguards.
- [About Me](about.md) — Academic background, technical focus, and career objectives.
- [Contact Details](contact.md) — Functional email, GitHub, and LinkedIn channels.

## Explore Projects Directly

- [Tilth — Smart Agriculture Platform](tilth.md) — Soil analytics, crop recommendation engine, and pathology advisory.
- [Bridge — Sign Language to Speech](bridge.md) — Assistive communication tool converting sign language gestures to speech via Web Speech API.
- [PQQ & Tokenizer](pqq.md) — Custom programming language compiler internals, tokenization state machines, and AST parsing.
- [Peroliment — Periodic Table & OpenCV](peroliment.md) — Interactive chemistry visualization powered by computer vision concepts.
- [Coca-Cola — Interactive 3D Web](coca-cola.md) — WebGL spatial brand visualization with scroll-synchronized choreographies.
- [CUPID — Interactive Web App](cupid.md) — High-touch frontend application focused on engaging digital experiences.
- [Password Manager](password-manager.md) — Software utility exploring cryptographic credential storage.`,

    'about.md': `# About Me

<div class="meta">CSE (AI & ML) · NEWTON SCHOOL OF TECHNOLOGY ADYPU · PUNE, INDIA</div>

<div class="profile-intro-card">
  <button type="button" class="profile-photo-button" id="aboutProfileTrigger" aria-label="Open full photo">
    <img src="assets/images/chetas-patel.jpg" alt="Chetas Patel" class="profile-thumbnail">
    <span class="photo-expand-badge">⤢ View Photo</span>
  </button>
  <div class="profile-intro-text">
    <strong>Chetas Patel</strong>
    <span>First-year B.Tech in CSE (Artificial Intelligence & Machine Learning)</span>
    <small>Newton School of Technology (ADYPU, Pune) · Class of 2026–2030</small>
    <div class="profile-links">
      <a href="https://www.linkedin.com/in/chetas-patel-076449422/" target="_blank" rel="noopener noreferrer" class="profile-link-btn">LinkedIn ↗</a>
      <a href="https://github.com/orewachetas" target="_blank" rel="noopener noreferrer" class="profile-link-btn">GitHub ↗</a>
      <a href="assets/files/Chetas_Patel_Resume.pdf" download="Chetas_Patel_Resume.pdf" class="profile-link-btn">Resume (PDF) ⤓</a>
    </div>
  </div>
</div>

I am a first-year Computer Science and Engineering undergraduate student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology (Ajeenkya DY Patil University, Pune). My technical foundation centers on C++, Python, data structures, and web technologies, with a strong practical focus on machine learning workflows and computer vision systems. Through collaborative hackathons and open-source contributions, I develop production-grade code modifications, invariant-driven testing harnesses, and software applications designed for accessibility and agriculture. My primary career objective is to secure technical software engineering and AI/ML internship opportunities where I can apply rigorous algorithmic problem-solving to real-world production systems.

## Core Technical Focus

- **Artificial Intelligence & Machine Learning:** Neural network architectures, computer vision with OpenCV, pattern recognition, and predictive data modeling.
- **Algorithms & Systems in C++:** Memory-conscious data structures, algorithmic complexity optimization, mutation testing harnesses, and contract assertions.
- **Language Internals & Interpreters:** Tokenization state machines, lexical grammar analysis, abstract syntax trees, and language runtime evaluation.
- **Open-Source Collaboration:** Writing disciplined Git commits, structuring peer code reviews, and contributing verified bug fixes and feature enhancements.

## Personal Engineering Principles

- **Learning by Building:** Prototyping practical systems rather than relying purely on abstract theory.
- **Rigorous Verification:** Designing reproducible test suites, invariant checks, and edge-case contracts.
- **Clear Documentation:** Writing unambiguous technical rationales and clean architectural specifications.`,

    'contributions.md': `# Contributions

<div class="meta">OPEN-SOURCE CODEBASES · ALGORITHMS · PULL REQUESTS</div>

All 10 submitted pull requests on **[S-AI-Projects/algo](https://github.com/S-AI-Projects/algo)** are documented below with verified Task IDs, direct clickable GitHub PR hyperlinks, code modification details, technical rationales, and live PR statuses.

---

### 1. Fix #50: Add mutation testing and executable verification for Combination Sum
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #50 (Task R61-T050)
- **Pull Request:** [GitHub PR #83](https://github.com/S-AI-Projects/algo/pull/83)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/dsa-problems/medium/combination-sum.md\`
- **Description:** Formalized the candidate reuse invariant in backtracking Choice 1, analyzed off-by-one parameter mutations (\`index + 1\` vs \`index\`), and constructed an executable C++ test harness with assertions verifying worked examples and boundary conditions.
- **Technical Rationale:** In backtracking problems permitting element reuse, subtle one-character index mutations prematurely disable repeated candidate selection, collapsing combinations into single-use subsets and dropping valid solutions. Automated mutation verification mathematically proves candidate reuse semantics.

---

### 2. Fix #49: Document resource scaling and copy semantics for Weighted Word Mapping
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #49 (Task R61-T049)
- **Pull Request:** [GitHub PR #80](https://github.com/S-AI-Projects/algo/pull/80)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/dsa-problems/easy/weighted-word-mapping.md\`
- **Description:** Refactored solution to pass string elements by \`const std::string&\` view to eliminate unnecessary $O(L)$ heap copying, incorporated \`result.reserve(words.size())\` to avoid geometric reallocations, and added an empirical capacity test proving zero intermediate reallocations.
- **Technical Rationale:** Passing strings by value in high-throughput collection loops causes heap allocation overhead. Explicit pre-allocation and const-reference semantics demonstrate systems-level memory efficiency.

---

### 3. Fix #48: Document contract boundaries and misconceptions for RemovevomeR
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #48 (Task R61-T048)
- **Pull Request:** [GitHub PR #66](https://github.com/S-AI-Projects/algo/pull/66)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/dsa-problems/medium/removevomer.md\`
- **Description:** Addressed block boundary misconceptions (explaining why alternating $\ge 3$ block strings collapse via enclosing palindromes to length 1 while 2-block strings cannot), formalized precondition ($1 \le n \le 100$), documented out-of-contract empty strings, and added self-test assertions.
- **Technical Rationale:** String reduction algorithms with recursive palindromic collapses require formal structural preconditions to prevent runtime undefined behavior on pathological string lengths.

---

### 4. Fix #47: Add derivation and boundary tests for SQL CASE expression
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #47 (Task R61-T047)
- **Pull Request:** [GitHub PR #59](https://github.com/S-AI-Projects/algo/pull/59)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/languages/SQL/sql-26.md\`
- **Description:** Provided step-by-step derivation of SQL \`CASE\` evaluation over candidate record streams, created runnable DDL table schemas and fixture data, and validated boundary contracts for ANSI three-valued logic with \`NULL\` inputs and omitted \`ELSE\` clauses.
- **Technical Rationale:** SQL branching differs from procedural logic due to three-valued boolean truth tables. Explicit DDL test fixtures ensure developers avoid silent null propagation errors in database queries.

---

### 5. Fix #46: Annotate Node.js core modules with path normalization and crypto digest
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #46 (Task R61-T046)
- **Pull Request:** [GitHub PR #58](https://github.com/S-AI-Projects/algo/pull/58)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/cheatsheets/nodejs-cheatsheet.md\`
- **Description:** Illustrated path resolution traversal and SHA-256 byte stream hashing in ESM syntax. Showed exact intermediate representations, asserted output strings, and validated boundary contracts for root and relative paths.
- **Technical Rationale:** Path traversal resolution must be tested with exact boundary assertions to prevent directory traversal vulnerabilities in backend web services.

---

### 6. Fix #45: Make Bitap algorithm reproducible with locale fixture and boundary tests
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #45 (Task R61-T045)
- **Pull Request:** [GitHub PR #57](https://github.com/S-AI-Projects/algo/pull/57)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/extra/algorithms/string-algorithms/bitap-algorithm.md\`
- **Description:** Pinned global locale to \`"C"\` for deterministic ASCII bitmask generation, guarded against signed char array indexing using \`static_cast<unsigned char>\`, reproduced the published output, and added boundary assertions.
- **Technical Rationale:** Indexing bitmask arrays with signed \`char\` types in C++ leads to negative subscripting and memory corruption when handling extended characters (> 127).

---

### 7. Fix #44: State loop invariant and test bounded variations for Odd-Even Sort
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #44 (Task R61-T044)
- **Pull Request:** [GitHub PR #55](https://github.com/S-AI-Projects/algo/pull/55)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/extra/algorithms/sorting-algorithms/Odd-Even-Sort.md\`
- **Description:** Formulated the mathematical loop invariant for Odd-Even Transposition Sort (phase invariants, monotonic inversion reduction, and finite termination), and added test harnesses covering 7 bounded variations including empty and single-element collections.
- **Technical Rationale:** Parallel sorting algorithms require formal invariants to prove that alternating parity swap passes terminate without infinite loops.

---

### 8. Fix #43: Compare Queue Reversal methods with assertions in Problem-Practice.md
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #43 (Task R61-T043)
- **Pull Request:** [GitHub PR #54](https://github.com/S-AI-Projects/algo/pull/54)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/extra/Queue/Problem-Practice.md\`
- **Description:** Evaluated Method 1 (Iterative Queue Reversal using an explicit auxiliary stack) against Method 2 (Recursive Reversal utilizing runtime call frames) on identical fixtures, documenting frame overhead and call stack limits.
- **Technical Rationale:** While both approaches share $O(N)$ algorithmic complexity, recursive reversal consumes thread stack memory. Documenting this trade-off equips developers to prevent stack overflow errors.

---

### 9. feat(algorithms): explain boundary and add assertions for CocktailShakerSort (#42)
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #42 (Task R61-T042)
- **Pull Request:** [GitHub PR #53](https://github.com/S-AI-Projects/algo/pull/53)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/extra/algorithms/sorting-algorithms/Cocktail-Sort.md\`
- **Description:** Documented non-null preconditions, bidirectional index convergence, and termination behavior for Cocktail Shaker Sort. Added assertions for the worked example and degenerate boundary collections.
- **Technical Rationale:** Bidirectional pointer contraction requires boundary checks to prevent pointer inversion or out-of-bounds indexing on 0- or 1-element arrays.

---

### 10. feat(algorithms): make modular exponentiation example executable with assertions (#41)
- **Repository:** \`S-AI-Projects/algo\`
- **Task ID:** Task #41 (Task R61-T041)
- **Pull Request:** [GitHub PR #51](https://github.com/S-AI-Projects/algo/pull/51)
- **Status:** Open (Verified on GitHub)
- **File Modified:** \`docs/extra/algorithms/math-algorithms/modular-exponentiation.md\`
- **Description:** Implemented an executable Python test harness verifying binary modular exponentiation ($O(\\log b)$), tested boundary identity contracts (\`modular_exponentiation(2, 0, 1000) == 1\`), and added a dynamic verification script.
- **Technical Rationale:** Cryptographic algorithms rely on modular exponentiation. Static examples without assertions risk hiding integer overflow bugs.

---

## Additional Open-Source Contributions

- **OpenVINO (Intel AI Toolkit):** [PR #39487: Propagate dynamic shapes between submodels across inference](https://github.com/openvinotoolkit/openvino/pull/39487)
- **MiniGit CLI:** [PR #1: Colourise staged and untracked files in status and add output](https://github.com/raghav581/minigit/pull/1)`,

    'projects.md': `# All Projects

A curated selection of practical applications, assistive technologies, and software engineering implementations.

## 1. Tilth — Smart Agriculture Platform
An agricultural intelligence platform engineered to empower growers with localized cultivation advice, soil health parameters, and plant disease detection roadmaps.
- Deep dive: [Tilth platform overview](tilth.md)
- Live application: [tilthsoil.vercel.app](https://tilthsoil.vercel.app)
- GitHub repository: [github.com/orewachetas/tilth-](https://github.com/orewachetas/tilth-)
- Domain: AgriTech · AI/ML · Knowledge Systems

## 2. Bridge — Sign Language to Speech Converter
Assistive web application developed for the Construct 2.0 hackathon to bridge communication barriers for deaf individuals by translating Indian Sign Language gestures into audible speech.
- Deep dive: [Bridge project overview](bridge.md)
- Live application: [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)
- GitHub repository: [github.com/orewachetas/signal-ISL](https://github.com/orewachetas/signal-ISL)
- Domain: Assistive Tech · Accessibility · Web Speech API

## 3. PQQ & Tokenizer — Language Internals & Syntax Analysis
Exploratory custom programming language and lexical tokenizer dissecting compiler mechanics: regex tokenization rules, grammar parsing, AST generation, and interactive 3D token space visualization.
- Deep dive: [PQQ project overview](pqq.md)
- Live playground: [tokenizer-eosin-eight.vercel.app](https://tokenizer-eosin-eight.vercel.app/)
- GitHub repository: [github.com/orewachetas/Tokenizer](https://github.com/orewachetas/Tokenizer)
- Domain: Language Development · Lexing & Parsing · Python

## 4. Peroliment — Interactive Periodic Table with OpenCV
Interactive chemistry education web application combining element data cards with computer vision marker detection experiments using OpenCV.
- Deep dive: [Peroliment overview](peroliment.md)
- Live app: [peroliment.vercel.app](https://peroliment.vercel.app)
- Domain: Computer Vision · OpenCV · HTML5/CSS3

## 5. Coca-Cola — Interactive 3D Web Experience
Spatial promotional web project built with WebGL, featuring customized 3D models, smooth camera scroll-driven choreographies, and 60 FPS performance optimizations.
- Deep dive: [Coca-Cola 3D overview](coca-cola.md)
- Tech: WebGL · 3D Modeling · CSS3

## 6. CUPID — Interactive Web Application
Modern web application exploring responsive interface design, delightful micro-interactions, client-side encryption modules, and Firebase integration.
- Deep dive: [CUPID overview](cupid.md)
- Live app: [cupid-app.vercel.app](https://cupid-app.vercel.app)
- Domain: Frontend Engineering · Interactive UI · Vercel

## 7. Password Manager — Credential Vault
Software utility exploring cryptographic password generation entropy, safe credential vaulting, and practical application security architecture.
- Deep dive: [Password Manager overview](password-manager.md)
- Domain: Security · Application Architecture · Cryptography`,

    'tilth.md': `# Tilth — Smart Agriculture Platform

<div class="meta">AGRITECH · AI/ML RESEARCH · KNOWLEDGE ACCESSIBILITY</div>

Contributed to a modern agricultural platform engineered to empower farmers with accessible cultivation intelligence and automated farm health advisory.

## Problem Statement

Farmers and agricultural growers across India face severe information asymmetry regarding soil chemistry, localized crop suitability, and timely disease diagnosis. Conventional agricultural advisory channels are delayed, expensive, and require physical laboratory access that most smallholder growers cannot afford, resulting in suboptimal yields and preventable crop losses.

## Proposed Solution

Tilth provides an accessible web platform offering image-based soil scanning concepts to analyze texture and quality indicators, automated crop recommendations calibrated to seasonal sowing and harvesting calendars, and practical tutorials for agricultural growers across India.

## System Architecture & Methodology

1. **Input & Ingestion:** Ingests soil or leaf images alongside regional crop parameters.
2. **Feature Extraction:** Preprocesses image data to extract color distribution, texture descriptors, and visual lesion patterns using OpenCV.
3. **Recommendation Engine:** Matches soil characteristics against regional crop cultivation databases and Indian seasonal lifecycles.
4. **Advisory Output:** Generates actionable treatment guidelines, sowing schedules, and fertilizer advisories.

## Technologies Used

- **HTML5 & CSS3:** Semantic markup and responsive mobile layouts.
- **Python:** Computer vision and machine learning model exploration.
- **OpenCV:** Image filtering, edge detection, and visual pathology analysis.
- **Vercel:** Continuous automated cloud deployment.

## Individual Contribution & Role

- **Role:** Strategist and Researcher in **Team Echo** under the **NST Vanguards** program.
- **Responsibilities:** Researched Indian crop lifecycles, seasonal sowing and harvesting calendars, and structured educational farming tutorials. Evaluated computer vision disease datasets and formulated workflows for automated soil texture and leaf lesion detection. (Distinction: Research and advisory architecture were implemented; automated live image classification was planned and explored via dataset benchmarks).

## Links

- **Live Application:** [tilthsoil.vercel.app](https://tilthsoil.vercel.app)
- **GitHub Repository:** [github.com/orewachetas/tilth-](https://github.com/orewachetas/tilth-)

<div class="callout">AgriTech · Crop Lifecycle Planning · Soil Analytics · OpenCV · Vercel</div>`,

    'bridge.md': `# Bridge — Sign Language to Speech Converter

<div class="meta">ASSISTIVE TECHNOLOGY · ACCESSIBILITY · WEB SPEECH API</div>

Assistive web application developed for the Construct 2.0 hackathon to bridge communication barriers between sign language users and non-signing communities.

## Problem Statement

Over 70 million deaf individuals globally rely on sign language as their primary mode of communication, yet fewer than 1% of the non-deaf population understands sign language. In essential everyday interactions—such as healthcare visits, retail transactions, and public transit—this communication barrier causes severe exclusion and dependency on human interpreters.

## Proposed Solution

Bridge captures Indian Sign Language (ISL) gestures and translates them into real-time spoken audio and text captions. Running directly in modern browsers without specialized sensor hardware, Bridge democratizes accessibility on standard smartphones and laptops.

## System Architecture & Working Methodology

1. **Video Stream Ingestion:** Ingests live camera video frames through the browser MediaDevices API.
2. **Landmark Detection:** Tracks hand keypoints across frames to calculate spatial coordinates.
3. **Token Mapping:** Maps gesture sequence vectors into linguistic tokens and vocabulary.
4. **Speech Synthesis:** Feeds recognized tokens into the Web Speech API (\`window.speechSynthesis\`) for immediate audio playback.

## Technologies Used

- **HTML5 & CSS3:** Responsive UI structure and high-contrast accessibility styling.
- **Web Speech API:** Native client-side speech synthesis for real-time audio playback.
- **React & Vite:** Component-driven frontend state management.
- **Firebase / Firestore:** Real-time data storage and phrase persistence.
- **Vercel:** Fast edge deployment.

## Individual Contribution & Role

- **Event:** Developed during the **Construct 2.0 Hackathon**.
- **Responsibilities:** Designed the frontend architecture and user interaction flows in React/Vite, integrated the Web Speech API audio synthesis pipeline, and structured gesture mapping logic. (Distinction: Functional gesture-to-speech audio rendering and vocabulary feedback are implemented; continuous arbitrary sentence-level recognition remains an active research direction).

## Links

- **Live Application:** [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/)
- **GitHub Repository:** [github.com/orewachetas/signal-ISL](https://github.com/orewachetas/signal-ISL)

<div class="callout">Accessibility · Sign-to-Speech · Web Speech API · React · Vercel</div>`,

    'pqq.md': `# PQQ & Tokenizer — Language Internals

<div class="meta">PROGRAMMING LANGUAGE DEVELOPMENT · LEXICAL ANALYSIS · AST PARSING</div>

Custom programming language and lexical tokenizer project exploring language implementation from first principles.

## Problem Statement

Developers frequently treat compilers, interpreters, and AI tokenizers as black boxes. Understanding how source code text transforms into lexical tokens, parse trees, and runtime bytecodes is crucial for writing efficient, compiler-friendly code and understanding modern AI representation mechanics.

## Proposed Solution

PQQ is an exploratory custom programming language and lexical tokenizer built to dissect language mechanics. It reads raw character streams, strips whitespace, applies regex tokenization rules, constructs abstract syntax trees (AST), and provides an interactive visual playground allowing developers to inspect token boundaries and vector spaces.

## System Architecture & Methodology

1. **Lexical Scanning:** Scans source text character-by-character, identifying token boundaries.
2. **Token Categorization:** Classifies tokens into keywords, identifiers, literals, and operators with byte-offset metadata.
3. **Grammar & Parsing:** Enforces grammar rules and constructs hierarchical AST nodes.
4. **Interactive Visualization:** Renders token clustering and lexical breakdowns in an interactive browser canvas.

## Technologies Used

- **Python:** Core tokenizer regex engine, lexical scanning algorithms, and AST parser.
- **HTML5 & CSS3:** Interactive playground canvas and responsive interface.
- **Data Structures:** Trees, stacks, and token stream buffers.
- **Vercel:** Cloud playground hosting.

## Individual Contribution & Role

- **Sole Developer:** Implemented the tokenization state machine, regex grammar specifications, and AST parsing logic in Python. Built the accompanying interactive web playground to visualize text tokenization.

## Links

- **Live Playground:** [tokenizer-eosin-eight.vercel.app](https://tokenizer-eosin-eight.vercel.app/)
- **GitHub Repository:** [github.com/orewachetas/Tokenizer](https://github.com/orewachetas/Tokenizer)

<div class="callout">Language Internals · Tokenizer · AST Parsing · Python · Vercel</div>`,

    'peroliment.md': `# Peroliment — Periodic Table & OpenCV

<div class="meta">COMPUTER VISION · OPENCV · INTERACTIVE EDUCATION</div>

A personal development project fusing chemistry visualization with Computer Vision exploration using OpenCV.

## Overview

Peroliment reimagines the traditional Mendeleev periodic table as an interactive software experience. It bridges visual data presentation with computer vision experiments using **OpenCV**.

## Engineering Highlights

- **Interactive Element Database:** Detailed thermodynamic, orbital, and atomic property cards for chemical elements.
- **OpenCV Integration:** Explored image-processing algorithms to recognize element markers and visual card overlays.
- **Fluid Interface:** Responsive grid arrangement with instant search, category filtering, and smooth transitions.

## Technologies Used

- **HTML5 & CSS3:** Responsive periodic table grid and element cards.
- **OpenCV:** Computer vision image processing and marker recognition.
- **Python:** Image processing experiment scripts.
- **Vercel:** Live application hosting.

## Links

- **Live Application:** [peroliment.vercel.app](https://peroliment.vercel.app)
- **GitHub Repository:** [github.com/orewachetas/Peroliment](https://github.com/orewachetas/Peroliment)

<div class="callout">OpenCV · Python · Computer Vision · HTML5/CSS3 · Vercel</div>`,

    'coca-cola.md': `# Coca-Cola — Interactive 3D Web Experience

<div class="meta">WEBGL · 3D GRAPHICS · CREATIVE DEVELOPMENT</div>

An interactive 3D web experience built to explore spatial browser rendering, combining 3D product visualization with cinematic scroll choreographies.

## Creative Concept

Rather than displaying static 2D product photos, this project creates an immersive, spatial brand experience where users manipulate, rotate, and interact with a high-fidelity 3D Coca-Cola can.

## Technical Details

- **WebGL Engine:** Configured perspective camera, ambient lights, directional spotlights, and environment reflection maps.
- **Scroll-Linked Animations:** Synchronized continuous 3D model rotation and camera panning to user scroll progress for a storytelling effect.
- **Performance Optimization:** Enforced efficient mesh geometry, low-overhead textures, and a fixed 60 FPS requestAnimationFrame loop across mobile and desktop.

## Technologies Used

- **WebGL:** 3D graphics rendering, mesh materials, camera animation, and spatial interactions.
- **HTML5 & CSS3:** Viewport canvas layout and typography.
- **Vercel:** Deployment.

## Links

- **GitHub Repository:** [github.com/orewachetas/cocoplayground](https://github.com/orewachetas/cocoplayground)

<div class="callout">WebGL · 3D Animation · Interactive Storytelling · Creative Dev</div>`,

    'cupid.md': `# CUPID — Interactive Web Application

<div class="meta">FRONTEND ENGINEERING · INTERACTIVE UI · MODERN WEB</div>

A modern web-based project built to explore high-touch interactive user experiences, modern animation principles, and responsive interface design.

## Technical Highlights

- **User-Centric Interface:** Designed clean layouts with smooth state transitions and interactive feedback.
- **Modern Web Practices:** Component-driven structure, responsive styling with HTML5 and CSS3, and fast asset delivery.
- **Production Delivery:** Hosted and continuously deployed on Vercel with automated build pipelines.

## Links

- **Live Demo:** [cupid-app.vercel.app](https://cupid-app.vercel.app)
- **GitHub Repository:** [github.com/orewachetas/Cupid](https://github.com/orewachetas/Cupid)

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

## Technologies Used

- **Python:** Cryptographic routines, entropy calculations, and file vaulting logic.
- **Application Security:** Hashing and local credential encryption.

## Links

- **GitHub Repository:** [github.com/orewachetas/passmanager](https://github.com/orewachetas/passmanager)

<div class="callout">Application Security · Cryptography · Clean Architecture · Credential Vault</div>`,

    'education.md': `# Education & Academics

<div class="meta">NEWTON SCHOOL OF TECHNOLOGY · ADYPU, PUNE</div>

## B.Tech in Computer Science and Engineering (AI & ML)
**Newton School of Technology (Ajeenkya DY Patil University)**  
*Pune, Maharashtra, India*  
*Duration: 2026 – Present (First Year) · Expected Graduation: 2030*

### Academic Specialization
- Specialized in **Artificial Intelligence and Machine Learning**
- Focus on practical software engineering, low-level algorithms, data science, and modern system design.

### Key Focus Areas
- **Data Structures & Algorithms:** Algorithmic problem-solving, complexity analysis, and object-oriented programming in C++.
- **Applied Artificial Intelligence:** Statistical modeling, machine learning fundamentals, and computer vision with Python and OpenCV.
- **Full-Stack Development:** Modern web architectures, responsive interface design with HTML5 and CSS3, and deployment on Vercel.
- **Mathematics for Machine Learning:** Linear algebra, probability, calculus, and discrete mathematics.

### Hands-on Engineering Approach
Newton School of Technology emphasizes learning by building: shipping functional projects, participating in coding challenges, and collaborating on real-world software from day one.`,

    'toolkit.md': `# Toolkit & Skills

<div class="meta">PROGRAMMING LANGUAGES · WEB TECHNOLOGIES · TOOLS & DOMAINS</div>

## Programming Languages
- **Python:** Applied in machine learning experimentation, computer vision algorithms with OpenCV, and custom language tokenizer parsing logic.
- **C++:** Data structures, algorithms, memory-conscious development, mutation testing harnesses, and contract boundary assertions.

## Frontend Development
- **HTML5:** Semantic markup, accessible component structures, and modal dialogs.
- **CSS3:** Responsive layout systems (CSS Grid & Flexbox), custom properties, and zero-dependency dark themes.

## Libraries, Tools & Platforms
- **OpenCV:** Real-time computer vision, image processing, edge detection, and visual feature extraction.
- **Git & GitHub:** Version control, collaborative workflows, PR reviews, and open-source contributions.
- **VS Code:** Primary development environment, compilation diagnostics, and virtual environment debugging.
- **Vercel:** Cloud deployment, serverless hosting, and preview environments.

## Technical Areas
- **Artificial Intelligence & Machine Learning:** Neural networks, pattern recognition, and predictive systems.
- **Software Development & Architecture:** Modular codebases, invariants, and clean systems design.
- **Programming Language Development:** Tokenization algorithms, lexical grammar analysis, and AST construction.
- **Open-Source Development:** Active contributor to S-AI-Projects/algo, OpenVINO, and collaborative ecosystems.`,

    'achievements.md': `# Achievements & Participation

<div class="meta">VERIFIED EXTRACURRICULAR MILESTONES · COLLABORATIVE DEVELOPMENT</div>

## 1. Hacktoberfest (October 2026)
- **Organization:** DigitalOcean, Cloudflare & GitHub
- **Milestone:** Open-Source Collaborative Development Participation
- **Description:** Participated in Hacktoberfest with an engineering team. The experience involved collaborative open-source development, peer code reviews, debugging across multiple pull requests, resolving implementation disagreements, and learning disciplined Git branching workflows on shared codebases. Received official certificate of participation.
- **Verification:** Verified participation across open-source pull requests on GitHub ([github.com/orewachetas](https://github.com/orewachetas)).

## 2. Construct 2.0 Hackathon (2026)
- **Organization:** Construct 2.0 Hackathon
- **Milestone:** Hackathon Participant — Assistive Tech Project (Bridge)
- **Description:** Collaborated in a time-constrained hackathon sprint to build **Bridge**, a sign-language-to-speech assistive technology application. Engineered the frontend interface in React, integrated Web Speech API audio synthesis, and deployed the live application to Vercel.
- **Verification:** Live project deployed at [bridge-eosin-eta.vercel.app](https://bridge-eosin-eta.vercel.app/).

## 3. NST Vanguards — Team Echo (2026)
- **Organization:** Newton School of Technology
- **Milestone:** Strategist & Researcher — Tilth Smart Agriculture Platform
- **Description:** Selected as Strategist and Researcher for Team Echo within the NST Vanguards program, leading research for the **Tilth** smart agriculture platform. Researched Indian crop calendars, structured soil quality metrics, and formulated automated plant disease detection architecture.
- **Verification:** Platform documentation and live demo at [tilthsoil.vercel.app](https://tilthsoil.vercel.app).`,

    'resume.md': `# Resume

<div class="meta">VERIFIED PDF RESUME · CHETAS PATEL</div>

Download Chetas Patel's official resume below or review the summary of skills, education, and projects.`,

    'contact.md': `# Contact

<div class="meta">GET IN TOUCH · PUNE, MAHARASHTRA, INDIA</div>

I am always excited to connect, collaborate on AI/ML or software development projects, discuss hackathons, or explore technical opportunities.

## Contact Information

- **Email:** [chetaspatel2008@gmail.com](mailto:chetaspatel2008@gmail.com)
- **Phone:** [+91 7610469950](tel:+917610469950)
- **GitHub (Primary):** [github.com/orewachetas](https://github.com/orewachetas)
- **GitHub (Profile):** [github.com/chetaspatel2008](https://github.com/chetaspatel2008)
- **LinkedIn:** [linkedin.com/in/chetas-patel-076449422](https://www.linkedin.com/in/chetas-patel-076449422/)
- **Location:** Pune, Maharashtra, India`
  };

  const sectionPrompts = {
    'README.md': 'Give me an overview of Chetas Patel',
    'about.md': 'Tell me about Chetas’s background and technical focus',
    'contributions.md': 'Show me Chetas’s contributions',
    'projects.md': 'Show me all of Chetas’s projects',
    'tilth.md': 'Tell me about Tilth — Smart Agriculture Platform',
    'bridge.md': 'Tell me about Bridge — Sign Language to Speech Converter',
    'pqq.md': 'Tell me about PQQ & Tokenizer language project',
    'peroliment.md': 'Tell me about Peroliment Periodic Table project',
    'coca-cola.md': 'Tell me about the Coca-Cola 3D Web experience',
    'cupid.md': 'Tell me about the CUPID web application',
    'password-manager.md': 'Tell me about the Password Manager project',
    'education.md': 'Where does Chetas study?',
    'toolkit.md': 'What skills and technologies does Chetas know?',
    'achievements.md': 'What are Chetas’s achievements and hackathons?',
    'resume.md': 'Can I see Chetas Patel’s resume?',
    'contact.md': 'How can I contact Chetas Patel?'
  };

  const topics = [
    { key: 'contributions.md', aliases: ['contributions', 'contribution', 'pull requests', 'prs', 'algo', 'tasks', 'combination sum', 'weighted word', 'bitap', 'odd even', 'sai', 's&ai'], keywords: ['s-ai-projects', 'pull request', 'task #50', 'task #49', 'task #48', 'task #47', 'task #46', 'task #45', 'task #44', 'task #43', 'task #42', 'task #41', 'algo'] },
    { key: 'tilth.md', aliases: ['tilth', 'agriculture', 'farming', 'crops', 'soil', 'farmer'], keywords: ['disease detection', 'smart agriculture', 'cultivation'] },
    { key: 'bridge.md', aliases: ['bridge', 'sign language', 'speech', 'deaf', 'accessibility', 'sign to speech'], keywords: ['gesture', 'converter', 'assistive'] },
    { key: 'pqq.md', aliases: ['pqq', 'tokenizer', 'compiler', 'lexer', 'parser', 'language', 'ast'], keywords: ['syntax', 'tokens', 'abstract syntax tree'] },
    { key: 'peroliment.md', aliases: ['peroliment', 'periodic table', 'opencv', 'elements', 'chemistry'], keywords: ['periodic', 'table', 'computer vision'] },
    { key: 'coca-cola.md', aliases: ['coca cola', 'cocacola', 'coca-cola', 'webgl', '3d', 'can'], keywords: ['webgl', '3d web', 'animation'] },
    { key: 'cupid.md', aliases: ['cupid', 'cupid app', 'ui project'], keywords: ['frontend', 'interactive web', 'vercel'] },
    { key: 'password-manager.md', aliases: ['password manager', 'passwords', 'security', 'credentials'], keywords: ['credential vault', 'encryption', 'auth'] },
    { key: 'projects.md', aliases: ['projects', 'all projects', 'work', 'creations', 'apps', 'github repos'], keywords: ['portfolio', 'built', 'show projects'] },
    { key: 'about.md', aliases: ['about', 'who is chetas', 'background', 'bio', 'focus'], keywords: ['curious', 'learning by doing', 'aiml'] },
    { key: 'education.md', aliases: ['education', 'college', 'university', 'newton school', 'adypu', 'btech', 'degree'], keywords: ['pune', 'academics', 'first year'] },
    { key: 'toolkit.md', aliases: ['skills', 'toolkit', 'tech stack', 'languages', 'technologies', 'tools', 'c++', 'python'], keywords: ['html', 'css', 'git', 'opencv', 'github', 'vs code'] },
    { key: 'achievements.md', aliases: ['achievements', 'hackathons', 'hacktoberfest', 'construct', 'vanguards'], keywords: ['certificate', 'awards', 'participation'] },
    { key: 'resume.md', aliases: ['resume', 'cv', 'curriculum vitae', 'download resume', 'pdf'], keywords: ['resume pdf', 'experience summary'] },
    { key: 'contact.md', aliases: ['contact', 'email', 'phone', 'reach', 'talk', 'linkedin', 'github'], keywords: ['chetaspatel2008@gmail.com', 'hire', 'get in touch'] },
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
  const profileTrigger = document.getElementById('profileTrigger');
  const profileDialog = document.getElementById('profileDialog');
  const closeProfileButton = document.getElementById('closeProfileButton');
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
        <small>Chetas Patel · B.Tech CSE (AI & ML) · Clean Verified Resume</small>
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
    if (!chatInput) return;
    chatInput.style.height = 'auto';
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 130)}px`;
    chatInput.style.overflowY = chatInput.scrollHeight > 130 ? 'auto' : 'hidden';
  }

  function updateSendButton() {
    if (!sendButton || !chatInput) return;
    sendButton.disabled = chatInput.disabled || !chatInput.value.trim();
  }

  function setSidebarOpen(isOpen) {
    if (!explorer) return;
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
    if (chatInput) {
      chatInput.disabled = false;
      updateSendButton();
    }

    tree.forEach(b => b.classList.toggle('selected', b.dataset.file === name));
    if (welcome) welcome.hidden = true;
    if (response) response.hidden = false;

    const body = render(files[name]) + (name === 'resume.md' ? resumeCard() : '');
    const userPrompt = sectionPrompts[name] || `Open ${name}`;

    if (response) {
      response.innerHTML = `
        <div class="user-message">${userPrompt}</div>
        <div class="assistant-message">
          <div class="assistant-avatar">✳</div>
          <div class="assistant-content">${body}</div>
        </div>
      `;
    }

    if (window.innerWidth <= 720) {
      setSidebarOpen(false);
    }

    const scrollContainer = document.querySelector('.chat-scroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;
  }

  function startNewChat() {
    chatGeneration++;
    if (response) {
      response.hidden = true;
      response.innerHTML = '';
    }
    if (welcome) welcome.hidden = false;
    tree.forEach(b => b.classList.remove('selected'));
    const defaultFile = tree.find(b => b.dataset.file === 'README.md');
    if (defaultFile) defaultFile.classList.add('selected');
    if (chatInput) {
      chatInput.value = '';
      chatInput.disabled = false;
      resizeComposer();
      updateSendButton();
    }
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
    }, 40);
  }

  async function send() {
    if (!chatInput || !sendButton) return;
    const question = chatInput.value.trim();
    if (!question || sendButton.disabled) return;

    const generation = ++chatGeneration;
    if (welcome) welcome.hidden = true;
    if (response) response.hidden = false;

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
        <div class="thinking-indicator"><span class="thinking-label">Synthesizing verified response…</span></div>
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

    await new Promise(r => setTimeout(r, 350));
    if (generation !== chatGeneration) return;

    const agentResult = window.PortfolioAI
      ? window.PortfolioAI.generateAgentResponse(question, files)
      : { text: "I'm Chetas's portfolio assistant. Feel free to browse his projects or resume!" };

    thinking.hidden = true;

    if (window.PortfolioAI && window.PortfolioAI.streamStaticText) {
      let streamedText = '';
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

  function performSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '<p class="search-empty">Type to search contributions, skills, or projects…</p>';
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
      searchResults.innerHTML = `<p class="search-empty">No results found for “${query}”. Try another keyword.</p>`;
      return;
    }

    searchResults.innerHTML = matches.map(m => `
      <button class="search-result" type="button" data-file="${m.fileName}">
        <strong>${m.title}</strong>
        <span style="display:block;color:#888;font-size:11px;margin-top:2px;">${m.fileName}</span>
      </button>
    `).join('');
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-file]');
    if (link) {
      e.preventDefault();
      showFile(link.dataset.file);
      return;
    }

    const treeFile = e.target.closest('.tree-file');
    if (treeFile) {
      showFile(treeFile.dataset.file);
      return;
    }

    const suggestion = e.target.closest('.suggestions button[data-file]');
    if (suggestion) {
      showFile(suggestion.dataset.file);
      return;
    }

    const searchRes = e.target.closest('.search-result[data-file]');
    if (searchRes) {
      if (searchDialog) searchDialog.close();
      showFile(searchRes.dataset.file);
      return;
    }

    if (e.target.closest('.codex-brand')) {
      showFile('README.md');
      return;
    }

    if (e.target.closest('#profileTrigger, #aboutProfileTrigger, .profile-photo-button')) {
      if (profileDialog) profileDialog.showModal();
      return;
    }

    if (e.target.closest('#moreButton')) {
      const isExpanded = moreButton.getAttribute('aria-expanded') === 'true';
      moreButton.setAttribute('aria-expanded', String(!isExpanded));
      moreMenu.hidden = isExpanded;
      return;
    } else if (!e.target.closest('.more-wrap') && moreMenu) {
      moreMenu.hidden = true;
      if (moreButton) moreButton.setAttribute('aria-expanded', 'false');
    }

    if (e.target.closest('[data-menu-action="copy-link"]')) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Portfolio link copied to clipboard!');
      if (moreMenu) moreMenu.hidden = true;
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

  if (searchButton && searchDialog) {
    searchButton.addEventListener('click', () => {
      searchDialog.showModal();
      searchInput.value = '';
      performSearch('');
      searchInput.focus();
    });

    if (closeSearchButton) {
      closeSearchButton.addEventListener('click', () => searchDialog.close());
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => performSearch(searchInput.value));
    }

    searchDialog.addEventListener('click', e => {
      if (e.target === searchDialog) searchDialog.close();
    });
  }

  if (shareButton && shareDialog) {
    shareButton.addEventListener('click', () => {
      shareLinkInput.value = window.location.href;
      shareDialog.showModal();
    });

    if (closeShareButton) {
      closeShareButton.addEventListener('click', () => shareDialog.close());
    }

    if (copyShareLinkButton) {
      copyShareLinkButton.addEventListener('click', () => {
        navigator.clipboard.writeText(shareLinkInput.value);
        showToast('Link copied to clipboard!');
        shareDialog.close();
      });
    }

    shareDialog.addEventListener('click', e => {
      if (e.target === shareDialog) shareDialog.close();
    });
  }

  if (profileDialog) {
    if (profileTrigger) {
      profileTrigger.addEventListener('click', () => profileDialog.showModal());
    }

    if (closeProfileButton) {
      closeProfileButton.addEventListener('click', () => profileDialog.close());
    }

    profileDialog.addEventListener('click', e => {
      if (e.target === profileDialog) profileDialog.close();
    });
  }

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

  function initApp() {
    setTimeout(() => {
      document.body.classList.remove('booting');
      document.body.classList.add('ready');
      runTypewriter();
    }, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
