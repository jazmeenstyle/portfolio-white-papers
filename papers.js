/* ==========================================================
   EDIT THIS FILE TO UPDATE THE SITE
   ----------------------------------------------------------
   1. Tagline, intro paragraphs and contact links are in SITE.
      Change any text between the quotes. Leave a link empty ("")
      and it simply won't show on the page.
   2. To add a paper: put the PDF in the /papers folder, then copy one
      block below and change the details. Newest goes first.
   3. "deck" is for the slides that go with the paper (same card,
      separate "View the slides" button).
      Put the PDF in /decks and add its path, or leave it "".
   ========================================================== */

const SITE = {
  // The line under your name
  tagline: "Fashion Industry Intelligentsia",

  // Your intro paragraphs. One pair of quotes per paragraph,
  // separated by a comma. Use \u2019 or a plain ' for apostrophes.
  intro: [
    "These white papers and presentations examine the commercial and operational realities of the luxury fashion industry. Through independent, consulting-style research, I investigate industry practices, examine emerging challenges and technologies, interpret technical standards and regulations, and explore their implications for fashion businesses. The goal is to demonstrate not simply an appreciation of fashion, but a working understanding of the decisions, processes, and industry knowledge that shape how fashion products are made and brought to market."
  ],

  email: "",     // leave empty: Contact in the top bar already emails you
  linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
  resume: ""      // e.g. "papers/jazmin-jackson-resume.pdf"
};

const PAPERS = [
  {
    type: "White Paper + Board Presentation",
    title: "Ralph Lauren 2035: The World Engine",
    org: "Ralph Lauren",
    date: "December 2026",
    summary: "A future-state vision in which a governed Brand OS makes every Ralph Lauren product, story, material and supplier readable to AI agents, so the house is represented in its own terms.",
    tags: ["Brand OS", "Knowledge Architecture", "AI Strategy"],
    pdf: "papers/ralph-lauren-2035-future-state-vision.pdf",
    deck: "decks/ralph-lauren-2035-world-engine-slides.pdf"
  },
  {
    type: "Strategy & Innovation Briefing",
    title: "Closing the Loop Between Design and Demand",
    org: "Lectra S.A.",
    date: "October 2026",
    summary: "How the company that runs much of fashion’s pattern-making and cutting can feed sell-through, markdown and return data back into design and production decisions.",
    tags: ["Product Development", "PLM", "Agentic AI"],
    pdf: "papers/strategy-innovation-briefing-lectra.pdf",
    deck: ""
  },
  {
    type: "Executive Brief",
    title: "Seeing the Supply Chain Before Problems Hit",
    org: "Ralph Lauren",
    date: "October 2026",
    summary: "A staged digital twin pilot for Tier 1 apparel factories that catches production delays early, with funding gates, a break-even test and safeguards for suppliers and workers.",
    tags: ["Supply Chain", "Digital Twin", "Sustainability"],
    pdf: "papers/digital-twin-executive-brief-ralph-lauren.pdf",
    deck: ""
  },
  {
    type: "Data Strategy Memorandum",
    title: "From Data-Rich to Data-Driven",
    org: "Ralph Lauren",
    date: "October 2026",
    summary: "An assessment of Ralph Lauren’s customer data, its competitive advantage and governance gaps, with two recommendations: one permission-based customer profile and clear rules for AI.",
    tags: ["Data Governance", "Customer Data", "AI Ethics"],
    pdf: "papers/data-strategy-memo-ralph-lauren.pdf",
    deck: ""
  }
];
