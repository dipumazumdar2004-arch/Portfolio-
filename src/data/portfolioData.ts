/**
 * PORTFOLIO DATA CONFIGURATION
 * ----------------------------
 * Edit this file to update personal information, skills, Axioscript services,
 * featured projects, education details, achievements, and contact placeholders.
 */

import dipuProfilePlaceholder from '../assets/images/dipu_profile_placeholder_1796093017697.jpg';
import pharmacyMockupImg from '../assets/images/project_pharmacy_mockup_1796093017739.jpg';
import clinicMockupImg from '../assets/images/project_clinic_mockup_1796093018049.jpg';
import restaurantQrImg from '../assets/images/project_restaurant_qr_1796093017884.jpg';

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface AxioscriptService {
  index: string;
  title: string;
  description: string;
  points: string[];
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category:
    | 'Business Software / ERP'
    | 'Healthcare Digital Solution'
    | 'Web Development / Digital Solution';
  company: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  technologiesNote: string;
  technologies: string[];
  confirmedFeatures: string[];
  configurableModules?: string[];
  configurableNote?: string;
  hasQrPreview?: boolean;
  liveUrlPlaceholder: string;
  repoUrlPlaceholder: string;
}

export interface AchievementPlaceholder {
  id: string;
  category: string;
  title: string;
  issuerPlaceholder: string;
  datePlaceholder: string;
  descriptionPlaceholder: string;
}

export const PERSONAL_PROFILE = {
  name: 'Dipu Mazumdar',
  professionalTitle: "Physics Master's Student | Developer | Co-Founder of Axioscript",
  tagline: 'Exploring Science. Building Software. Empowering Businesses.',
  altTagline: 'From Scientific Thinking to Digital Solutions.',
  university: 'Bhattadev University',
  degree: "Master's Degree in Physics",
  degreeStatus: 'Currently Pursuing',
  company: 'Axioscript',
  companyRole: 'Co-Founder',
  photoUrl: dipuProfilePlaceholder,
  photoAlt:
    'Editorial studio visual placeholder representing Dipu Mazumdar at a physics and software workspace',
  photoCaption: 'Professional Photo Placeholder · Replace photoUrl in src/data/portfolioData.ts',
  heroIntroduction:
    "Hi, I'm Dipu Mazumdar, a Master's student in Physics at Bhattadev University, passionate about technology, software development, and digital innovation. Alongside my academic journey, I co-founded Axioscript with a friend, where we build websites and software solutions for local businesses. Our projects include pharmacy ERP software, doctor clinic patient entry and booking systems, and QR-based digital menus for restaurants. I also have skills in web development, software development, data entry, and SEO management. I enjoy turning real-world problems into practical digital solutions and continuously developing my skills.",
  aboutNarrative: [
    "I am currently pursuing my Master's degree in Physics at Bhattadev University, where scientific inquiry shapes how I observe systems, break down complex problems, and reason from first principles.",
    'Beyond my academic coursework, I am deeply engaged in technology, web development, software development, and practical digital business solutions. Bridging analytical discipline with real-world utility drives everything I build.',
    'Together with one of my friends, I co-founded Axioscript—a technology initiative focused on helping local shops and businesses modernize their daily operations through custom software, websites, and digital customer experiences.',
  ],
  interests: [
    'Physics and scientific thinking',
    'Technology and software',
    'Web development',
    'Entrepreneurship',
    'Solving real-world problems',
    'Learning new technologies',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Web Development',
    summary: 'Designing and building accessible, responsive web experiences for real-world use.',
    skills: ['Web development', 'Website creation', 'Responsive website design'],
  },
  {
    id: 'software-development',
    index: '02',
    title: 'Software Development',
    summary: 'Creating structured software tools tailored to everyday operational needs.',
    skills: [
      'Software development',
      'Business software solutions',
      'Practical digital solutions',
    ],
  },
  {
    id: 'data-management',
    index: '03',
    title: 'Data Management',
    summary: 'Maintaining accurate, structured records and orderly information workflows.',
    skills: ['Data entry', 'Data organization', 'Data management'],
  },
  {
    id: 'digital-marketing',
    index: '04',
    title: 'Digital Marketing',
    summary: 'Improving search visibility and digital discoverability for growing websites.',
    skills: ['SEO management', 'Website optimization'],
  },
  {
    id: 'professional-skills',
    index: '05',
    title: 'Professional Skills',
    summary: 'Mindset and collaborative habits shaped by scientific study and venture building.',
    skills: [
      'Problem-solving',
      'Analytical thinking',
      'Teamwork',
      'Entrepreneurship',
      'Learning and adaptability',
    ],
  },
];

export const AXIOSCRIPT_DATA = {
  sectionTitle: 'Building Digital Solutions with Axioscript',
  companyName: 'Axioscript',
  logoUrl: `${import.meta.env.BASE_URL}axioscript-logo.svg`,
  websiteUrl: 'https://axioscript.ai.studio/',
  description:
    'Axioscript is a technology initiative co-founded by Dipu Mazumdar and a friend, focused on building websites and software solutions that help local businesses simplify their operations and establish a digital presence. We develop practical digital tools tailored to business needs, including business management software, booking systems, and digital restaurant menus.',
  socialPlaceholder: 'Axioscript Social Profile (Editable Placeholder)',
  services: [
    {
      index: '01',
      title: 'Web Development',
      description: 'Establishing a clear, dependable online presence for local businesses.',
      points: [
        'Business websites',
        'Responsive websites',
        'Custom websites for local businesses',
      ],
    },
    {
      index: '02',
      title: 'Software Development',
      description: 'Purpose-built applications aligned with how each business operates.',
      points: [
        'Business management software',
        'Custom software solutions',
        'Digital systems tailored to business requirements',
      ],
    },
    {
      index: '03',
      title: 'Business Digitalization',
      description: 'Replacing error-prone paper logs with structured, accessible workflows.',
      points: [
        'Converting manual business processes into digital workflows',
        'Improving business organization',
        'Making business services more accessible',
      ],
    },
    {
      index: '04',
      title: 'QR Digital Solutions',
      description: 'Instant smartphone access to menus and essential business information.',
      points: [
        'QR-based digital menus',
        'Digital customer experiences',
        'QR access to business information',
      ],
    },
    {
      index: '05',
      title: 'SEO Management',
      description: 'Helping businesses become easier to find and navigate online.',
      points: [
        'Search engine optimization',
        'Website visibility improvement',
        'Basic online presence management',
      ],
    },
  ] as AxioscriptService[],
};

/**
 * FEATURED PROJECTS
 * -----------------
 * To add a new project, copy an existing object in this array and update its fields.
 * Keep unconfirmed features in `configurableModules` or omit them until finalized.
 */
export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: 'pharmacy-erp-software',
    index: '01',
    title: 'Pharmacy Management / ERP Software',
    category: 'Business Software / ERP',
    company: 'Axioscript',
    shortDescription:
      'A software solution developed for a pharmacy to help digitalize and organize its business operations.',
    fullDescription:
      'A software solution developed for a pharmacy to help digitalize and organize its business operations. The project aims to simplify pharmacy management and improve the efficiency of daily workflows.',
    image: pharmacyMockupImg,
    imageAlt: 'Pharmacy Management ERP Software visual mockup placeholder',
    imageCaption: 'Project Screenshot Placeholder · Replace with actual pharmacy software capture',
    technologiesNote: 'Technologies Used Placeholder — Specify stack in portfolioData.ts',
    technologies: ['Technologies Placeholder (Editable)'],
    confirmedFeatures: [
      'Digitalization of pharmacy business operations',
      'Organized daily workflow management',
    ],
    configurableModules: [
      'Inventory management',
      'Medicine records',
      'Billing',
      'Stock tracking',
      'Sales management',
      'Reporting',
    ],
    configurableNote:
      'Possible module categories listed below are editable placeholders — confirm implemented scope in portfolioData.ts.',
    liveUrlPlaceholder: '',
    repoUrlPlaceholder: '',
  },
  {
    id: 'clinic-patient-booking',
    index: '02',
    title: 'Clinic Patient Entry & Booking System',
    category: 'Healthcare Digital Solution',
    company: 'Axioscript',
    shortDescription:
      'A digital system developed for a doctor’s clinic to organize patient entries and appointment bookings.',
    fullDescription:
      'A digital system developed for a doctor’s clinic to organize patient entries and appointment bookings. The project aims to simplify patient registration and make clinic appointment management more organized.',
    image: clinicMockupImg,
    imageAlt: 'Clinic Patient Entry and Booking System visual mockup placeholder',
    imageCaption: 'Project Screenshot Placeholder · Replace with actual clinic system capture',
    technologiesNote: 'Technologies Used Placeholder — Specify stack in portfolioData.ts',
    technologies: ['Technologies Placeholder (Editable)'],
    confirmedFeatures: [
      'Patient entry',
      'Booking / appointment management',
      'Organized patient registration workflow',
    ],
    configurableModules: ['Additional clinic modules (Editable Placeholder)'],
    configurableNote: 'Additional functionality can be added in portfolioData.ts as confirmed.',
    liveUrlPlaceholder: '',
    repoUrlPlaceholder: '',
  },
  {
    id: 'qr-digital-restaurant-menu',
    index: '03',
    title: 'QR Digital Restaurant Menu',
    category: 'Web Development / Digital Solution',
    company: 'Axioscript',
    shortDescription:
      'A digital menu solution developed for a restaurant that allows customers to access the menu through a QR code.',
    fullDescription:
      'A digital menu solution developed for a restaurant that allows customers to access the menu through a QR code. It provides a convenient digital alternative to traditional printed menus.',
    image: restaurantQrImg,
    imageAlt: 'QR Digital Restaurant Menu visual mockup placeholder',
    imageCaption: 'Project Screenshot Placeholder · Replace with actual restaurant menu capture',
    technologiesNote: 'Technologies Used Placeholder — Specify stack in portfolioData.ts',
    technologies: ['Technologies Placeholder (Editable)'],
    confirmedFeatures: [
      'QR code access',
      'Digital menu presentation',
      'Convenient customer access without printed menus',
    ],
    hasQrPreview: true,
    liveUrlPlaceholder: '',
    repoUrlPlaceholder: '',
  },
];

export const EDUCATION_DATA = {
  institution: 'Bhattadev University',
  degree: "Master's Degree in Physics",
  status: 'Currently Pursuing',
  sessionPlaceholder: 'Academic Session · Editable Placeholder (e.g., 2024 – 2026)',
  mindsetSummary:
    'Studying Physics has strengthened my analytical rigor, mathematical reasoning, and structured problem-solving mindset—habits I carry directly into software architecture, debugging, and designing practical systems for real businesses.',
  editableHighlights: [
    'Core Postgraduate Physics Studies (Editable Placeholder)',
    'Analytical & Computational Problem-Solving',
    'Additional Academic Achievements (Editable Placeholder)',
  ],
};

export const ENTREPRENEURSHIP_DATA = {
  sectionTitle: 'Entrepreneurship & Real-World Experience',
  role: 'Co-Founder — Axioscript',
  description:
    'Co-founded Axioscript with a friend to develop websites and software solutions for local businesses. Through our projects, we work on practical digital solutions that help businesses improve their workflows and customer experience.',
  focusAreas: [
    'Working collaboratively with a co-founder',
    'Understanding local business needs',
    'Developing practical software solutions',
    'Web development',
    'Software development',
    'Problem-solving',
    'Entrepreneurship',
  ],
  projectExamples: [
    {
      title: 'Pharmacy Management / ERP Software',
      summary: 'Built to digitalize and streamline everyday pharmacy operations.',
    },
    {
      title: 'Clinic Patient Entry & Booking System',
      summary: 'Created to organize patient registration and doctor appointment scheduling.',
    },
    {
      title: 'QR Digital Restaurant Menu',
      summary: 'Developed to give restaurant guests quick smartphone menu access via QR code.',
    },
  ],
};

export const ACHIEVEMENTS_PLACEHOLDERS: AchievementPlaceholder[] = [
  {
    id: 'academic-achievements',
    category: 'Academic Achievements',
    title: 'Academic Milestone Placeholder',
    issuerPlaceholder: 'Bhattadev University · Editable',
    datePlaceholder: 'Year (Editable)',
    descriptionPlaceholder:
      'Add semester honors, academic distinctions, or postgraduate research seminars here.',
  },
  {
    id: 'certificates',
    category: 'Certificates',
    title: 'Technical Certification Placeholder',
    issuerPlaceholder: 'Issuing Organization (Editable)',
    datePlaceholder: 'Year (Editable)',
    descriptionPlaceholder:
      'Add verified web development, software, or SEO management certificates once ready.',
  },
  {
    id: 'workshops',
    category: 'Workshops',
    title: 'Workshop Participation Placeholder',
    issuerPlaceholder: 'Host Institution / Event (Editable)',
    datePlaceholder: 'Year (Editable)',
    descriptionPlaceholder:
      'Document physics symposia, coding workshops, or entrepreneurship bootcamps attended.',
  },
  {
    id: 'technical-training',
    category: 'Technical Training',
    title: 'Technical Training Placeholder',
    issuerPlaceholder: 'Training Program (Editable)',
    datePlaceholder: 'Year (Editable)',
    descriptionPlaceholder:
      'Include specialized software, data management, or digital systems training completed.',
  },
  {
    id: 'awards',
    category: 'Awards',
    title: 'Awards & Recognition Placeholder',
    issuerPlaceholder: 'Awarding Body (Editable)',
    datePlaceholder: 'Year (Editable)',
    descriptionPlaceholder:
      'Add future academic awards, hackathon honors, or community recognitions here.',
  },
];

export const CONTACT_INFO = {
  ctaHeadline:
    "Have a business idea or need a digital solution? Let's build something useful together.",
  email: 'dipumazumdar2004@gmail.com',
  phone: '7086281540',
  linkedin:
    'https://www.linkedin.com/in/dipu-mazumdar-5bb40b37b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  githubPlaceholder: 'https://github.com/your-username',
  axioscriptWebsite: 'https://axioscript.ai.studio/',
  // Optional: Add a Formspree endpoint (e.g. 'https://formspree.io/f/your_id')
  // to receive form submissions directly when hosted statically on GitHub Pages.
  formspreeEndpoint: '',
};
