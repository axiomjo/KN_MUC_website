// ============================================================
//  projectData.js — Your site content lives here.
//  This is the ONLY file you need to edit to update the site.
//
//  Uses ES Module export so script.js can import it cleanly.
//  The HTML <script> tag must have type="module" for this to work.
// ============================================================


// ── ABOUT SECTION ────────────────────────────────────────────
export const aboutData = {
  heading: "The \"Cicip → Paham\" Method",
  paragraphs: [
    "I specialize in Robotics and IoT curriculum design. My approach puts hands-on exploration before deep theory — students taste the concept first, then develop genuine understanding through guided discovery.",
    "Currently a fresh graduate from Electrical Engineering, I bridge the gap between complex circuits and creative learning environments."
  ],
  skills: [
    "Microcontroller programming (Arduino, ESP32)",
    "IoT sensor integration & telemetry",
    "Python for hardware interfaces",
    "Curriculum design & lesson planning"
  ],
  photo: {
    main:    "./assets/about-photo.webp",
    overlay: "./assets/about-overlay.png",  // transparent PNG; set to "" to disable
    alt:     "Jojo's photo"
  }
};


// ── ABOUT TEXT SECTION (below gallery) ───────────────────────
export const aboutTextData = {
  heading: "A Bit More About Me",
  paragraphs: [
    "My journey into electrical engineering started with a simple question: why do circuits work the way they do? That curiosity led me to build robots before I fully understood the theory behind them — and that experience shaped my entire teaching philosophy.",
    "Outside the lab, I design hands-on learning modules for students of all ages. I believe the best way to understand something complex is to build it first, break it, fix it — then read the manual.",
    "I'm currently open to opportunities in robotics education, IoT development, and curriculum consulting."
  ],
  stats: [
    { value: "12+",  label: "Projects Built"  },
    { value: "3",    label: "Years Teaching"   },
    { value: "200+", label: "Students Reached" }
  ]
};


// ── PROJECTS ──────────────────────────────────────────────────
// To add a project: copy one object and paste it below the last one.
// To remove a project: delete its object.
// Order here = order shown on the page.
//
// Fields:
//   id          unique number, just increment it
//   title       project name shown on the card
//   description one or two sentences
//   images      nested object — webp (fast) and png (fallback)
//   techStack   array of tag strings
//   link        GitHub/demo URL — set to "" to hide the button

const projectData = [
  {
    id: 1,
    title:       "Robotics Controller Interface",
    description: "A Python 3.8 GUI dashboard for monitoring microcontroller telemetry and real-time sensor feedback.",
    images: {
      webp: "./assets/projects/robotics-ui.webp",
      png:  "./assets/projects/robotics-ui.png"
    },
    techStack: ["Python", "Arduino", "Tkinter"],
    link: "https://github.com/user/project-one"
  },
  {
    id: 2,
    title:       "IoT Curriculum Platform",
    description: "Interactive learning guide for Arduino and ESP32 modules, built for classroom use.",
    images: {
      webp: "./assets/projects/iot-guide.webp",
      png:  "./assets/projects/iot-guide.png"
    },
    techStack: ["Node.js", "C++", "ESP32"],
    link: "https://github.com/user/project-two"
  },
  {
    id: 3,
    title:       "Discount Calculator",
    description: "Desktop GUI app built with Python & Tkinter — a classroom demo for teaching programming basics.",
    images: {
      webp: "./assets/projects/discount-calc.webp",
      png:  "./assets/projects/discount-calc.png"
    },
    techStack: ["Python", "Tkinter"],
    link: ""
  },
  // ── ADD MORE PROJECTS BELOW ──
  // {
  //   id: 4,
  //   title:       "Your Next Project",
  //   description: "What it does.",
  //   images: {
  //     webp: "./assets/projects/project4.webp",
  //     png:  "./assets/projects/project4.png"
  //   },
  //   techStack: ["Tag1", "Tag2"],
  //   link: "https://github.com/yourrepo"
  // },
];

export default projectData;