/* ============================================================
   SITE CONTENT — EDIT THIS FILE TO UPDATE YOUR WEBSITE
   ============================================================
   This is the ONLY file you need to touch to add, remove, or
   change projects, photos, videos, or your bio. You do not need
   to know how to code — just follow the patterns already here.

   HOW TO ADD A PROJECT
   ---------------------
   1. Put your images/videos in:
        assets/images/projects/   (for photos)
        assets/videos/            (for video files)
   2. Copy one of the objects inside the PROJECTS array below,
      paste it as a new entry, and edit the text/paths.
   3. Save this file and refresh the website in your browser.

   HOW TO ADD A PHOTO TO A PROJECT
   ---------------------------------
   Inside a project's "media" list, add a line like:
        { type: "image", src: "assets/images/projects/YOUR-FILE.jpg", caption: "What this shows" }

   HOW TO ADD A VIDEO TO A PROJECT
   ---------------------------------
        { type: "video", src: "assets/videos/YOUR-FILE.mp4", caption: "What this shows" }

   HOW TO REMOVE A PROJECT OR PHOTO
   -----------------------------------
   Just delete that whole { ... } block (and its comma) from the list.

   A project with an empty media: [] list will show a friendly
   "add photos here" placeholder on the site — that's expected
   until you drop real files in.
   ============================================================ */

const PROFILE = {
  name: "Su Reh",
  tagline: "Mechanical Engineering, Stanford University ‘28",
  homeIntro:
    "I'm a mechanical engineering student at Stanford who builds and tests mechanisms and hands-on prototypes — spanning research, product design, and creative builds. This is a growing collection of my research, CAD work, and projects.",
  location: "Stanford, CA",
  email: "sreh14@stanford.edu",
  phone: "619-988-8286",
  linkedin: "https://www.linkedin.com/in/su-reh",
  resumeFile: "assets/resume/Su-Reh-Resume.pdf",

  aboutBio:
    "I'm a mechanical engineering major at Stanford University (Class of 2028), currently doing research in the Soft Intelligent Materials (SIM) Lab and the Zhao Lab, where I work on minimally invasive medical devices — from thrombectomy tools that clear blood clots to retrievable devices for kidney stone removal. I like projects that move between CAD, simulation, and hands-on fabrication, and I'm always looking to add more of that work here as I take on new projects.",

  education: [
    {
      school: "Stanford University",
      detail: "B.S. Mechanical Engineering",
      date: "Anticipated graduation June 2028",
    },
  ],

  experience: [
    {
      role: "Research Assistant",
      org: "Zhao Lab, Department of Mechanical Engineering, Stanford University",
      date: "September 2025 – Present",
      bullets: [
        "Designed 20+ conceptual variations of the lab's milli-spinner device using free-body diagrams, 3D modeling, and MATLAB calculations to evaluate how spinner geometry affects clot-removal performance.",
        "Assisted in experimental design, data collection, and device performance testing to observe vascular flow and clot disruption.",
        "Collaborated with graduate researchers to refine experimental setups using SolidWorks CAD and Elegoo 3D printing, enabling design iterations and improving testing efficiency, decreasing clot removal time from an average of two minutes.",
        "Conducted in vitro biomechanical testing using a clot made from swine-blood clot models and vascular flow models to evaluate device performance and clot removal efficiency.",
      ],
    },
    {
      role: "Co-Leading Student Researcher, Retrievable Spinner Basket (RSB)",
      org: "Stanford Undergraduate Research Institute, Dept. of Mechanical Engineering, Stanford University",
      date: "June 2026 – August 2026",
      bullets: [
        "Designed the retrievable spinner basket and its mechanism for deployment in a model vessel using COMSOL simulations.",
        "Conducted design testing and experiments to evaluate device performance, removing up to 20 fabricated kidney stones per test.",
        "Engineered a deformable mesh using superelastic NiTi alloy, enabling large, recoverable volumetric changes, allowing the device to contract for smooth deployment through a ureteroscope's working channel, and collapse down to a narrow 1 mm tube.",
        "Used CAD software to design the device's motor base and adaptor, integrating the shaft-motor coupling to ensure stable torque transfer and minimize vibration during high-speed rotation.",
      ],
    },
    {
      role: "Design Intern",
      org: "FabZone Armor, San Diego",
      date: "July 2025 – September 2025",
      bullets: [
        "Created parametric CAD models and detailed manufacturing drawings in SolidWorks for skid plates, rock sliders, and cab-mount supports, defining tolerances and material call-outs.",
        "Performed interference detection and design validation within CAD assemblies to verify proper mechanical fit under real-world mounting conditions.",
        "Collaborated with the fabrication team to translate digital prototypes into physical parts, iterating on geometry and drawings based on shop feedback.",
      ],
    },
    {
      role: "Co-Student Researcher",
      org: "UCSD Create Action Research, San Diego",
      date: "April 2023 – May 2024",
      bullets: [
        "Conducted social science research examining disparities in college admissions outcomes for underrepresented students.",
        "Designed and administered surveys to 200+ high school students on college awareness, resource access, and post-secondary planning.",
        "Used Python to collect and preprocess survey data and used statistical analysis to interpret survey results, identifying key trends and disparities influencing college access and informing recommendations for underrepresented students.",
      ],
    },
  ],

  leadership: [
    {
      role: "Materials Coordinator & Lesson Instructor",
      org: "Sprout Up, Stanford University",
      date: "September 2024 – June 2026",
      bullets: [
        "Taught environmental education to 1st and 2nd grade classrooms in local Palo Alto public elementary schools.",
        "Taught weekly during winter quarter and coordinated lesson materials across classrooms.",
      ],
    },
  ],

  skills: [
    {
      category: "Engineering",
      items: ["Mechanical Design", "Engineering Analysis", "Experimental Testing", "Design Validation", "Technical Documentation"],
    },
    {
      category: "CAD & Modeling",
      items: ["SolidWorks", "Fusion 360", "Parametric Modeling", "Assembly Design", "Engineering Drawings", "Tolerance Analysis"],
    },
    {
      category: "Programming & Data",
      items: ["Python", "MATLAB"],
    },
    {
      category: "Fabrication & Prototyping",
      items: ["3D Printing (Resin and PLA)", "Mechanical Assembly", "Prototype Development"],
    },
  ],
};

/* ============================================================
   PROJECTS
   Order here = order shown on the site. The first 3 with
   "featured: true" appear on the Home page.
   ============================================================ */

const PROJECTS = [
  {
    id: "retrievable-spinner-basket",
    title: "Retrievable Spinner Basket for Kidney Stone Removal",
    year: "2026",
    featured: true,
    tags: ["Medical Device", "CAD", "NiTi Alloy", "Fabrication"],
    role: "Co-Leading Student Researcher — Zhao Lab, Stanford ME SURI",
    summary:
      "A flexible, retrievable spinner basket that captures kidney stone fragments via localized suction while staying maneuverable in narrow intrarenal spaces.",
    description: [
      "The spinner basket generates localized suction through rotation to capture stone fragments without entraining renal fluid — reducing the risk of sepsis or renal collapse associated with standard vacuum aspiration. Using flow field circulation, it captures distant stone fragments while preserving stable intrarenal pressure and visualization.",
      "The design uses a redesigned sidewall structure with superelastic Ti-Ni (nickel-titanium) alloy to achieve controllable volume adjustment, allowing the basket to contract for smooth passage through a ureteroscope's working channel and expand to capture stones in complex, narrow spaces.",
      "Research question: How can kidney stone retrieval be improved while maintaining stable intrarenal pressure and minimizing procedural risks?",
    ],
    myRole:
      "Co-led the project alongside a PhD mentor: performed experiments, built several design iterations for the system and spinner basket, and fabricated the spinner basket via hand braiding.",
    tools: ["CAD", "COMSOL Simulation", "Hand Braiding", "Data Cataloguing", "Model Fabrication"],
    media: [
      { type: "image", src: "assets/images/projects/rsb-purple-base.jpg", caption: "3D-printed motor base and shaft adaptor" },
      { type: "video", src: "assets/videos/rsb-demo.mp4", caption: "Spinner basket deployment test" },
      { type: "video", src: "assets/videos/rsb-flexibility-test.mp4", caption: "Flexibility test" },
      { type: "image", src: "assets/images/projects/rsb-wire-1.jpg", caption: "Fraying the NiTi wire before braiding" },
      { type: "image", src: "assets/images/projects/rsb-wire-2.jpg", caption: "Hand-braiding the basket shape" },
      { type: "image", src: "assets/images/projects/rsb-wire-3.jpg", caption: "Close-up of the finished woven basket" },
      { type: "image", src: "assets/images/projects/rsb-poster.jpg", caption: "Research poster: Retrievable Spinner Basket for Effective Kidney Stone Capture and Extraction" },
    ],
  },
  {
    id: "milli-spinner-thrombectomy",
    title: "Milli-Spinner Thrombectomy Device",
    year: "2025",
    featured: true,
    tags: ["Medical Device", "CAD", "Testing"],
    role: "Research Assistant — Zhao Lab / SIM Lab, Stanford",
    summary:
      "A minimally invasive thrombectomy device that reduces blood clot volume by up to 95% by mechanically altering clot microstructure, rather than cutting or rupturing it.",
    description: [
      "The milli-spinner is placed in an artery or vein to clear blood clots by modifying the clot's microstructure rather than relying on rupture or cutting, which are the failure points of many current thrombectomy methods. It works by mechanically densifying the clot's fibrin network and releasing red blood cells through spinning-induced compression and shear forces.",
      "In vitro tests using swine-blood clot models and vascular flow models, along with in vivo experiments, demonstrate ultrafast clot debulking and high-fidelity revascularization, outperforming standard aspiration thrombectomy.",
      "Research question: How does mechanical densification of a clot's fibrin network enable the milli-spinner to achieve volume reduction without clot rupture?",
    ],
    myRole:
      "Research assistant to a PhD mentor: conducted in vitro biomechanical testing, assisted in experimental design and data collection, and helped refine experimental setups using SolidWorks CAD and 3D-printed fixtures — decreasing average clot removal time from two minutes.",
    tools: ["SolidWorks CAD", "COMSOL Simulation", "3D Printing (Resin and PLA)", "Experimental Design", "Clot Fabrication"],
    media: [
      { type: "image", src: "assets/images/projects/milli-base.jpg", caption: "3D-printed milli-spinner motor base" },
      { type: "video", src: "assets/videos/milli-demo.mp4", caption: "Milli-spinner bench test in vascular flow model" },
      { type: "image", src: "assets/images/projects/milli-spinner-tip.jpg", caption: "Close-up of the spinner tip" },
    ],
  },
  {
    id: "phone-stand",
    title: "Adjustable Laser-Cut Phone Stand",
    year: "2026",
    featured: true,
    tags: ["CAD", "Laser Cutting", "Tolerance Analysis", "Product Design"],
    role: "Designer & Fabricator — ME 102, Stanford University",
    summary:
      "A laser-cut wood phone stand with a rotary-shaft and dowel-pin joint mechanism that locks into 4 angles, for both landscape and vertical viewing.",
    description: [
      "The brief was simple: give your most important carry something to stand on. I started by prototyping three separate aspects in cardboard and foam — angular adjustment, stand support, and phone support — before combining them into a first CAD design.",
      "My first prototype used a fixed joint that made it nearly impossible to adjust the angle or close the stand, so I redesigned the support mechanism around a rotary shaft and dowel-pin joints instead. Sliding the shaft into a different slot locks the phone bed into one of 4 angles — stable enough for watching videos in landscape, or propped upright for scrolling.",
      "I also ran a tolerance analysis on the laser-cut slot that the rotary shaft rides in: nominal width 0.3 in with a target tolerance of ±0.003 in, measured at 0.303 in on the final part.",
    ],
    myRole:
      "Designed and fabricated the stand solo: built and tested cardboard/foam prototypes for the angular-adjustment, stand-support, and phone-support mechanisms, iterated through two CAD designs after the first joint design failed to rotate smoothly, and laser-cut and assembled the final wood prototype.",
    tools: ["CAD", "Laser Cutting", "Tolerance Analysis", "Rapid Prototyping"],
    media: [
      { type: "image", src: "assets/images/projects/phonestand-1.jpg", caption: "Project overview" },
      { type: "image", src: "assets/images/projects/phonestand-2.jpg", caption: "Prototyping and sketching" },
      { type: "image", src: "assets/images/projects/phonestand-3.jpg", caption: "Tolerance analysis and final design" },
      { type: "image", src: "assets/images/projects/phonestand-4.jpg", caption: "Reflection" },
    ],
  },
  {
    id: "emboss-machine",
    title: "Hand-Operated Paper Embossing Machine",
    year: "2026",
    featured: false,
    tags: ["Mechanism Design", "CAD", "3D Printing", "Team Project"],
    role: "Team Member — ME102, Stanford University",
    summary:
      "A hand-operated embossing press built with a 3-person team — I designed the lever-and-linkage mechanism driving its toggle press.",
    description: [
      "Built with a 3-person team, this machine converts a pull on a hand lever into a large, controlled vertical force on a die, embossing and debossing a clear pattern into paper. We used a toggle mechanism because its mechanical advantage spikes sharply as the linkage angle approaches zero, so a moderate hand force can produce a large die force right at the end of the stroke.",
      "The force math has two stages. The lever gives F_push = F_hand × (L2/L1), with L1 = 5.8 in and L2 = 3 in on our machine. The toggle then multiplies that: F_out = F_push / (2 tan θ), where θ is the toggle links' angle from horizontal. Combined: F_out = F_hand × (L2/L1) / (2 tan θ). As the toggle straightens near the bottom of the stroke, θ → 0 and tan θ → 0, so F_out spikes sharply right when it's needed to emboss the paper. With F_push = 50 N, F_out = (50 × 5.8/3) / (2 tan θ) — climbing toward infinity in theory, though friction and flex in the printed links cap it in practice.",
      "I went through two major iterations of the linkage. V1 used 3D-printed dowels and two separate links connecting the lever to the toggle, which let the tower tilt under load and threw off how evenly force reached the die. For V2, I replaced the printed dowels with a 1/4 in steel D-shaft running through the whole linkage and swapped the two links for a single, stronger wishbone design — both of which cut down on bending and made the emboss noticeably more consistent.",
      "The finished machine embosses to a depth of about 0.05 in and stays stable under load with minimal sway. Friction at the pins, some remaining bending in the printed links, and alignment of the sliding die holder kept real performance below the theoretical mechanical advantage — fixes we outlined for a future V3.",
    ],
    myRole:
      "One of three team members: designed and iterated the lever-and-linkage mechanism that drives the toggle press, including the V1-to-V2 redesign (steel D-shaft, wishbone link) that reduced bending and improved force transfer, and contributed to test printing, final assembly, and testing of the machine.",
    tools: ["CAD", "3D Printing (PLA)", "Laser Cutting", "Mechanism Design", "Force Analysis"],
    media: [
      { type: "image", src: "assets/images/projects/emboss-1.jpg", caption: "Final embossing machine" },
      { type: "image", src: "assets/images/projects/emboss-assembly.jpg", caption: "Assembly drawing: lever, links, toggle, tower, press, and die" },
      { type: "image", src: "assets/images/projects/emboss-v2-link.jpg", caption: "V2 linkage — steel D-shaft and wishbone design" },
      { type: "image", src: "assets/images/projects/emboss-cad.jpg", caption: "Full CAD assembly render" },
    ],
  },
  {
    id: "calc-em-down",
    title: "Calc em Down — 3D-Printed Bottle Cap Opener",
    year: "2026",
    featured: false,
    tags: ["FEA", "Hand Calculations", "3D Printing", "Team Project"],
    role: "Team Member — ME80, Stanford University",
    summary:
      "A 3D-printed bottle cap opener built with a 3-person team — I led the hand calculations and FEA analysis sizing the lever for strength.",
    description: [
      "Built with a 3-person team, this is a lever-style opener for crown caps: the hook rests on top of the cap while the tooth catches under its lip, so pulling up on the handle bends the cap off. The goal was a part that's inexpensive, light, and comfortable to use, with a factor of safety of at least 3 against yielding at a 22 N hand force.",
      "I led the hand calculations. Treating the opener as a first-class lever and taking moments about the tooth gives F_N = F_hand × (L2/L1) and a total reaction force F_t = F_hand + F_hand×(L2/L1) ≈ 61.1 N at the 22 N design load. Sizing the cross-section for bending stress (σ = Mc/I) then gives the required b·h² ≈ 446.16 mm³; I wrote a MATLAB script that swept every base and height combination meeting that constraint to find the lightest valid cross-section — 10 × 10 mm, 8.68 g.",
      "I also ran the FEA in Fusion. The first, stress-sized design (0.4 mm tooth, 10×10 mm handle) peaked at 12.3 MPa at the tooth root — about 1.9× higher than the hand-calc estimate, since the hand calc modeled the tooth as a plain rectangle with no stress-concentrating corner. Both models still predicted a working part (FS > 3), but the part itself couldn't catch the cap lip: the 0.4 mm tooth was simply too short. I lengthened it to 3.2 mm and added material near the hook, bringing the FEA safety factor up to 4.68.",
      "I handled the 3D printing and testing as well. Printing the part on its side keeps the layer lines running along the opener, so the hook and tooth bend within a layer instead of peeling apart, and I kept the print seam — a small weak notch in every printed loop — away from the tooth and hook. An early print snapped at the tooth from poor layer bonding, which is what drove the redesign. The finished opener weighs 7.58 g, costs about $0.19 to print, and has opened bottles repeatedly without damage.",
    ],
    myRole:
      "Led the hand calculations (lever force analysis and MATLAB cross-section optimization) and the FEA stress analysis in Fusion, and also handled the 3D printing, print-orientation/seam decisions, and physical testing of the opener.",
    tools: ["MATLAB", "Fusion FEA", "3D Printing (PLA)", "Hand Calculations"],
    media: [
      { type: "image", src: "assets/images/projects/capopener-0.jpg", caption: "Project intro" },
      { type: "image", src: "assets/images/projects/capopener-1.jpg", caption: "Goals and overview" },
      { type: "image", src: "assets/images/projects/capopener-2.jpg", caption: "Hand calculations and MATLAB cross-section optimization" },
      { type: "image", src: "assets/images/projects/capopener-3.jpg", caption: "FEA results at 22 N" },
      { type: "image", src: "assets/images/projects/capopener-4.jpg", caption: "Fabrication and testing" },
      { type: "image", src: "assets/images/projects/capopener-5.jpg", caption: "Hand calc vs. FEA comparison" },
      { type: "image", src: "assets/images/projects/capopener-6.jpg", caption: "Conclusion" },
    ],
  },
  {
    id: "bloom",
    title: "Bloom",
    year: "2026",
    featured: false,
    tags: ["Art", "Arduino", "Sculpture", "For Fun"],
    role: "Student Artist — Intro to Art and Technology, Stanford University",
    summary:
      "A glowing, LED-lit artificial flower planted in real grass — a sculpture about how technology's beauty can quietly displace and drain the natural world around it.",
    description: [
      "The main theme for this project was technology and its relationship with nature. At first glance, the glowing flower demands admiration, its LED-lit stem casting a soft, captivating light. But look closer: what anchors it is not soil alone — electrical wires snake out from the base like roots, threading through the earth where the real plants quietly grow, threatened by the artificial flower beside them.",
      "The piece explores the seductive nature of technological progress: how it's presented to us as something beautiful, something worth celebrating, while its true roots quietly displace and drain the natural world beneath it. The flower is pristine because it cannot die, cannot wilt, cannot feel. The grass beside it can — and the artificial flower is the reason for its death.",
      "When classmates first saw the piece, they were drawn straight to the flower — it was only after a closer look that they noticed the real grass dying underneath it, and the message clicked.",
    ],
    myRole:
      "Designed and built the piece solo: sculpted and hand-painted the flower, wired the LED-lit stem with Arduino, and planted it directly in living grass so the artificial flower visibly competes with and drains the real plant growing beneath it.",
    tools: ["CAD", "Arduino", "Gardening", "Painting"],
    media: [
      { type: "image", src: "assets/images/projects/bloom-1.png", caption: "Bloom — LED-lit flower planted in real grass" },
      { type: "video", src: "assets/videos/bloom-demo.mp4", caption: "Bloom demo" },
    ],
  },

  /* ------------------------------------------------------------
     TEMPLATE: duplicate this block to add a new project.
     Set featured: true to also show it on the Home page.
  ------------------------------------------------------------
  {
    id: "unique-short-name",
    title: "Project Title",
    year: "2026",
    featured: false,
    tags: ["Tag One", "Tag Two"],
    role: "Your role — Lab / Company",
    summary: "One or two sentence summary shown on the project card.",
    description: [
      "First paragraph of the full write-up.",
      "Second paragraph, if needed."
    ],
    myRole: "A sentence or two on specifically what you did.",
    tools: ["Tool 1", "Tool 2"],
    media: [
      { type: "image", src: "assets/images/projects/your-photo.jpg", caption: "Caption here" }
    ],
  },
  ------------------------------------------------------------ */
];
