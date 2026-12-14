export const PERSONAL_INFO = {
  name: 'Tanish Sanchaniya',
  logo: 'TS.',
  designations: [
    'Full Stack Developer',
    'Web Developer',
    'Computer Science Student',
  ],
  tagline: 'Learning, building, and creating with technology.',
  intro:
    'BCA student (5th Semester Completed) and aspiring Full-Stack Developer based in Surat, Gujarat, India. Hands-on experience building and deploying live web applications, including client websites and full-stack systems.',
  email: 'sanchaniyatanish020@gmail.com',
  phone: '+91 8758449857',
  phoneHref: 'tel:+918758449857',
  whatsappHref: 'https://wa.me/918758449857',
  location: 'Katargam, Surat, Gujarat, India',
  github: 'https://github.com/sanchaniyatanish020-png',
  linkedin: 'https://www.linkedin.com/in/tanishsanchaniya020/',
  resumeUrl: './assets/resume/tanish_resume.pdf',
  avatarUrl: './assets/images/tanish.jpeg',
  availability: 'Available for Internships & Full-Stack Roles',
};

export const ABOUT_CONTENT = {
  heading: 'Beyond The Code.',
  paragraphs: [
    "I'm a Bachelor of Computer Applications (BCA) student at Sutex Bank College of Computer Application & Science, Surat, with my 5th semester completed. My focus is on building practical, real-world web applications that solve everyday problems.",
    'From developing a live travel agency platform for a real client to engineering a full-stack parking management system, I enjoy working across both frontend interfaces and backend logic.',
  ],
  pillars: [
    {
      title: 'Continuous Learner',
      description:
        'Constantly exploring modern web frameworks, backend architectures, and AI-assisted development workflows to level up my craft.',
      icon: 'Sparkles',
    },
    {
      title: 'Practical Builder',
      description:
        'Delivered two live web applications used outside the classroom, focusing on clean UI, server-side logic, and database integration.',
      icon: 'Code2',
    },
    {
      title: 'Career Driven',
      description:
        'Seeking a Software Development / Web Development Internship to contribute to real-world products and grow with an engineering team.',
      icon: 'Rocket',
    },
  ],
};

export const SKILLS_CATEGORIES = [
  {
    id: 'web',
    title: 'Web Development',
    skills: [
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'React.js', icon: 'devicon-react-original colored' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
      { name: 'PHP', icon: 'devicon-php-plain colored' },
      { name: 'ASP.NET', icon: 'devicon-dot-net-plain colored' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
      { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'C', icon: 'devicon-c-plain colored' },
      { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
      { name: 'Java', icon: 'devicon-java-plain colored' },
      { name: 'Python', icon: 'devicon-python-plain colored' },
    ],
  },
  {
    id: 'concepts',
    title: 'Concepts & Tools',
    skills: [
      { name: 'Git & GitHub', icon: 'devicon-github-original' },
      { name: 'Problem Solving', icon: null, lucide: 'Cpu' },
      { name: 'Prompt Engineering', icon: null, lucide: 'Terminal' },
      { name: 'AI-Assisted Dev', icon: null, lucide: 'Wand2' },
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Sutex Bank College of Computer Application & Science',
    period: '2024 – Present',
    status: '5th Semester Completed',
    description:
      'Focused on software engineering, web technologies, database management systems, and full-stack application development.',
    sgpa: [
      { sem: 'Sem 1', score: '7.82' },
      { sem: 'Sem 2', score: '8.00' },
      { sem: 'Sem 3', score: '8.00' },
      { sem: 'Sem 4', score: '7.91' },
      { sem: 'Sem 5', score: 'Pending' },
    ],
  },
  {
    id: 'hsc',
    degree: 'HSC (Class XII)',
    institution: 'Sarvajanik Vidhyalaya, Surat',
    period: '2024',
    status: '79%',
    description: 'Completed Higher Secondary education with strong foundation in mathematics and computer fundamentals.',
  },
  {
    id: 'ssc',
    degree: 'SSC (Class X)',
    institution: 'Sarvajanik Vidhyalaya, Surat',
    period: '2022',
    status: '77%',
    description: 'Completed Secondary School Certificate examination.',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'parkpro',
    title: 'ParkPro — Parking Management System',
    badge: 'Live Project',
    category: 'Full-Stack Web App',
    description:
      'Built a full-stack parking management system that handles daily parking operations end to end, including parking pass creation & renewal, QR code scanning, walk-in management, customer balance ledger (Khata), employee management, reports & dashboard, and multilingual support.',
    tech: ['React.js', 'Node.js', 'JavaScript', 'Database Integration'],
    features: [
      'Parking pass creation & renewal',
      'QR code scanning & walk-in management',
      'Customer balance ledger (Khata)',
      'Reports, dashboard & multilingual support',
    ],
    githubUrl: 'https://github.com/sanchaniyatanish020-png',
    liveUrl: null,
    featured: true,
  },
  {
    id: 'nehvisa',
    title: 'Nehvisa Holidays',
    badge: 'Live Client Project',
    category: 'Travel Agency Website',
    description:
      'Developed and launched a live website for a travel agency in Surat to showcase its domestic and international tour packages, destinations, and contact information across desktop and mobile devices.',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Domestic & international tour packages',
      'Responsive desktop & mobile experience',
      'Direct inquiry & contact integration',
    ],
    githubUrl: 'https://github.com/sanchaniyatanish020-png',
    liveUrl: 'https://www.nehvisaholidays.com/',
    featured: false,
  },
  {
    id: 'library',
    title: 'Library Management System',
    badge: 'Academic Project',
    category: 'College Full-Stack System',
    description:
      'Created a library management application for college to streamline day-to-day library operations, featuring book management, book issue and return, user management, search functionality, and an admin dashboard.',
    tech: ['ASP.NET', 'PHP', 'HTML', 'CSS', 'MySQL'],
    features: [
      'Book management & search functionality',
      'Book issue and return tracking',
      'Admin dashboard & user management',
    ],
    githubUrl: 'https://github.com/sanchaniyatanish020-png',
    liveUrl: null,
    featured: false,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    badge: 'Completed',
    category: 'Frontend Web App',
    description:
      'My personal developer portfolio built to showcase my education, technical skills, projects, and development journey with modern animations and responsive design.',
    tech: ['React.js', 'Framer Motion', 'Lenis', 'CSS3'],
    features: [
      'Smooth scroll with Lenis',
      'Framer Motion reveal & hover animations',
      'Interactive ambient spotlight & particles',
    ],
    githubUrl: 'https://github.com/sanchaniyatanish020-png/sanchaniyatanish020-png.github.io',
    liveUrl: 'https://sanchaniyatanish020-png.github.io/',
    featured: false,
  },
];
