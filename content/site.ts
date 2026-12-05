/**
 * Site settings that are not part of the written copy.
 * The words on the page live in content/copy.md.
 */
export const site = {
  name: "Ivy Somin Yoon",
  title: "Ivy Somin Yoon | Mechanical + Embedded Systems",
  description:
    "Ivy Somin Yoon is a mechanical engineering junior with an electrical engineering minor at the University of Illinois Urbana-Champaign.",

  /** Contact details, taken from the resume. */
  email: "ivyyoon2@illinois.edu",
  linkedin: "https://www.linkedin.com/in/ivyyoon/",

  /** Put the resume PDF at public/resume.pdf. */
  resumeHref: "/resume.pdf",

  /**
   * While the site is still being filled in, empty image slots show a labelled
   * placeholder with the filename to add, and process stages that are only a
   * "[to add: ...]" note are shown in orange. Set to false before publishing to
   * hide every empty slot and every unwritten stage.
   */
  showEmptySlots: false,

  /**
   * Projects to leave off the site for now, by the address of their page.
   * Their write-ups stay in copy.md; remove an entry to bring one back.
   */
  hiddenProjects: ["hand-crank-hybrid-drivetrain-rainier-v1", "follow-me-gym-robot"] as string[],

  /** Skills section, from the resume. Each group is one column block. */
  skills: [
    { title: "CAD & Simulation", items: ["NX", "PTC Creo", "Inventor", "SolidWorks", "Fusion 360", "AutoCAD", "ANSYS"] },
    { title: "Programming", items: ["Python", "C/C++", "MATLAB", "Java", "JavaScript", "VBA"] },
    { title: "Embedded & Electronics", items: ["PLC", "Arduino", "Raspberry Pi", "ESP32", "STM32", "ROS", "KiCAD"] },
    { title: "Fabrication", items: ["CNC & Manual Machining", "TIG / ARC / MIG Welding", "Soldering", "3D Printing"] },
  ],

  /** Company logos shown beside internship company names, keyed by the Org in copy.md. */
  logos: {
    Littelfuse: "/images/logo-littelfuse.png",
    "Yuil Trading Corporation": "/images/logo-yuil.png",
    "Koine Adaptive": "/images/logo-koine.png",
  } as Record<string, string>,

  /**
   * The engineering process used to tell each project. Stage labels come from
   * copy.md; these settings add the question each stage answers.
   */
  process: {
    /** Shown as a legend on each project page. */
    frame: ["Problem", "Thinking", "Build", "Test", "Result"],
    /** Stages that carry the reasoning. They are highlighted on the page. */
    reasoning: ["thinking", "tradeoff", "takeaway"],
    /** The question each stage answers, keyed by lower-case label. */
    questions: {
      problem: "What needed to change, and why did it matter?",
      thinking: "What did I work out before committing to a design?",
      design: "What did I decide before building?",
      build: "What did I make, and what was my part?",
      "tradeoff": "What did that choice cost?",
      signal: "Will the measurement survive the electronics?",
      test: "What did checking it change?",
      fix: "What did I change on the line?",
      also: "What else am I doing on the team?",
      result: "Did it meet the goal?",
      status: "Where does it stand?",
      next: "What comes after this?",
      automation: "How does it run without an operator?",
      takeaway: "What did I take from it?",
    } as Record<string, string>,
  },
} as const;
