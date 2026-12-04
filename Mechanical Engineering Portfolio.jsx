import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu,
  Cog,
  Compass,
  Layers,
  Terminal,
  Code2,
  FileText,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ChevronRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Wrench,
  Ruler,
  Box,
  BarChart3,
  Lightbulb,
  CheckCircle2,
  Copy,
  Check,
  X,
  Menu,
  ArrowUp,
  Send,
  Sparkles,
  Sliders,
  ShieldCheck,
  Users,
  Calendar,
  Printer,
  Eye
} from 'lucide-react';

// ============================================================================
// 1. CENTRALIZED PORTFOLIO DATA CONFIGURATION
// Edit these arrays/objects to easily customize or add new skills, projects,
// certifications, and experiences in the future.
// ============================================================================

const PROFILE_CONFIG = {
  name: "[Your Name]",
  monogram: "ME // 01",
  title: "Mechanical Engineering Student | Engineering Enthusiast | Future Innovator",
  statusBadge: "OPEN TO INTERNSHIPS & R&D COLLABORATIONS",
  heroIntro:
    "Passionate about decoding how complex machines work and transforming theoretical mechanics into functional, precision-engineered prototypes. Focused on CAD/CAM design, robotics, modern manufacturing, and emerging automation technologies.",
  email: "your.email@example.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
  location: "[Your City, Country]",
  tagline: "Engineering precision systems where mechanics, design, and intelligent automation converge.",
  // Replace with your actual portrait URL when ready; falls back to high-tech engineering portrait frame
  profileImageUrl: ""
};

const ABOUT_DATA = {
  summary: [
    "I am an undergraduate Mechanical Engineering student driven by a deep curiosity for how physical mechanisms, thermodynamic systems, and automated machines operate in the real world. From sketching orthographic projections on paper to building parametric 3D assemblies, I enjoy every stage of the product realization lifecycle.",
    "My technical interests bridge traditional mechanical design—such as kinematics, manufacturing processes, and structural analysis—with modern computational tools including Python, C programming, and robotics control. I actively seek hands-on projects, workshops, and collaborative engineering challenges that push my problem-solving abilities.",
    "My long-term goal is to become an innovative mechanical design and robotics engineer capable of developing sustainable, high-efficiency electromechanical systems that solve real industrial and societal challenges."
  ],
  pillars: [
    {
      code: "MOD.01",
      title: "Mechanical Systems & Kinematics",
      description: "Analyzing force transmission, gear trains, linkages, and energy conversion to build reliable mechanical assemblies.",
      icon: Cog,
      accent: "cyan"
    },
    {
      code: "MOD.02",
      title: "CAD Modelling & Engineering Drawing",
      description: "Creating parametric 3D solid models, sheet-metal parts, assemblies, and GD&T-compliant 2D manufacturing drawings.",
      icon: Compass,
      accent: "orange"
    },
    {
      code: "MOD.03",
      title: "Robotics & Automation",
      description: "Integrating actuators, sensors, and microcontroller logic to design responsive mechatronic and robotic prototypes.",
      icon: Cpu,
      accent: "cyan"
    },
    {
      code: "MOD.04",
      title: "Computational Problem Solving",
      description: "Applying C, Python, and structured data analysis to automate engineering calculations and optimize component parameters.",
      icon: Terminal,
      accent: "orange"
    }
  ]
};

const EDUCATION_DATA = [
  {
    id: "edu-1",
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Mechanical Engineering",
    institution: "[College Name]",
    duration: "[Starting Year – Present]",
    status: "Pursuing",
    highlights:
      "Focusing on core mechanical design, manufacturing science, thermal engineering, and interdisciplinary robotics initiatives. Active participant in technical society workshops and CAD design sprints.",
    coursework: [
      "Engineering Mechanics",
      "Thermodynamics",
      "Fluid Mechanics",
      "Strength of Materials",
      "Kinematics of Machinery",
      "Machine Design",
      "Manufacturing Processes",
      "Engineering Drawing & CAD",
      "Material Science",
      "Mechatronics & Control"
    ],
    academicInterests: [
      "Computer-Aided Design & Product Development",
      "Industrial Robotics & Mechatronic Systems",
      "Additive Manufacturing & Rapid Prototyping",
      "Sustainable Energy & Thermal Systems"
    ]
  }
];

// Easy-to-extend Skills Array (Only includes the exact skills requested)
const SKILLS_DATA = [
  {
    name: "AutoCAD",
    category: "CAD & Design",
    level: 90,
    tag: "2D Drafting & Layouts",
    description: "Orthographic projections, sectional views, isometric drawings, and precision dimensioning.",
    icon: Ruler,
    accent: "cyan"
  },
  {
    name: "SolidWorks",
    category: "CAD & Design",
    level: 88,
    tag: "3D Parametric CAD",
    description: "Part modelling, multi-component assemblies, motion studies, and bill of materials (BOM).",
    icon: Box,
    accent: "orange"
  },
  {
    name: "CATIA",
    category: "CAD & Design",
    level: 80,
    tag: "Surface & Solid Design",
    description: "Sketcher, Part Design, Wireframe & Surface generation, and Assembly Design workbenches.",
    icon: Layers,
    accent: "cyan"
  },
  {
    name: "Engineering Drawing",
    category: "Core Engineering",
    level: 92,
    tag: "Technical Standards",
    description: "First & third angle projections, tolerances, fits, surface finish symbols, and blueprint reading.",
    icon: Compass,
    accent: "orange"
  },
  {
    name: "3D Modelling",
    category: "CAD & Design",
    level: 89,
    tag: "Prototyping & Visualization",
    description: "Design for Manufacturing (DFM), STL mesh preparation for 3D printing, and exploded views.",
    icon: Cog,
    accent: "cyan"
  },
  {
    name: "C Programming",
    category: "Programming & Data",
    level: 82,
    tag: "Embedded & Algorithms",
    description: "Structured programming, pointers, memory logic, and microcontroller firmware foundations.",
    icon: Code2,
    accent: "orange"
  },
  {
    name: "Python",
    category: "Programming & Data",
    level: 85,
    tag: "Scripting & Automation",
    description: "Engineering formula automation, numerical scripting, and clean modular problem solving.",
    icon: Terminal,
    accent: "cyan"
  },
  {
    name: "HTML & CSS",
    category: "Programming & Data",
    level: 78,
    tag: "Web Documentation",
    description: "Responsive technical documentation interfaces, clean semantic structure, and modern styling.",
    icon: FileText,
    accent: "orange"
  },
  {
    name: "Problem Solving",
    category: "Core Engineering",
    level: 91,
    tag: "Analytical Thinking",
    description: "Root-cause analysis, first-principles mechanical breakdown, and iterative design optimization.",
    icon: Lightbulb,
    accent: "cyan"
  },
  {
    name: "Basic Data Analysis",
    category: "Programming & Data",
    level: 80,
    tag: "Experimental Metrics",
    description: "Lab test data structuring, trend visualization, error calculation, and performance comparison.",
    icon: BarChart3,
    accent: "orange"
  }
];

const PROJECT_CATEGORIES = [
  "All",
  "CAD Modelling",
  "Mechanical Design",
  "Robotics",
  "Engineering Mini Projects",
  "Programming"
];

const PROJECTS_DATA = [
  {
    id: "proj-cad-1",
    code: "PRJ-01 // CAD",
    title: "Parametric Radial Piston Engine Assembly",
    category: "CAD Modelling",
    shortDesc:
      "Complete 3D solid assembly of a 5-cylinder radial engine featuring master-slave connecting rods, crankshaft kinematics, and exploded manufacturing drawings.",
    fullDesc:
      "Designed a multi-part 5-cylinder radial engine assembly in SolidWorks and CATIA with parametric constraints. Verified interference-free rotation across a full 720-degree thermodynamic cycle and generated complete 2D orthographic assembly sheets in AutoCAD.",
    technologies: ["SolidWorks", "CATIA", "AutoCAD", "Engineering Drawing", "3D Modelling"],
    specs: [
      { label: "Total Components", value: "42 Unique Parts" },
      { label: "Motion Check", value: "Zero Collision @ 360°" },
      { label: "Drawing Standard", value: "ISO / ASME Y14.5" }
    ],
    schematicType: "radial-engine",
    githubUrl: "https://github.com/yourusername/radial-engine-cad",
    liveUrl: "#projects"
  },
  {
    id: "proj-mech-1",
    code: "PRJ-02 // MECH",
    title: "Two-Stage Helical Gearbox & Shaft Stress Design",
    category: "Mechanical Design",
    shortDesc:
      "Mechanical power transmission gearbox engineered for compact torque multiplication, complete with shaft deflection verification and bearing selection.",
    fullDesc:
      "Calculated module, pitch circle diameters, face width, and Lewis bending stress for a two-stage speed reduction gearbox. Modelled the housing ribs for vibration damping and drafted detailed manufacturing tolerances for shafts and keyways.",
    technologies: ["SolidWorks", "AutoCAD", "Engineering Drawing", "Problem Solving"],
    specs: [
      { label: "Reduction Ratio", value: "12.5 : 1" },
      { label: "Design Factor of Safety", value: "2.4 (Bending & Wear)" },
      { label: "Housing Material", value: "Cast Aluminum AlSi10Mg" }
    ],
    schematicType: "gearbox",
    githubUrl: "https://github.com/yourusername/helical-gearbox-design",
    liveUrl: "#projects"
  },
  {
    id: "proj-rob-1",
    code: "PRJ-03 // ROBO",
    title: "4-DOF Articulated Pick-and-Place Robotic Arm",
    category: "Robotics",
    shortDesc:
      "Desktop 4-degree-of-freedom robotic manipulator with custom 3D-printed linkage arms, parallel-jaw gripper, and C-based inverse kinematics control.",
    fullDesc:
      "Engineered lightweight structural links optimized for desktop 3D printing, paired with high-torque servo actuators and a compliant parallel gripper. Programmed smooth trajectory interpolation in C to execute repeatable pick-and-place cycles.",
    technologies: ["3D Modelling", "SolidWorks", "C Programming", "Problem Solving"],
    specs: [
      { label: "Degrees of Freedom", value: "4-DOF + Gripper" },
      { label: "Max Reach Radius", value: "340 mm" },
      { label: "Repeatability", value: "±1.5 mm" }
    ],
    schematicType: "robotic-arm",
    githubUrl: "https://github.com/yourusername/4dof-robotic-arm",
    liveUrl: "#projects"
  },
  {
    id: "proj-mini-1",
    code: "PRJ-04 // MINI",
    title: "Solar-Assisted Thermoelectric Cooling Box",
    category: "Engineering Mini Projects",
    shortDesc:
      "Portable solid-state cooling prototype utilizing Peltier modules, finned aluminum heat sinks, and forced convection airflow optimization.",
    fullDesc:
      "Built an insulated portable chamber cooled via dual TEC1-12706 Peltier modules. Conducted experimental temperature-drop trials over time and analyzed thermal dissipation efficiency across different heat sink fin geometries.",
    technologies: ["Engineering Drawing", "3D Modelling", "Basic Data Analysis", "Problem Solving"],
    specs: [
      { label: "Delta-T Achieved", value: "16.5°C Below Ambient" },
      { label: "Power Input", value: "12V DC / 60W Peak" },
      { label: "Insulation", value: "30mm PU Foam Core" }
    ],
    schematicType: "thermal-unit",
    githubUrl: "https://github.com/yourusername/thermoelectric-cooler",
    liveUrl: "#projects"
  },
  {
    id: "proj-prog-1",
    code: "PRJ-05 // CODE",
    title: "Beam Deflection & Stress Calculator Suite",
    category: "Programming",
    shortDesc:
      "Python & C engineering utility that computes shear force, bending moment distributions, and maximum deflection for simply supported and cantilever beams.",
    fullDesc:
      "Developed a command-line and CSV-exporting computational tool in Python and C to automate repetitive Strength of Materials calculations. Accepts point loads, distributed loads, and standard cross-section geometries to output tabular stress profiles.",
    technologies: ["Python", "C Programming", "Basic Data Analysis", "HTML & CSS"],
    specs: [
      { label: "Supported Load Cases", value: "Point, UDL, UVL" },
      { label: "Output Formats", value: "CLI Table & CSV Data" },
      { label: "Execution Speed", value: "< 15 ms per Beam Profile" }
    ],
    schematicType: "beam-analysis",
    githubUrl: "https://github.com/yourusername/beam-stress-solver",
    liveUrl: "#projects"
  }
];

const CREDENTIALS_DATA = [
  {
    type: "Technical Certification",
    title: "CAD & 3D Part Modelling Certification",
    issuer: "Authorized CAD Training Institute / Autodesk / Dassault",
    date: "2025",
    credentialId: "CERT-CAD-8841",
    description: "Validated proficiency in parametric part design, complex assemblies, and engineering drafting standards.",
    accent: "cyan"
  },
  {
    type: "Online Course",
    title: "Programming for Engineers: Python & C Foundations",
    issuer: "NPTEL / Coursera Technical Track",
    date: "2025",
    credentialId: "NPTEL-ME-402",
    description: "Completed coursework on algorithmic problem solving, numerical methods, and engineering data processing.",
    accent: "orange"
  },
  {
    type: "Workshop",
    title: "Hands-On Robotics, Actuators & 3D Printing Workshop",
    issuer: "Department of Mechanical Engineering & Robotics Society",
    date: "2024",
    credentialId: "WS-ROBO-24",
    description: "Built and calibrated a microcontroller-driven mechanical gripper and sliced functional PLA prototypes.",
    accent: "cyan"
  },
  {
    type: "Technical Competition",
    title: "National CAD Design & Rapid Prototyping Challenge",
    issuer: "Inter-Collegiate TechFest",
    date: "2025",
    credentialId: "FINALIST // TOP 5",
    description: "Designed an optimized lightweight drone chassis bracket under strict weight and load constraints within 3 hours.",
    accent: "orange"
  },
  {
    type: "College Achievement",
    title: "Best Hardware Mini-Project Exhibit Recognition",
    issuer: "[College Name] Annual Engineering Expo",
    date: "2024",
    credentialId: "EXPO-MERIT-01",
    description: "Recognized for practical fabrication quality, clear engineering drawings, and experimental data documentation.",
    accent: "cyan"
  },
  {
    type: "Academic Accomplishment",
    title: "Merit Standing in Engineering Graphics & Machine Design",
    issuer: "Department of Mechanical Engineering",
    date: "2024 – 2025",
    credentialId: "ACADEMIC HONORS",
    description: "Achieved top-decile grades in Engineering Drawing, Kinematics of Machinery, and Strength of Materials.",
    accent: "orange"
  }
];

const EXPERIENCE_DATA = [
  {
    role: "Mechanical Design & Manufacturing Intern (Placeholder)",
    organization: "[Industry / Workshop / Lab Name]",
    period: "Summer 2025",
    category: "Internship",
    points: [
      "Assisted senior engineers in reviewing 2D AutoCAD component drawings and updating 3D SolidWorks sub-assemblies.",
      "Observed CNC machining, tolerance inspection workflows, and shop-floor quality assurance procedures.",
      "Compiled basic dimensional inspection logs and test observations using structured data sheets."
    ]
  },
  {
    role: "CAD & Design Team Member",
    organization: "SAE / Robotics & Innovation Club — [College Name]",
    period: "2024 – Present",
    category: "Technical Club",
    points: [
      "Collaborated with a cross-functional student engineering team to model structural mounts, gear housings, and sensor brackets.",
      "Conducted peer CAD walkthroughs to check part clearances, fastener accessibility, and manufacturability.",
      "Mentored junior students in basic 2D drafting and 3D modelling fundamentals."
    ]
  },
  {
    role: "Technical Event Coordinator & Volunteer",
    organization: "Annual Mechanical Engineering Symposium",
    period: "2024 – 2025",
    category: "Volunteering & Teamwork",
    points: [
      "Organized CAD modelling sprints and hardware troubleshooting booths for 120+ student participants.",
      "Coordinated logistics, judging rubrics, and lab equipment safety protocols with faculty advisors."
    ]
  }
];

// ============================================================================
// 2. REUSABLE UI & ENGINEERING VISUALIZATION COMPONENTS
// ============================================================================

/**
 * Custom Scroll-Reveal Wrapper using IntersectionObserver
 */
const RevealSection = ({ children, className = "", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Engineering Section Header with Blueprint Telemetry Tag
 */
const SectionHeading = ({ code, title, subtitle, accent = "cyan" }) => {
  const accentText = accent === "orange" ? "text-[#F97316]" : "text-[#38BDF8]";
  const accentBorder = accent === "orange" ? "border-[#F97316]/30 bg-[#F97316]/10" : "border-[#38BDF8]/30 bg-[#38BDF8]/10";

  return (
    <div className="mb-12">
      <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded border text-xs font-mono tracking-widest uppercase mb-3 select-none backdrop-blur-sm bg-[#11131A]/80 border-slate-800">
        <span className={`w-2 h-2 rounded-full animate-pulse ${accent === "orange" ? "bg-[#F97316]" : "bg-[#38BDF8]"}`} />
        <span className={accentText}>{code}</span>
        <span className="text-slate-600">|</span>
        <span className="text-slate-400">SYS.SPEC</span>
      </div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-slate-400 max-w-2xl text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded border text-[11px] font-mono ${accentBorder} ${accentText}`}>
          <span>TOL: ±0.005mm</span>
          <span>//</span>
          <span>REV.2026</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Animated Mechanical Kinematics & CAD Blueprint SVG Backdrop for Hero
 */
const HeroMechanicalBackdrop = () => {
  // Helper to generate SVG gear teeth path
  const createGearPath = (cx, cy, outerR, innerR, teeth) => {
    let path = "";
    const angleStep = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a1 = i * angleStep;
      const a2 = a1 + angleStep * 0.22;
      const a3 = a1 + angleStep * 0.48;
      const a4 = a1 + angleStep * 0.7;

      const x1 = cx + innerR * Math.cos(a1);
      const y1 = cy + innerR * Math.sin(a1);
      const x2 = cx + outerR * Math.cos(a2);
      const y2 = cy + outerR * Math.sin(a2);
      const x3 = cx + outerR * Math.cos(a3);
      const y3 = cy + outerR * Math.sin(a3);
      const x4 = cx + innerR * Math.cos(a4);
      const y4 = cy + innerR * Math.sin(a4);

      path += i === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)} ` : `L ${x1.toFixed(1)} ${y1.toFixed(1)} `;
      path += `L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x4.toFixed(1)} ${y4.toFixed(1)} `;
    }
    path += "Z";
    return path;
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Radial ambient glow */}
      <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#38BDF8]/10 blur-[120px]" />
      <div className="absolute top-1/2 -left-32 w-[420px] h-[420px] rounded-full bg-[#F97316]/8 blur-[120px]" />

      {/* Animated CAD Wireframe & Gear Train SVG */}
      <svg
        className="w-full h-full opacity-[0.22]"
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="tech-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#38BDF8" strokeWidth="0.4" strokeOpacity="0.35" />
            <circle cx="0" cy="0" r="1" fill="#38BDF8" fillOpacity="0.5" />
          </pattern>
        </defs>

        <rect width="1440" height="800" fill="url(#tech-grid)" />

        {/* Technical Dimension Lines */}
        <g stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="6 6">
          <line x1="80" y1="110" x2="1360" y2="110" />
          <line x1="80" y1="710" x2="1360" y2="710" />
          <line x1="1120" y1="40" x2="1120" y2="760" />
        </g>

        {/* Primary Interlocking Gear Assembly (Right Side) */}
        <g className="origin-[1120px_380px] animate-[spin_42s_linear_infinite]">
          <path
            d={createGearPath(1120, 380, 175, 152, 24)}
            stroke="#38BDF8"
            strokeWidth="1.5"
            fill="#38BDF8"
            fillOpacity="0.03"
          />
          <circle cx="1120" cy="380" r="126" stroke="#38BDF8" strokeWidth="1" strokeDasharray="8 4" />
          <circle cx="1120" cy="380" r="52" stroke="#F97316" strokeWidth="1.4" />
          <circle cx="1120" cy="380" r="22" stroke="#38BDF8" strokeWidth="1.2" />
          {/* Gear Spokes */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="1120"
              y1="328"
              x2="1120"
              y2="254"
              stroke="#38BDF8"
              strokeWidth="1.2"
              transform={`rotate(${deg} 1120 380)`}
            />
          ))}
        </g>

        {/* Secondary Meshing Pinion Gear */}
        <g className="origin-[912px_278px] animate-[spin_21s_linear_infinite_reverse]">
          <path
            d={createGearPath(912, 278, 86, 70, 12)}
            stroke="#F97316"
            strokeWidth="1.4"
            fill="#F97316"
            fillOpacity="0.04"
          />
          <circle cx="912" cy="278" r="46" stroke="#F97316" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="912" cy="278" r="16" stroke="#38BDF8" strokeWidth="1.2" />
        </g>

        {/* Outer Orbital Telemetry Ring */}
        <circle
          cx="1120"
          cy="380"
          r="245"
          stroke="#38BDF8"
          strokeWidth="0.9"
          strokeDasharray="16 10 3 10"
          opacity="0.6"
        />
        <circle
          cx="1120"
          cy="380"
          r="295"
          stroke="#F97316"
          strokeWidth="0.7"
          strokeDasharray="2 12"
          opacity="0.5"
        />

        {/* Isometric Cube / CAD Coordinate Triad (Bottom Left) */}
        <g transform="translate(130, 560)" stroke="#38BDF8" strokeWidth="1.1" opacity="0.65">
          <polygon points="50,0 100,28 100,84 50,112 0,84 0,28" fill="none" />
          <polyline points="0,28 50,56 100,28" fill="none" />
          <line x1="50" y1="56" x2="50" y2="112" />
          <line x1="50" y1="56" x2="128" y2="12" stroke="#F97316" strokeDasharray="3 3" />
          <text x="132" y="14" fill="#F97316" fontSize="10" fontFamily="monospace">X-AXIS</text>
          <text x="44" y="-8" fill="#38BDF8" fontSize="10" fontFamily="monospace">Z-AXIS</text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Technical Blueprint SVG Illustrations for Project Cards (Zero broken images, ultra-crisp CAD aesthetic)
 */
const ProjectSchematicPreview = ({ type }) => {
  switch (type) {
    case "radial-engine":
      return (
        <svg viewBox="0 0 400 210" className="w-full h-full bg-[#0B0D13]">
          <g stroke="#38BDF8" strokeWidth="1.2" fill="none" opacity="0.85">
            <circle cx="200" cy="105" r="76" strokeDasharray="5 4" strokeOpacity="0.45" />
            <circle cx="200" cy="105" r="34" stroke="#F97316" strokeWidth="1.6" />
            <circle cx="200" cy="105" r="14" fill="#38BDF8" fillOpacity="0.15" />
            {[0, 72, 144, 216, 288].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 200 105)`}>
                <rect x="184" y="22" width="32" height="44" rx="3" stroke="#38BDF8" fill="#11131A" />
                <line x1="184" y1="30" x2="216" y2="30" stroke="#F97316" />
                <line x1="184" y1="36" x2="216" y2="36" stroke="#F97316" />
                <line x1="200" y1="66" x2="200" y2="91" strokeWidth="2" />
              </g>
            ))}
          </g>
          <text x="14" y="22" fill="#38BDF8" fontSize="9" fontFamily="monospace">CAD_ASM // 5-CYL RADIAL</text>
          <text x="295" y="196" fill="#F97316" fontSize="9" fontFamily="monospace">SCALE 1:2.5</text>
        </svg>
      );
    case "gearbox":
      return (
        <svg viewBox="0 0 400 210" className="w-full h-full bg-[#0B0D13]">
          <g stroke="#38BDF8" strokeWidth="1.2" fill="none">
            {/* Gearbox Housing */}
            <rect x="75" y="32" width="250" height="146" rx="8" strokeOpacity="0.5" strokeDasharray="6 3" />
            {/* Input & Output Shafts */}
            <line x1="40" y1="82" x2="220" y2="82" stroke="#F97316" strokeWidth="2" />
            <line x1="175" y1="132" x2="360" y2="132" stroke="#38BDF8" strokeWidth="2" />
            {/* Gears Cross-Section */}
            <rect x="120" y="56" width="22" height="52" rx="2" fill="#38BDF8" fillOpacity="0.15" />
            <rect x="120" y="108" width="22" height="48" rx="2" fill="#F97316" fillOpacity="0.15" stroke="#F97316" />
            <rect x="235" y="64" width="24" height="36" rx="2" fill="#F97316" fillOpacity="0.15" stroke="#F97316" />
            <rect x="235" y="100" width="24" height="64" rx="2" fill="#38BDF8" fillOpacity="0.15" />
          </g>
          <text x="14" y="22" fill="#38BDF8" fontSize="9" fontFamily="monospace">SECTION A-A // HELICAL DRIVE</text>
          <text x="295" y="196" fill="#F97316" fontSize="9" fontFamily="monospace">RATIO 12.5:1</text>
        </svg>
      );
    case "robotic-arm":
      return (
        <svg viewBox="0 0 400 210" className="w-full h-full bg-[#0B0D13]">
          <g stroke="#38BDF8" strokeWidth="1.5" fill="none">
            {/* Base */}
            <rect x="95" y="164" width="80" height="18" rx="3" fill="#11131A" />
            <rect x="115" y="146" width="40" height="18" rx="2" stroke="#F97316" />
            {/* Link 1 */}
            <line x1="135" y1="146" x2="195" y2="68" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.3" />
            <line x1="135" y1="146" x2="195" y2="68" stroke="#38BDF8" strokeWidth="2" />
            {/* Link 2 */}
            <line x1="195" y1="68" x2="285" y2="94" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.3" />
            <line x1="195" y1="68" x2="285" y2="94" stroke="#F97316" strokeWidth="2" />
            {/* Joints */}
            <circle cx="135" cy="146" r="7" fill="#0B0D13" stroke="#F97316" />
            <circle cx="195" cy="68" r="7" fill="#0B0D13" stroke="#38BDF8" />
            <circle cx="285" cy="94" r="6" fill="#0B0D13" stroke="#F97316" />
            {/* Parallel Gripper */}
            <polyline points="291,86 314,86 314,80" stroke="#38BDF8" />
            <polyline points="291,102 314,102 314,108" stroke="#38BDF8" />
            {/* Workspace Arc */}
            <path d="M 135 30 A 150 150 0 0 1 325 145" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="4 4" />
          </g>
          <text x="14" y="22" fill="#38BDF8" fontSize="9" fontFamily="monospace">KINEMATICS // 4-DOF MANIPULATOR</text>
          <text x="295" y="196" fill="#F97316" fontSize="9" fontFamily="monospace">R_MAX: 340mm</text>
        </svg>
      );
    case "thermal-unit":
      return (
        <svg viewBox="0 0 400 210" className="w-full h-full bg-[#0B0D13]">
          <g stroke="#38BDF8" strokeWidth="1.2" fill="none">
            <rect x="105" y="46" width="190" height="118" rx="6" fill="#11131A" />
            <rect x="117" y="58" width="166" height="94" rx="3" strokeDasharray="3 3" strokeOpacity="0.6" />
            {/* Peltier & Fins */}
            <rect x="165" y="34" width="70" height="12" fill="#F97316" fillOpacity="0.25" stroke="#F97316" />
            {[170, 180, 190, 200, 210, 220, 230].map((x) => (
              <line key={x} x1={x} y1="22" x2={x} y2="34" stroke="#38BDF8" />
            ))}
            {/* Airflow Waves */}
            <path d="M 145 95 Q 170 85 195 95 T 245 95" stroke="#38BDF8" />
            <path d="M 145 115 Q 170 105 195 115 T 245 115" stroke="#38BDF8" />
          </g>
          <text x="14" y="22" fill="#38BDF8" fontSize="9" fontFamily="monospace">THERMAL // TEC-12706 CHAMBER</text>
          <text x="295" y="196" fill="#F97316" fontSize="9" fontFamily="monospace">ΔT: -16.5°C</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 210" className="w-full h-full bg-[#0B0D13]">
          <g stroke="#38BDF8" strokeWidth="1.2" fill="none">
            {/* Beam & Supports */}
            <rect x="65" y="68" width="270" height="12" fill="#38BDF8" fillOpacity="0.15" />
            <polygon points="65,80 55,96 75,96" stroke="#F97316" />
            <polygon points="335,80 325,96 345,96" stroke="#F97316" />
            {/* Load Arrows */}
            {[110, 155, 200, 245, 290].map((x) => (
              <g key={x} stroke="#F97316">
                <line x1={x} y1="36" x2={x} y2="64" />
                <polyline points={`${x - 4},58 ${x},64 ${x + 4},58`} />
              </g>
            ))}
            {/* Bending Moment Curve */}
            <path d="M 65 130 Q 200 185 335 130" stroke="#38BDF8" strokeWidth="1.8" fill="#38BDF8" fillOpacity="0.08" />
            <line x1="65" y1="130" x2="335" y2="130" strokeOpacity="0.4" />
          </g>
          <text x="14" y="22" fill="#38BDF8" fontSize="9" fontFamily="monospace">SOLVER // SFD & BMD ENGINE</text>
          <text x="295" y="196" fill="#F97316" fontSize="9" fontFamily="monospace">PYTHON / C</text>
        </svg>
      );
  }
};

// ============================================================================
// 3. INTERACTIVE MODALS (PROJECT BLUEPRINT INSPECTOR & RESUME PREVIEW/PDF)
// ============================================================================

const ProjectDetailModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#11131A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Engineering Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#090A0F] border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-xs font-mono rounded bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30">
              {project.code}
            </span>
            <span className="text-xs font-mono text-slate-400">{project.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Schematic Preview */}
        <div className="h-52 border-b border-slate-800 relative">
          <ProjectSchematicPreview type={project.schematicType} />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
          <div>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              {project.fullDesc}
            </p>
          </div>

          {/* Engineering Specifications Grid */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Technical Specifications & Metrics
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#090A0F] border border-slate-800"
                >
                  <div className="text-[11px] font-mono text-slate-500 uppercase">{spec.label}</div>
                  <div className="mt-1 text-sm font-semibold text-[#38BDF8]">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Skills Applied */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Tools & Engineering Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono rounded-md bg-slate-800/80 text-slate-200 border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Repository / Files</span>
            </a>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#090A0F] text-sm font-semibold transition-colors"
            >
              <span>Close Blueprint</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#11131A] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#090A0F] border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#F97316]" />
            <span className="font-mono text-xs sm:text-sm text-white uppercase tracking-wider">
              CURRICULUM_VITAE // MECHANICAL_ENGINEERING.PDF
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F97316] hover:bg-[#F97316]/90 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clean Engineering Resume Document Preview */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-white text-slate-900 space-y-6 print:p-0">
          <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                {PROFILE_CONFIG.name}
              </h2>
              <p className="text-sm font-semibold text-sky-700 mt-1">
                {PROFILE_CONFIG.title}
              </p>
            </div>
            <div className="text-xs text-slate-600 sm:text-right space-y-0.5 font-mono">
              <div>{PROFILE_CONFIG.email}</div>
              <div>{PROFILE_CONFIG.location}</div>
              <div>github.com/yourusername</div>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Engineering Objective
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {PROFILE_CONFIG.heroIntro}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Education
            </h3>
            {EDUCATION_DATA.map((edu) => (
              <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between text-sm">
                <div>
                  <div className="font-bold text-slate-900">
                    {edu.degree} in {edu.branch}
                  </div>
                  <div className="text-slate-700">{edu.institution}</div>
                </div>
                <div className="font-mono text-xs text-slate-600 mt-1 sm:mt-0">{edu.duration}</div>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Technical Skills
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS_DATA.map((skill) => (
                <span
                  key={skill.name}
                  className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-800 rounded border border-slate-300"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          {/* Key Engineering Projects */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Selected Engineering Projects
            </h3>
            <div className="space-y-3">
              {PROJECTS_DATA.slice(0, 4).map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-900">{proj.title}</span>
                    <span className="text-[11px] font-mono text-slate-500">{proj.category}</span>
                  </div>
                  <p className="text-xs text-slate-700 mt-0.5">{proj.shortDesc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Activities */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Experience & Technical Activities
            </h3>
            <div className="space-y-2.5">
              {EXPERIENCE_DATA.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-900">
                      {exp.role} — <span className="font-normal text-slate-700">{exp.organization}</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{exp.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState("All");
  const [activeProjectCategory, setActiveProjectCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("idle"); // idle | submitting | sent

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Credentials", href: "#credentials" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ];

  const skillCategories = ["All", "CAD & Design", "Core Engineering", "Programming & Data"];

  const filteredSkills =
    activeSkillCategory === "All"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeSkillCategory);

  const filteredProjects =
    activeProjectCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeProjectCategory);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 650);
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-200 selection:bg-[#38BDF8]/30 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Subtle Global Blueprint Dot Matrix */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.18] z-0"
        style={{
          backgroundImage: "radial-gradient(#38BDF8 0.75px, transparent 0.75px)",
          backgroundSize: "28px 28px"
        }}
      />

      {/* ====================================================================
          1. STICKY PRECISION NAVIGATION BAR
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#090A0F]/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Monogram */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#11131A] border border-[#38BDF8]/40 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.15)] group-hover:border-[#F97316] transition-colors">
              <Cog className="w-5 h-5 text-[#38BDF8] group-hover:text-[#F97316] group-hover:rotate-90 transition-all duration-500" />
            </div>
            <div>
              <span className="block font-bold text-white tracking-tight text-base sm:text-lg leading-none">
                {PROFILE_CONFIG.name}
              </span>
              <span className="block font-mono text-[10px] text-[#38BDF8] tracking-widest mt-1">
                {PROFILE_CONFIG.monogram}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Quick Resume CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setResumeModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#11131A] hover:bg-slate-800 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-mono uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(56,189,248,0.1)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-[#11131A] border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Hamburger Only */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2.5 rounded-xl bg-[#11131A] border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#11131A] border-b border-slate-800 px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#38BDF8] text-[#090A0F] font-semibold text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          2. HERO SECTION
      ==================================================================== */}
      <section id="top" className="relative min-h-[90vh] flex items-center py-16 sm:py-24 border-b border-slate-800/80">
        <HeroMechanicalBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Engineering Introduction & CTAs */}
            <div className="lg:col-span-7 space-y-7">
              {/* Telemetry Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#11131A]/90 border border-[#38BDF8]/30 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F97316]" />
                </span>
                <span className="font-mono text-[11px] sm:text-xs tracking-wider text-slate-300">
                  {PROFILE_CONFIG.statusBadge}
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <p className="font-mono text-xs sm:text-sm text-[#38BDF8] tracking-widest uppercase">
                  // MECHANICAL SYSTEMS • CAD DESIGN • INNOVATION
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                  Hi, I&apos;m{" "}
                  <span className="bg-gradient-to-r from-[#38BDF8] via-sky-300 to-[#F97316] bg-clip-text text-transparent">
                    {PROFILE_CONFIG.name}
                  </span>
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-slate-200 pt-1">
                  {PROFILE_CONFIG.title}
                </p>
              </div>

              {/* Intro Copy */}
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
                {PROFILE_CONFIG.heroIntro}
              </p>

              {/* Two Primary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-sky-500 hover:from-sky-400 hover:to-[#38BDF8] text-[#090A0F] font-bold text-sm sm:text-base shadow-[0_0_25px_rgba(56,189,248,0.35)] hover:shadow-[0_0_35px_rgba(56,189,248,0.5)] transition-all"
                >
                  <span>Explore My Work</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setResumeModalOpen(true)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#11131A]/90 hover:bg-slate-800/90 text-white border border-slate-700 hover:border-[#F97316]/60 font-semibold text-sm sm:text-base transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#F97316]" />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Engineering Quick Specs Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-xl">
                <div>
                  <div className="font-mono text-xs text-slate-500">PRIMARY CAD</div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">SolidWorks / CATIA</div>
                </div>
                <div>
                  <div className="font-mono text-xs text-slate-500">DRAFTING</div>
                  <div className="text-sm sm:text-base font-bold text-[#38BDF8] mt-0.5">AutoCAD & GD&amp;T</div>
                </div>
                <div>
                  <div className="font-mono text-xs text-slate-500">COMPUTATION</div>
                  <div className="text-sm sm:text-base font-bold text-[#F97316] mt-0.5">Python &amp; C</div>
                </div>
              </div>
            </div>

            {/* Right Column: Precision HUD Profile Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                {/* Outer Glowing Technical Frame */}
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#38BDF8]/20 via-transparent to-[#F97316]/20 blur-xl" />

                <div className="relative rounded-2xl bg-[#11131A]/95 border border-slate-700/80 p-5 backdrop-blur-xl shadow-2xl">
                  {/* Corner CAD Crosshairs */}
                  <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#38BDF8]" />
                  <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#38BDF8]" />
                  <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#F97316]" />
                  <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#F97316]" />

                  {/* Top HUD Telemetry Bar */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-3 mb-3 border-b border-slate-800">
                    <span className="text-[#38BDF8]">ID // ENG-PORTFOLIO</span>
                    <span>STATUS: ACTIVE</span>
                  </div>

                  {/* Profile Photograph Container */}
                  <div className="relative aspect-[4/4] rounded-xl overflow-hidden bg-[#090A0F] border border-slate-800 flex flex-col items-center justify-center group">
                    {PROFILE_CONFIG.profileImageUrl ? (
                      <img
                        src={PROFILE_CONFIG.profileImageUrl}
                        alt={PROFILE_CONFIG.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      /* Sleek Engineering Portrait Placeholder */
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)",
                            backgroundSize: "24px 24px"
                          }}
                        />
                        <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-[#38BDF8]/20 to-[#F97316]/10 border-2 border-[#38BDF8]/50 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                          <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#38BDF8]" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="50" cy="36" r="16" />
                            <path d="M22 84 C22 65, 78 65, 78 84" strokeLinecap="round" />
                            <path d="M32 26 Q50 14 68 26" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
                          </svg>
                        </div>
                        <span className="relative font-mono text-xs text-white font-semibold tracking-wider">
                          [PROFILE PHOTOGRAPH]
                        </span>
                        <span className="relative font-mono text-[11px] text-slate-400 mt-1">
                          Add image URL in PROFILE_CONFIG
                        </span>
                      </div>
                    )}

                    {/* Bottom HUD Overlay */}
                    <div className="absolute bottom-3 inset-x-3 px-3 py-2 rounded-lg bg-[#090A0F]/85 backdrop-blur-md border border-slate-700/70 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white">{PROFILE_CONFIG.name}</div>
                        <div className="text-[10px] font-mono text-[#38BDF8]">B.Tech Mechanical Engineering</div>
                      </div>
                      <Cog className="w-5 h-5 text-[#F97316] animate-[spin_12s_linear_infinite]" />
                    </div>
                  </div>

                  {/* Bottom Coordinates */}
                  <div className="mt-3 pt-2 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>LOC: {PROFILE_CONFIG.location}</span>
                    <span className="text-[#F97316]">CAD // CAE // ROBO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. ABOUT ME SECTION
      ==================================================================== */}
      <section id="about" className="relative z-10 py-20 sm:py-28 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.01 // ABOUT_ME"
              title="Engineering Mindset & Technical Curiosity"
              subtitle="Bridging fundamental mechanical principles with modern digital design, robotics, and practical prototyping."
              accent="cyan"
            />
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Narrative Overview */}
            <RevealSection className="lg:col-span-6 space-y-5">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#11131A]/90 border border-slate-800 space-y-4 leading-relaxed text-slate-300 text-sm sm:text-base">
                {ABOUT_DATA.summary.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}

                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Hands-On Prototyping
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Continuous Learner
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" /> First-Principles Design
                  </span>
                </div>
              </div>
            </RevealSection>

            {/* 4 Engineering Focus Pillars */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_DATA.pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                const isOrange = pillar.accent === "orange";
                return (
                  <RevealSection key={pillar.code} delay={idx * 90}>
                    <div className="h-full p-6 rounded-2xl bg-[#11131A]/90 border border-slate-800 hover:border-slate-600 transition-all group">
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                            isOrange
                              ? "bg-[#F97316]/10 border-[#F97316]/30 text-[#F97316]"
                              : "bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8]"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[11px] text-slate-500">{pillar.code}</span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </RevealSection>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. EDUCATION TIMELINE SECTION
      ==================================================================== */}
      <section id="education" className="relative z-10 py-20 sm:py-28 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.02 // EDUCATION"
              title="Academic Foundation"
              subtitle="Formal engineering curriculum building analytical rigor in mechanics, thermodynamics, design, and manufacturing."
              accent="orange"
            />
          </RevealSection>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-800 space-y-10">
            {EDUCATION_DATA.map((edu) => (
              <RevealSection key={edu.id} className="relative">
                {/* Timeline Node */}
                <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-[#090A0F] border-2 border-[#F97316] shadow-[0_0_12px_rgba(249,115,22,0.6)]" />

                <div className="p-6 sm:p-8 rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-[#38BDF8]/40 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
                    <div>
                      <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-xs font-mono bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/30 mb-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{edu.status}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {edu.degree} — <span className="text-[#38BDF8]">{edu.branch}</span>
                      </h3>
                      <p className="text-slate-300 font-medium mt-1">{edu.institution}</p>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#090A0F] border border-slate-800 font-mono text-xs sm:text-sm text-[#38BDF8] self-start">
                      <Calendar className="w-4 h-4 text-[#F97316]" />
                      <span>{edu.duration}</span>
                    </div>
                  </div>

                  <p className="mt-5 text-slate-400 text-sm sm:text-base leading-relaxed">
                    {edu.highlights}
                  </p>

                  {/* Relevant Coursework & Academic Interests */}
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                        Relevant Engineering Coursework
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#090A0F] text-slate-200 border border-slate-800 hover:border-[#38BDF8]/40 transition-colors"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                        Academic & Research Interests
                      </h4>
                      <ul className="space-y-2">
                        {edu.academicInterests.map((interest) => (
                          <li key={interest} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                            <ChevronRight className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                            <span>{interest}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. TECHNICAL SKILLS SECTION
      ==================================================================== */}
      <section id="skills" className="relative z-10 py-20 sm:py-28 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.03 // TECHNICAL_SKILLS"
              title="Core Engineering & Software Toolkit"
              subtitle="Verified capabilities across 2D/3D CAD modelling, technical drafting, programming, and analytical problem solving."
              accent="cyan"
            />
          </RevealSection>

          {/* Category Filter Pills */}
          <RevealSection className="flex flex-wrap items-center gap-2 mb-8">
            {skillCategories.map((category) => {
              const active = activeSkillCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveSkillCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all cursor-pointer ${
                    active
                      ? "bg-[#38BDF8] text-[#090A0F] font-bold shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                      : "bg-[#11131A] text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </RevealSection>

          {/* Modular Skill Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {filteredSkills.map((skill, idx) => {
              const IconComponent = skill.icon;
              const isOrange = skill.accent === "orange";
              return (
                <RevealSection key={skill.name} delay={idx * 45}>
                  <div className="h-full p-5 rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-[#38BDF8]/50 transition-all flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                            isOrange
                              ? "bg-[#F97316]/10 border-[#F97316]/30 text-[#F97316]"
                              : "bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8]"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs text-slate-400">{skill.level}%</span>
                      </div>

                      <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                        {skill.name}
                      </h3>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5">{skill.tag}</div>

                      <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>

                    {/* Precision Calibration Progress Bar */}
                    <div className="mt-5 pt-3 border-t border-slate-800/70">
                      <div className="w-full h-1.5 bg-[#090A0F] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            isOrange
                              ? "bg-gradient-to-r from-[#F97316] to-amber-400"
                              : "bg-gradient-to-r from-[#38BDF8] to-cyan-300"
                          }`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. PROJECTS SHOWCASE SECTION
      ==================================================================== */}
      <section id="projects" className="relative z-10 py-20 sm:py-28 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.04 // ENGINEERING_PROJECTS"
              title="Featured Designs & Prototypes"
              subtitle="Explore CAD assemblies, mechanical power transmission systems, robotics builds, hardware mini-projects, and engineering software utilities."
              accent="orange"
            />
          </RevealSection>

          {/* Interactive Category Filter Bar */}
          <RevealSection className="flex flex-wrap items-center gap-2 mb-10">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeProjectCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveProjectCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all cursor-pointer ${
                    active
                      ? "bg-[#F97316] text-white font-bold shadow-[0_0_20px_rgba(249,115,22,0.35)]"
                      : "bg-[#11131A] text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </RevealSection>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <RevealSection key={project.id} delay={idx * 70}>
                <article className="h-full rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-[#38BDF8]/50 overflow-hidden flex flex-col justify-between transition-all group shadow-lg">
                  <div>
                    {/* Technical Schematic Header Visual */}
                    <div className="relative h-48 border-b border-slate-800 overflow-hidden">
                      <ProjectSchematicPreview type={project.schematicType} />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#090A0F]/90 border border-slate-700 text-[10px] font-mono text-[#38BDF8]">
                        {project.category}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <div className="font-mono text-[11px] text-slate-500 mb-1.5">
                        {project.code}
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                        {project.shortDesc}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#090A0F] text-slate-300 border border-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 py-4 bg-[#090A0F]/60 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Inspect Specs</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-[#F97316] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source / CAD</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. CERTIFICATIONS & ACHIEVEMENTS SECTION
      ==================================================================== */}
      <section id="credentials" className="relative z-10 py-20 sm:py-28 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.05 // CREDENTIALS_&_HONORS"
              title="Certifications & Achievements"
              subtitle="Technical certifications, specialized workshops, design competitions, and academic milestones."
              accent="cyan"
            />
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CREDENTIALS_DATA.map((item, idx) => {
              const isOrange = item.accent === "orange";
              return (
                <RevealSection key={idx} delay={idx * 60}>
                  <div className="h-full p-6 rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-slate-600 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`px-2.5 py-1 rounded text-[11px] font-mono border ${
                            isOrange
                              ? "bg-[#F97316]/10 text-[#F97316] border-[#F97316]/30"
                              : "bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/30"
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="font-mono text-xs text-slate-500">{item.date}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-300 mt-1.5">{item.issuer}</p>
                      <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Award className={`w-3.5 h-3.5 ${isOrange ? "text-[#F97316]" : "text-[#38BDF8]"}`} />
                        {item.credentialId}
                      </span>
                      <span className="text-slate-400">VERIFIED</span>
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. EXPERIENCE & EXTRACURRICULAR ACTIVITIES SECTION
      ==================================================================== */}
      <section id="experience" className="relative z-10 py-20 sm:py-28 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.06 // EXPERIENCE_&_ACTIVITIES"
              title="Internships, Technical Clubs & Teamwork"
              subtitle="Practical shop-floor exposure, student engineering teams, workshops, and collaborative leadership."
              accent="orange"
            />
          </RevealSection>

          <div className="space-y-6">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <RevealSection key={idx} delay={idx * 80}>
                <div className="p-6 sm:p-8 rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-[#38BDF8]/40 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono text-[#38BDF8] mb-1">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{exp.category}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-sm text-slate-300 mt-0.5">{exp.organization}</p>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-lg bg-[#090A0F] border border-slate-800 font-mono text-xs text-[#F97316] self-start">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {exp.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. CONTACT SECTION
      ==================================================================== */}
      <section id="contact" className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              code="SEC.07 // INITIATE_CONTACT"
              title="Let's Engineer Something Together"
              subtitle="Reach out for mechanical engineering internships, CAD/robotics collaborations, research projects, or technical discussions."
              accent="cyan"
            />
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Direct Engineering Channels */}
            <RevealSection className="lg:col-span-5 space-y-4">
              {/* Email Card with Copy Button */}
              <div className="p-5 rounded-2xl bg-[#11131A]/95 border border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-slate-500">PROFESSIONAL EMAIL</div>
                    <a
                      href={`mailto:${PROFILE_CONFIG.email}`}
                      className="block text-sm sm:text-base font-semibold text-white hover:text-[#38BDF8] truncate"
                    >
                      {PROFILE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-slate-300 transition-colors shrink-0 cursor-pointer"
                  title="Copy Email Address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-[#38BDF8]/50 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500">LINKEDIN NETWORK</div>
                    <div className="text-sm sm:text-base font-semibold text-white group-hover:text-[#38BDF8]">
                      Connect on LinkedIn
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-[#38BDF8]" />
              </a>

              {/* GitHub Card */}
              <a
                href={PROFILE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#11131A]/95 border border-slate-800 hover:border-[#F97316]/50 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] flex items-center justify-center">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500">CODE & CAD REPOSITORIES</div>
                    <div className="text-sm sm:text-base font-semibold text-white group-hover:text-[#F97316]">
                      Explore GitHub Profile
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-[#F97316]" />
              </a>

              {/* Location Card */}
              <div className="p-5 rounded-2xl bg-[#11131A]/95 border border-slate-800 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#F97316]" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500">BASE LOCATION</div>
                  <div className="text-sm sm:text-base font-semibold text-white">
                    {PROFILE_CONFIG.location}
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Right Column: Interactive Contact Form */}
            <RevealSection delay={100} className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="p-6 sm:p-8 rounded-2xl bg-[#11131A]/95 border border-slate-800 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider">
                    DIRECT_MESSAGE_TRANSMISSION
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">RESPONSE &lt; 24H</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Recruiter / Engineer Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-slate-800 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder-slate-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-slate-800 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder-slate-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Internship Opportunity / Project Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-slate-800 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder-slate-600 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message regarding mechanical design, robotics, or engineering roles..."
                    className="w-full px-4 py-3 rounded-xl bg-[#090A0F] border border-slate-800 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder-slate-600 transition-colors resize-none"
                  />
                </div>

                {formStatus === "sent" && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Message logged! Thank you for reaching out — I will respond shortly.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-sky-500 hover:from-sky-400 hover:to-[#38BDF8] text-[#090A0F] font-bold text-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{formStatus === "submitting" ? "Transmitting..." : "Send Message"}</span>
                </button>
              </form>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. FOOTER
      ==================================================================== */}
      <footer className="relative z-10 bg-[#07080C] border-t border-slate-800/90 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
            <div>
              <div className="flex items-center gap-2.5">
                <Cog className="w-5 h-5 text-[#38BDF8]" />
                <span className="text-lg font-bold text-white">{PROFILE_CONFIG.name}</span>
              </div>
              <p className="mt-2 text-sm text-slate-400 max-w-md">
                {PROFILE_CONFIG.tagline}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 rounded-xl bg-[#11131A] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-[#38BDF8] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={PROFILE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-3 rounded-xl bg-[#11131A] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-[#F97316] transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PROFILE_CONFIG.email}`}
                aria-label="Email"
                className="p-3 rounded-xl bg-[#11131A] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-[#38BDF8] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
            <div>
              © {new Date().getFullYear()} {PROFILE_CONFIG.name}. All Rights Reserved.
            </div>
            <div>ENGINEERED WITH PRECISION // REACT &amp; TAILWIND CSS</div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-To-Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-[#11131A]/90 hover:bg-[#38BDF8] text-[#38BDF8] hover:text-[#090A0F] border border-[#38BDF8]/40 shadow-xl backdrop-blur-md transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}