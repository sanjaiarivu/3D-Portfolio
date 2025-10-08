import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  freelance,
  shopify,
  sheryians,
  macbookpro,
  falverra,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "experience",
  },

  {
    id: "skills",
    title: "skills",
  },

  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Java Developer",
    icon: backend,
  },
  {
    title: " Backend Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },

  {
    name: "Node JS",
    icon: nodejs,
  },

  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },

  {
    name: "Redux Toolkit",
    icon: redux,
  },

  {
    name: "MongoDB",
    icon: mongodb,
  },

  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Quality Engineer",
    company_name: "Stellantis",
    icon: freelance, // Replace with any icon you like
    iconBg: "#0188E3",
    date: "July 2023 - Dec 2024",
    points: [
      "Ensures every gearbox component (gears, shafts, bearings, etc.) meets dimensional accuracy and tolerance using instruments like CMM, micrometers, and surface testers.",
      "Monitors production processes to reduce defects and applies techniques like Root Cause Analysis, FMEA, and Six Sigma to improve quality consistency.",
      "Evaluates raw materials and supplier parts to ensure they meet company and automotive standards",
      "Prepares inspection reports, maintains quality records, and ensures adherence to industry and customer-specific quality standards.",
    ],
  },
  {
    title: "Internship Trainee",
    company_name: "J-Spriders",
    icon: sheryians, // Or institute logo
    iconBg: "#ffff",
    date: "Jan 2025 - July 2025",
    points: [
      "Assists in building responsive and user-friendly web pages using HTML, CSS, and JavaScript.",
      "Works with React.js or similar frameworks to develop interactive UI components and improve user experience.",
      "Collaborates with design and backend teams, fixes UI bugs, and ensures smooth integration of APIs.",
      "Focuses on optimizing website speed, layout consistency, and cross-browser compatibility.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Cloathing E-com Website",
    description:
      "The E-Commerce Application is an online platform designed to simulate a shopping experience where users can sign up, log in, browse products, filter through categories, and complete purchases via a payment gateway. This web application demonstrates a practical implementation of JavaScript, HTML, CSS, and LocalStorage for front-end and logic handling",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JAVA SCRIPT",
        color: "pink-text-gradient",
      },
    ],
    image: macbookpro,
    source_code_link: "",
    live_website_link: "",
  },
  {
    name: "COFFEE WEB",
    description:
      "A modern and responsive Coffee Shop Web Page built using React.js, designed to showcase coffee products, menu items, and special offers with an elegant UI. To provide users with a visually appealing and user-friendly experience to explore and learn more about different coffee varieties and shop services.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "multi-page",
        color: "green-text-gradient",
      },
    ],
    image: falverra,
    source_code_link: "",
    live_website_link: "",
  },
  {
    name: "Flip-Zone",
    description:
      "FlipZone is a full-stack E-commerce web application developed using Spring Boot, designed to provide users with a smooth online shopping experience similar to Flipkart or Amazon.FlipZone is a full-stack E-commerce web application developed using Spring Boot, designed to provide users with a smooth online shopping experience similar to Flipkart or Amazon.",
    tags: [
      {
        name: "Java",
        color: "blue-text-gradient",
      },
      {
        name: "Spring boot",
        color: "green-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    // github link ⬇️
    source_code_link: "",
    // project link ⬇️
    live_website_link: "",
  },
];

export { services, technologies, experiences, testimonials, projects };
