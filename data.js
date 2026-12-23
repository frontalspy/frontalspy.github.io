/* All page content. Strings are inserted as HTML, so escape & as &amp;. */
var DATA={
  quests:[
    {name:'dnd-notes',repo:'https://github.com/frontalspy/dnd-notes',kind:'Main mission / Personal',text:'Campaign notes where secrets stay secret. Sessions, events, entities and arcs feed LLM-written recaps, and a DM and player visibility system enforces hidden content at the query layer, so a player\'s client never receives what only the DM should see. It grew out of a self-hosted Whisper and Claude API transcription pipeline.',stack:['React','TypeScript','Node.js','Whisper','Claude API']},
    {name:'comfy-journey',repo:'https://github.com/frontalspy/comfy-journey',kind:'Main mission / Personal',text:'A Midjourney-style front end for ComfyUI. Type a prompt, get a grid of variations, then upscale or remix your favourites from a scrolling history, all without touching a node graph.',stack:['React','TypeScript','ComfyUI API']},
    {name:'australian-insurance-quote-comparison',repo:'https://github.com/frontalspy/australian-insurance-quote-comparison',kind:'Main mission / Personal',text:'Insurance quotes side by side. Enter your details once and compare Australian providers on price, cover and excess in one clear table, built as a typed, tested React app.',stack:['React','TypeScript','Data tables']},
    {name:'cs2-major-manager',repo:'https://github.com/frontalspy/cs2-major-manager',kind:'Side mission / Personal',text:'A manager and coach simulator for the PGL Major Singapore 2026.',stack:['React','TypeScript','Dashboards']},
    {name:'gameawards-bingo',repo:'https://github.com/frontalspy/gameawards-bingo',kind:'Side mission / Personal',text:'A bingo card generator for gaming showcases: The Game Awards, Nintendo Directs, Xbox, State of Play, Summer Game Fest and more.',stack:['React','TypeScript','Shareable state']},
    {name:'discord-digital-ocean-bot',repo:'https://github.com/frontalspy/discord-digital-ocean-bot',kind:'Side mission / Personal',text:'A small Discord bot that starts a DigitalOcean droplet from an existing snapshot, one droplet at a time.',stack:['Discord bot','DigitalOcean API','Automation']},
    {name:'ts-react-boilerplate',repo:'https://github.com/frontalspy/ts-react-boilerplate',kind:'Side mission / Personal',text:'A basic TypeScript and React boilerplate to start new projects from.',stack:['TypeScript','React','Vite','Tooling']},
  ],
  gear:[
    {tag:'Frontend',name:'React',note:'Daily driver across Beem, Hivery and Wisr, plus React Flow on personal projects.'},
    {tag:'Language',name:'TypeScript',note:'Types on both sides of the wire.'},
    {tag:'Framework',name:'Next.js',note:'Used across multiple Beem projects with tens of thousands of monthly users.'},
    {tag:'Build',name:'Vite + Nx',note:'Vite and Webpack for builds, Nx for monorepos.'},
    {tag:'Docs',name:'Storybook',note:'Design systems showcased in Storybook at Hivery and Wisr.'},
    {tag:'UI',name:'Radix + React Aria',note:'Accessible primitives, so keyboards and screen readers get through too.'},
    {tag:'Testing',name:'React Testing Library',note:'Alongside Jest and Vitest for unit tests, and Playwright and Cypress end to end.'},
    {tag:'A11y',name:'Accessibility',note:'Pioneered accessibility testing at Beem, taking 50 issues to 0 within two sprints.'},
    {tag:'Style',name:'Tailwind CSS',note:'Utility-first styling.'},
    {tag:'State',name:'Zustand',note:'Small, predictable client state. Earlier work used Redux and React Context.'},
    {tag:'Backend',name:'Node.js + Express',note:'APIs and scripts, with SQLite for light storage. Earlier years in PHP, WordPress and C# Azure Functions.'},
    {tag:'Ops',name:'Terraform + CI/CD',note:'Infrastructure as code, plus deployment pipelines since Wisr.'},
    {tag:'AI',name:'Agentic workflows',note:'AI-augmented development that turns requirements into production-ready code.'}
  ],
  jobs:[
    {yr:'NOW',name:'Corto',role:'Senior Frontend Engineer',when:'Sep 2026 - Present',where:'Sydney',pts:[],note:'Current role.'},
    {yr:'2023',name:'Beem',role:'Senior Frontend Engineer',when:'Jul 2023 - Jun 2026',where:'Sydney',pts:[
      'Led the delivery of multiple React, TypeScript and Next.js frontend projects to on-time launches, averaging tens of thousands of monthly active users.',
      'Architected and defined the system design across our frontend projects, allowing easy maintenance, scalability, consistency and safe exploration of newer technologies and tools.',
      'Introduced AI-assisted development workflows using GitHub Copilot and Claude, and documented engineering standards to accelerate delivery across the team.',
      'Spearheaded engineering culture improvements by mentoring a small team of junior developers, introducing modern processes and tooling to improve team workflow and task delivery by 40%.',
      'Pioneered the focus on web accessibility and accessibility testing, reducing 50 accessibility issues to 0 within 2 sprints.',
      'Built accessible, reusable UI components using Radix and React Aria, and adopted Zustand and Tailwind CSS to modernise state management and styling across frontend projects.'],note:''},
    {yr:'2021',name:'Hivery',role:'Senior Frontend Engineer',when:'Nov 2021 - Jul 2023',where:'Sydney',pts:[
      'Maintained, updated and optimised the frontend of the company\'s main mono-repo application, written in React, TypeScript and Python.',
      'Implemented interactive data visualisation tools to render retail analytics and shelf optimisation models, enabling customers to visualise AI-generated insights.',
      'Implemented various new tools and methodologies to ensure code quality, reducing failed pipelines and tests by 40%.',
      'Kickstarted the development of the internal design system via Storybook that streamlined ticket delivery by 20%.'],note:''},
    {yr:'2019',name:'Wisr',role:'Frontend Developer',when:'Oct 2019 - Nov 2021',where:'Sydney',pts:[
      'Led the frontend development of a new product with TypeScript, running React, Redux and Gatsby, which had upwards of 30,000 monthly visitors.',
      'Worked closely with the design team on implementation and reviews of designs and components of the design system.',
      'Created and maintained CI/CD pipelines for automated deployments to our Azure DevOps environments.',
      'Engineered interactive data visualisations and financial dashboards, transforming complex credit score data into intuitive user insights.'],note:''},
    {yr:'2017',name:'Ruralco Holdings',role:'Web Developer',when:'Dec 2017 - Oct 2019',where:'Sydney',pts:[
      'Developed internal tooling applications using React on a custom PHP backend, while building responsive custom themes using HTML5, CSS3 and the Foundation framework.',
      'Engineered the migration of a monolithic architecture hosting 50+ sites into decoupled installations, upgrading PHP versions and implementing HTTPS and caching to improve security and performance.',
      'Standardised development processes by producing comprehensive documentation on maintenance procedures and update workflows.'],note:''},
    {yr:'2015',name:'Rotapix',role:'Web Developer and Web Designer',when:'Aug 2015 - Dec 2017',where:'Sydney',pts:[
      'Modernised the development workflow by introducing Git version control and Node.js build tools, significantly improving delivery speed and reducing code redundancy.',
      'Delivered responsive, standards-compliant websites using HTML5, CSS3 and jQuery, while serving as the primary technical point of contact for client support and issue resolution.'],note:''}
  ],
  contact:{github:'https://github.com/frontalspy',linkedin:'https://www.linkedin.com/in/brendonngan'}
};
