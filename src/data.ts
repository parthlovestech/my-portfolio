export const profile = {
  name: "Parth Thapa Chhetri",
  nepaliName: "पार्थ",
  email: "pthapa29@colby.edu",
  github: "https://github.com/parthlovestech",
  linkedin: "https://www.linkedin.com/in/parth-thapa-chhetri/",
  university: "Colby College",
  graduation: "2029",
};

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  overview: string;
  contributions: string[];
  tools: string[];
  featured: boolean;
  github?: string;
  website?: string;
}

export const projects: Project[] = [
  {
    slug: "gis",
    title: "GIS & Remote Sensing",
    category: "Environmental studies",
    year: "2026",
    image: "projects/gis.jpg",
    description:
      "Coursework involving satellite imagery, spatial data, and environmental analysis.",
    overview:
      "I started working with GIS and remote sensing through my coursework at Colby. It has been one of my favorite ways to apply my background in computing to environmental questions.",
    contributions: [
      "Worked with satellite imagery and spatial datasets.",
      "Explored methods for processing and visualizing geographical data.",
      "Used computational tools in environmental studies coursework.",
    ],
    tools: [
      "Python",
      "GIS",
      "GeoPandas",
      "Remote sensing",
      "LiDAR",
    ],
    featured: true,
  },
  {
    slug: "lokala",
    title: "Lokala",
    category: "Mobile development",
    year: "2026",
    image: "projects/lokala.jpg",
    description:
      "A mobile app helping college students discover local businesses and discounts.",
    overview:
      "I've been working on Lokala as a full-stack mobile developer. The app makes it easier for students to find local businesses and access student discounts.",
    contributions: [
      "Developed features for the cross-platform mobile app.",
      "Worked on map integration and location-based discovery.",
      "Implemented QR-based visit functionality.",
      "Contributed to backend and payment integrations.",
    ],
    tools: [
      "React Native",
      "TypeScript",
      "Supabase",
      "Stripe",
    ],
    featured: true,
  },
  {
    slug: "nepal-stem",
    title: "Nepal STEM Alliance",
    category: "Technology & education",
    year: "2025",
    image: "projects/nepal-stem.webp",
    description:
      "Web development for an organization supporting STEM education in Nepal.",
    overview:
      "I worked on a web platform for Nepal STEM Alliance, including tools that support the organization's partner schools and their daily operations.",
    contributions: [
      "Developed web applications for partner schools.",
      "Built dashboards and administrative tools.",
      "Helped streamline repetitive administrative tasks.",
    ],
    tools: [
      "JavaScript",
      "Web development",
      "Databases",
    ],
    github: "https://www.nepalstemalliance.edu.np/",
    featured: false,
  },
  {
    slug: "khumbu",
    title: "Khumbu Climbing Centre",
    category: "Web development",
    year: "2025",
    image: "projects/khumbu.webp",
    description:
      "A digital learning platform for climbing education and training in Nepal.",
    overview:
      "I've worked on a learning platform for Khumbu Climbing Centre, bringing climbing education and training materials into an online format.",
    contributions: [
      "Developed features for the learning platform.",
      "Worked with structured training modules.",
    ],
    tools: [
      "Web development",
      "Full-stack development",
    ],
    github: "https://github.com/parthlovestech/Khumbu",
    featured: false,
  },
  {
    slug: "ipv4",
    title: "IPv4 Subnet Calculator",
    category: "Computer networks",
    year: "2026",
    image: "",
    description:
      "A utility for calculating IPv4 subnet information.",
    overview:
      "A small project from my computer networks coursework focused on IPv4 addressing and subnet calculations.",
    contributions: [
      "Implemented IPv4 subnet calculations.",
      "Worked with network and host address ranges.",
    ],
    tools: ["Computer networking"],
    github:
      "https://github.com/parthlovestech/ipv4-subnet-calculator",
    featured: false,
  },
  {
    slug: "pca",
    title: "Principal Component Analysis",
    category: "Data science",
    year: "2026",
    image: "projects/pca.png",
    description:
      "Reducing the dimensionality of datasets while preserving as much information as possible.",
    overview:
      "I implemented Principal Component Analysis as part of my data analysis and visualization coursework at Colby. I explored how high-dimensional datasets could be represented using fewer components and how much information is lost in the process.",
    contributions: [
      "Implemented PCA using eigenvalues and eigenvectors.",
      "Analyzed the proportion of variance explained by principal components.",
      "Projected high-dimensional data into lower-dimensional spaces.",
      "Reconstructed data from its reduced representation.",
    ],
    tools: [
      "Python",
      "NumPy",
      "Matplotlib",
      "Linear algebra",
    ],
    featured: true,
  },
  {
    slug: "network-latency",
    title: "Network Protocol Latency",
    category: "Computer networks",
    year: "2026",
    image: "",
    description:
      "Experimental comparison of latency across different network protocols.",
    overview:
      "I benchmarked UDP, TCP, HTTP, HTTPS, and persistent TCP connections to better understand how network protocols affect communication latency.",
    contributions: [
      "Measured latency across multiple network protocols.",
      "Investigated connection establishment overhead.",
      "Examined the effects of TLS encryption.",
      "Compared persistent and non-persistent connections.",
    ],
    tools: [
      "Python",
      "Node.js",
      "TCP/IP",
      "HTTP",
      "UDP",
    ],
    github:
      "https://github.com/parthlovestech/network-protocol-latency",
    featured: false,
  },
  {
    slug: "monte-carlo",
    title: "Monte Carlo Simulation",
    category: "Computational modeling",
    year: "",
    image: "",
    description:
      "Using repeated simulations to study probability and variance in Blackjack.",
    overview:
      "I developed a Java-based simulation to investigate the mathematical probabilities and statistical behavior of Blackjack.",
    contributions: [
      "Modeled Blackjack using object-oriented programming.",
      "Ran repeated simulations to study statistical outcomes.",
      "Investigated probability, variance, and house edge.",
    ],
    tools: [
      "Java",
      "Probability",
      "Statistics",
      "Monte Carlo methods",
    ],
    github:
      "https://github.com/parthlovestech/Monte-Carlo-Simulation",
    featured: false,
  },
  {
    slug: "minecraft-agent",
    title: "Minecraft AI Agent",
    category: "Artificial intelligence",
    year: "",
    image: "",
    description:
      "A Minecraft bot that interprets natural language commands using a local language model.",
    overview:
      "I built a Minecraft bot that connects a local language model to an agent capable of performing actions inside the game.",
    contributions: [
      "Integrated a local language model.",
      "Interpreted natural language instructions.",
      "Connected model responses to in-game actions.",
    ],
    tools: [
      "JavaScript",
      "Node.js",
      "Mineflayer",
      "LM Studio",
    ],
    github:
      "https://github.com/parthlovestech/mc-agent",
    featured: false,
  },
  {
    slug: "soundcite",
    title: "SoundCite",
    category: "Personal project",
    year: "",
    image: "",
    description: "",
    overview: "",
    contributions: [],
    tools: [],
    github:"https://github.com/dnwaokoro/DAVIS",
    featured: false,
  },
];

export const experience = [
  {
    organization: "Lokala",
    role: "Full Stack Mobile Developer",
    date: "2026 — Present",
    logo: "logos/lokala.jpg",
  },
  {
    organization: "Khumbu Climbing Centre",
    role: "Full Stack Developer",
    date: "2025 — Present",
    logo: "logos/khumbu.png",
  },
  {
    organization: "Nepal STEM Alliance",
    role: "Full Stack Developer",
    date: "2024 — 2025",
    logo: "logos/nepal-stem.webp",
  },
];

export const photos = [
  {
    image: "photos/nepal.webp",
    location: "Nepal",
  },
  {
    image: "photos/cadillac.jpg",
    location: "Cadillac Mountain, Maine",
  },
  {
    image: "photos/colby.jpg",
    location: "Waterville, Maine",
  },
];