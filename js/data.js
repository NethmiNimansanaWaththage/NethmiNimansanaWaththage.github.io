/* ==========================================================
   EDIT THIS FILE to change anything on the site.
   Images: drop files into assets/projects/ using the names below.
   ========================================================== */

const CONFIG = {
  // 1) Email notifications: free key from https://web3forms.com (see README)
  web3formsKey: '9da4d12a-5bba-4321-b0a6-4ef833ceb75e',
  // 2) Google Sheet log: your Apps Script web app URL
  sheetUrl: 'https://script.google.com/macros/s/AKfycbx5Dd8lNjdCgYYKRc1_L0TATZKSRqkQyPC7_cg-h20aldGoJvL8cKG8GwI9Br0uLHTeaw/exec',
  email: 'waththagenethminimansana@gmail.com',
  cv: 'assets/Nethmi_Nimansana_CV.pdf'
};

// Leave a link as '' to hide it. WhatsApp format: https://wa.me/94XXXXXXXXX
const LINKS = {
  whatsapp: 'https://wa.me/94789923790',
  linkedin: 'https://www.linkedin.com/in/nethmi-nimansana-waththage-b3053934b?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  instagram: 'https://www.instagram.com/nethmi_nimansana?stkn=MW5icm1rd3NoeTBxNA%3D%3D&utm_source=qr',
  facebook: 'https://www.facebook.com/profile.php?id=100093713042156&mibextid=wwXIfr&mibextid=wwXIfr',
  github: 'https://github.com/NethmiNimansanaWaththage',
  gmail: 'mailto:' + CONFIG.email
};

const ROLES = ['Data Science enthusiast', 'AI and ML learner', 'full-stack developer'];

const FACTS = ['BSc Maths and CS, 2025 to now', 'CIMA undergraduate', 'Ex-intern, Bank of Ceylon'];

const JOURNEY = [
  { type: 'edu', year: '2019', title: 'O/Level, 9 A passes', org: 'Sujatha Vidyalaya, Matara', text: 'Completed the Ordinary Level examination with 9 A passes.' },
  { type: 'edu', year: '2023', title: 'A/Level, Maths stream', org: 'Sujatha Vidyalaya, Matara', text: 'Passed the Advanced Level in the Maths stream with B, B and C.' },
  { type: 'exp', year: '2024', title: 'Intern', org: 'Bank of Ceylon, Matara (6 months)', text: 'Worked across loans, assets and finance in a live branch.' },
  { type: 'edu', year: '2024', title: 'Diploma in IT', org: 'Esoft Metro Campus', text: 'Core IT and software development foundations.' },
  { type: 'pro', year: '2024 to now', title: 'CIMA undergraduate', org: 'Chartered Institute of Management Accountants', text: 'Management accounting and finance, studied alongside my degree.' },
  { type: 'edu', year: '2025 to now', title: 'BSc in Mathematics and Computer Science', org: 'University of Sri Jayewardenepura', text: 'Mathematical foundations paired with computer science, the base for my data science and ML work.' }
];
const JOURNEY_TABS = { all: 'All', edu: 'Education', exp: 'Experience', pro: 'Professional' };

// ['Label', 'devicon-name']  |  'g:glyph' = badge  |  'u:url' = custom image
const SKILLS = [
  { name: 'Frontend', items: [['HTML','html5'],['CSS','css3'],['JavaScript','javascript'],['TypeScript','typescript'],['Tailwind CSS','tailwindcss'],['React.js','react'],['Next.js','nextjs',1],['Vue.js','vuejs'],['Angular','angular']] },
  { name: 'Backend', items: [['Java','java'],['Python','python'],['C','c'],['C#','csharp'],['Spring Boot','spring'],['Node.js','nodejs'],['Express.js','express',1],['PHP','php']] },
  { name: 'Database', items: [['MongoDB','mongodb'],['MySQL','mysql'],['PostgreSQL','postgresql']] },
  { name: 'DevOps and tools', items: [['Git','git'],['GitHub','github',1],['AWS','amazonwebservices',1],['CI/CD','g:CI'],['Postman','postman'],['VS Code','vscode'],['IntelliJ','intellij'],['Vite','vitejs'],['Axios','u:https://cdn.simpleicons.org/axios/5A29E4'],['REST API','g:API']] },
  { name: 'Maths, data science and ML', items: [['Data Structures and Algorithms','g:DSA'],['Statistics','g:σ'],['Data Analysis','g:▤'],['Linear Algebra','g:[A]'],['Calculus','g:∫'],['Python for DS','python'],['Probability','g:P(x)']] }
];

// Project images: assets/projects/<id>.jpg (optional). Empty live/code hides that button.
// liveLabel changes the text of the demo button. "points" fill the detail pop-up.
const PROJECTS = [
  { id: 'unilearn', kind: 'Full-stack and AI', title: 'UniLearn', text: 'A web application for managing and organising learning resources, with AI support from the Google Gemini API.',
    points: ['Backend in Java with Spring Boot, Spring Security and MongoDB Atlas','Frontend in React and Vite, talking to the API through Axios','AI chat with Ask, Summarise and Quiz modes powered by Gemini','Drag-and-drop file upload and resource filtering','Deployed with Docker on Render, frontend on Vercel'],
    tags: ['Spring Boot','Spring Security','MongoDB Atlas','React','Vite','Axios','Gemini API','Docker','Render','Vercel'],
    live: 'https://unilearn-wyu2.vercel.app/', code: 'https://github.com/NethmiNimansanaWaththage/unilearn' },
  { id: 'unifind', kind: 'Full-stack and AI', title: 'UniFind', text: 'A web application that makes it easier to search for lost items, report found items and claim them.',
    points: ['Backend in Java with Spring Boot, Spring Security and MongoDB Atlas','Frontend in React and Vite, talking to the API through Axios','AI features powered by the Google Gemini API','Deployed with Docker on Render, frontend on Vercel'],
    tags: ['Spring Boot','Spring Security','MongoDB Atlas','React','Vite','Axios','Gemini API','Docker','Render','Vercel'],
    live: 'https://campusfind-frontend-five.vercel.app/', code: 'https://github.com/NethmiNimansanaWaththage/Lost-Found-Portal' },
  { id: 'taskflow', kind: 'Full-stack', title: 'TaskFlow', text: 'A simple task management application for planning and tracking your tasks.',
    points: ['Backend in Java with Spring Boot 3 and Spring Data JPA','Frontend in React and Vite, talking to the API through Axios','H2 database for development and PostgreSQL for production','Frontend hosted on Netlify'],
    tags: ['Spring Boot 3','Spring Data JPA','React','Vite','Axios','H2','PostgreSQL','Netlify'],
    live: 'https://taskflowtomanageyourtasks.netlify.app/', code: 'https://github.com/NethmiNimansanaWaththage/Task-Flow' },
  { id: 'lifelink', kind: 'Full-stack', title: 'LifeLink', text: 'A blood donation management system that handles the whole donation process in one place.',
    points: ['Backend written in PHP','Frontend built with HTML, CSS and JavaScript','MySQL database','Demo walkthrough shared on LinkedIn'],
    tags: ['PHP','HTML','CSS','JavaScript','MySQL'],
    live: 'https://www.linkedin.com/posts/nethmi-nimansana-waththage-b3053934b_blooddonation-webdevelopment-php-activity-7446873973298012160-F0UI', liveLabel: 'LinkedIn demo',
    code: 'https://github.com/NethmiNimansanaWaththage/Blood_Donation_Management--Fullstack' },
  { id: 'flood-aid', kind: 'Web platform', title: 'Flood Aid', text: 'A web platform that coordinates flood relief donations, from supplies to the communities that need them.',
    points: ['Manage donations and track essential supplies','Connect donors with relief efforts','Monitor how resources are distributed to affected communities','Demo walkthrough shared on LinkedIn'],
    tags: ['PHP','HTML','CSS'],
    live: 'https://www.linkedin.com/posts/manusha-vishmika-b3975a392_php-mysql-webdevelopment-activity-7512414929065467904-zcea', liveLabel: 'LinkedIn demo',
    code: 'https://github.com/NethmiNimansanaWaththage/flood-relief-management' },
  { id: 'jobme', kind: 'AI and ML', title: 'JobMe', text: 'A job posting AI system that automates and simplifies how job applications are evaluated.',
    points: ['Python and AI/ML techniques for intelligent analysis of applications','Data processing with Pandas and NumPy, models with scikit-learn','User-friendly interface built with Streamlit'],
    tags: ['Python','Streamlit','scikit-learn','Pandas','NumPy'],
    live: '', code: 'https://github.com/NethmiNimansanaWaththage/AI-Job-Application-Web' },
  { id: 'scam-detector', kind: 'AI and ML', title: 'Scam Detector', text: 'An AI scam detection system that analyses message text to flag potential scams.',
    points: ['Python and machine learning for text analysis','Data processing and model development with scikit-learn, Pandas and NumPy','Interactive web interface built with Streamlit','Model resources from Hugging Face'],
    tags: ['Python','Machine Learning','Streamlit','Hugging Face','scikit-learn','Pandas','NumPy'],
    live: 'https://ai-scam-detectorgit-y79mpdgdvymt4aej2fujem.streamlit.app/', code: 'https://github.com/NethmiNimansanaWaththage/AI-scam-detector' },
  { id: 'meowsical', kind: 'Frontend', title: 'Meowsical Clothing', text: 'My first-ever web development project: a clothing retail website built from scratch.',
    points: ['Built completely from scratch with HTML, CSS and JavaScript','User-friendly interface with responsive design and interactive elements','Gave me a strong foundation in front-end development'],
    tags: ['HTML','CSS','JavaScript','Netlify'],
    live: 'https://flourishing-paletas-30dbba.netlify.app/', code: '' },
  { id: 'data-science', kind: 'Data science', title: 'Data Science Projects', text: 'Work I am currently doing in AI and machine learning.',
    points: ['Ongoing AI and ML tasks and notebooks','Work in progress, with new tasks added as I complete them'],
    tags: ['Python','AI','Machine Learning'],
    live: '', code: 'https://github.com/NethmiNimansanaWaththage/OIBSIP' }
];

// Certificates. Optional image: assets/certs/<id>.jpg. Paste each link into url.
const CERT_CATS = { all: 'All', cs: 'Computer science', mgmt: 'Management and economics', ds: 'Data science and ML' };
const CERTS = [
  { id: 'css-html-js', cat: 'cs', issuer: 'LinkedIn Learning', title: 'HTML, CSS and JavaScript', url: 'https://www.linkedin.com/learning/certificates/b0bd70147826cc0f15e7696d2f7e4295190babc9ea3fa2c712d8ab139e113e02?trk=share_certificate' },
  { id: 'bootstrap5', cat: 'cs', issuer: 'LinkedIn Learning', title: 'Bootstrap 5 Essentials', url: 'https://www.linkedin.com/learning/certificates/396f8467c88a0d13284e32356761c0692b5b2d82a8d512cca8a4020fb1af2a52?trk=share_certificate' },
  { id: 'nodejs', cat: 'cs', issuer: 'LinkedIn Learning', title: 'Node.js', url: 'https://www.linkedin.com/learning/certificates/c39eaea86204d12cae54e05019202eaa46fbe52688851d851128b594bac7c35b?trk=share_certificate' },
  { id: 'java-oop', cat: 'cs', issuer: 'LinkedIn Learning', title: 'Java OOP', url: '' },
  { id: 'managerial-accounting', cat: 'mgmt', issuer: 'LinkedIn Learning', title: 'Managerial Accounting', url: 'https://www.linkedin.com/learning/certificates/6e0fb72acfcaa450b4e7ba8986a0561f9bf48dccac1140df82b52f3f40c3ff7d/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BFpq34Bq9TZuyBWJFFtVFqw%3D%3D' },
  { id: 'managerial-economics', cat: 'mgmt', issuer: 'LinkedIn Learning', title: 'Managerial Economics', url: 'https://www.linkedin.com/learning/certificates/08e518430f4b60ee2cc3bc5f20932320ed889607cea1a6d082784fd9a965577c/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BFpq34Bq9TZuyBWJFFtVFqw%3D%3D' },
  { id: 'spring6withspringboot3', cat: 'cs', issuer: 'LinkedIn Learning', title: 'Spring 6 with Spring Boot 3', url: 'https://www.linkedin.com/learning/certificates/50f3d84e03e0b5ad4f91cd74056e5683a9ee99bac6c58d1d2e3ef6d6665fff46?trk=share_certificate' },
  { id: 'change-management', cat: 'mgmt', issuer: 'LinkedIn Learning', title: 'Change Management Professional Certification', url: 'https://www.linkedin.com/learning/certificates/ff26e7c870d2d25e6c7d9b7a1ee14c2cf5ce9eac0b4a09671170b920c5d99f2b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BFpq34Bq9TZuyBWJFFtVFqw%3D%3D' },
  { id: 'webdesign-beginners', cat: 'cs', issuer: 'University of Moratuwa', title: 'Web Design for Beginners', url: 'https://open.uom.lk/lms/mod/customcert/verify_certificate.php?code=bvLqEFsBZA&qrcode=1' },
  { id: 'business-analysis', cat: 'mgmt', issuer: 'LinkedIn Learning', title: 'Business Analysis Techniques', url: 'https://www.linkedin.com/learning/certificates/370d4667cdabc4ff7367e26ad45b7cc2caf881429fc3d33c518b83fbf1c8264f/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BFpq34Bq9TZuyBWJFFtVFqw%3D%3D' },
  { id: 'react-angular', cat: 'cs', issuer: 'LinkedIn Learning', title: 'React and Angular', url: 'https://www.linkedin.com/learning/certificates/237fe8e8197967ed7aa4d99ee2169d7dfad4f2f36ff8aa833fa10a3ab6401ea7?trk=share_certificate' },
  { id: 'os-linux', cat: 'cs', issuer: 'Cisco', title: 'Operating Systems: Linux', url: 'https://www.credly.com/badges/1e1efcd8-a171-47a0-a16d-5ed7ed120b63/linked_in_profile' },
  { id: 'python-beginners', cat: 'cs', issuer: 'University of Moratuwa', title: 'Python for Beginners', url: 'https://open.uom.lk/lms/mod/customcert/verify_certificate.php?contextid=4776&code=B7KBGMbKue&qrcode=1' },
  { id: 'data-analytics', cat: 'ds', issuer: 'Microsoft', title: 'Career Skills in Data Analytics', url: 'https://www.linkedin.com/learning/certificates/7f8186f748817237bfe7d44254158884b22a75009547eaa4d1ee5e3f4b2f97cc/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BFpq34Bq9TZuyBWJFFtVFqw%3D%3D' },
  { id: 'data-analysis', cat: 'ds', issuer: 'Microsoft', title: 'Data Analysis by Microsoft', url: 'https://www.linkedin.com/learning/certificates/7f8186f748817237bfe7d44254158884b22a75009547eaa4d1ee5e3f4b2f97cc/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BFpq34Bq9TZuyBWJFFtVFqw%3D%3D' }
];

// Societies, clubs and volunteering. Add more objects to this list.
const MEMBERSHIPS = [
  { org: 'IEEE Student Branch University of Sri Jayewardenepura', role: 'Finance Committee member', text: 'Serving on the finance committee.' }
];

// Your blog. Add a url to enable the button. Optional posts show as cards.
const BLOG = {
  name: 'IT with niko',
  text: 'My blog, where I share what I am learning and building.',
  url: 'https://itwithniko.blogspot.com/',
  posts: [
    { title: 'How face recognition works', url: 'https://itwithniko.blogspot.com/2026/10/how-face-recognition-works-have-you.html' },
    { title: 'Why choosing right data structure matters', url: 'https://itwithniko.blogspot.com/2026/10/why-choosing-right-data-structure.html' },
    { title: 'How mathematics help in programming', url: 'https://itwithniko.blogspot.com/2026/10/how-mathematics-helps-computers-find.html' }
  ] // example: { title: 'My first post', url: 'https://...' }
};
