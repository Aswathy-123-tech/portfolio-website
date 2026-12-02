
      
import { useState } from 'react'
import Image from './assets/image.jpeg'
import degreeCert from './assets/Degree.jpeg'
import plustwoCert from './assets/Plustwo.jpeg'
import './App.css'
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaPython,
  FaGithub, FaLinkedin, FaTwitter, FaGraduationCap,
  FaExternalLinkAlt, FaDownload, FaTimes, FaEye,
  FaEnvelope, FaMapMarkerAlt, FaPhone,FaInstagram
} from 'react-icons/fa'

import {
  SiJavascript, SiTypescript, SiMongodb, SiFirebase,
  SiExpress, SiReact
} from 'react-icons/si'

// SKILLS
const skills = [
  { name: 'React', icon: <FaReact />, color: '#61dafb' },
  { name: 'React Native', icon: <SiReact />, color: '#61dafb' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#f7df1e' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178c6' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#68a063' },
  { name: 'Express', icon: <SiExpress />, color: '#ffffff' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47a248' },
  { name: 'Firebase', icon: <SiFirebase />, color: '#ffca28' },
  { name: 'HTML5', icon: <FaHtml5 />, color: '#e34f26' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572b6' },
  { name: 'Git', icon: <FaGitAlt />, color: '#f05032' },
]

// EDUCATION
const education = [
  {
    degree: 'Bachelor of Computer Application',
    school: 'DonBosco College',
    year: '2022 – 2025',
    desc: 'Graduated with honors. Focused on software engineering, data structures, and web technologies.',
    certificate: degreeCert
  },
  {
    degree: 'Higher Secondary (Science)',
    school: 'St. George HSS Velamcode',
    year: '2020 – 2022',
    desc: 'Completed higher secondary education with Science stream.',
    certificate: plustwoCert
  },
]

// EXPERIENCE
const experience = [
  {
    role: 'React Native Developer',
    company: 'AAKRI IMPACT PRIVATE LIMITED',
    year: 'Jan 2026 – Nov 2026',
    desc: 'Developed cross-platform mobile applications using React Native. Integrated REST APIs and managed application state using Redux. Worked on UI development, bug fixing, performance improvements, and collaborated with the development team on feature implementation.'
  },
  {
    role: 'MERN Stack Developer Intern',
    company: 'LUMINAR TECHNOLAB',
    year: 'May 2025 – Nov 2025',
    desc: 'Developed dynamic full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Designed responsive user interfaces, integrated frontend and backend components, and collaborated with the team on debugging, optimization, and deployment.'
  }
];
// PROJECTS
const projects = [
  {
    title: 'Waste Management Application',
    desc: 'Developed a cross-platform waste management application using React Native with separate User and Provider apps. Users can schedule waste pickup services, while providers can manage pickup requests. Implemented API integration, Redux state management, location-based features, and responsive UI.',
    tags: ['React Native', 'TypeScript', 'Redux', 'REST API', 'Firebase'],
    link: '#'
  },
  {
    title: 'HomeDecor – Interior Design Website',
    desc: 'Developed a full-stack interior design website where users can browse design collections, book design consultations, and estimate project costs. Built using the MERN stack with a responsive user interface.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
    link: '#'
  }
];
function App() {

  // Certificate modal state
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const openCertificate = (certificate) => {
    setSelectedCertificate(certificate)
  }

  const closeCertificate = () => {
    setSelectedCertificate(null)
  }

  return (
    <div className="container">

      {/* NAVBAR */}
            <nav className="navbar">
        <a href="#home" className="logo">
          Aswathy<span className="accent">.</span>dev
        </a>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
<section className="hero" id="home">

  <div className="hero-container">

    {/* LEFT CONTENT */}
    <div className="hero-text">

      <p className="greeting">HELLO, I'M</p>

      <h1>Aswathy Ks</h1>

      <h2 className="hero-role">
        React Native <span>Developer</span>
      </h2>

<p className="bio">
  React Native Developer skilled in building responsive mobile
  applications using React Native, JavaScript, TypeScript, and
  Redux, with knowledge of the MERN stack.
</p>
      <div className="hero-btns">

        <a href="#projects" className="btn-primary">
          View Projects
        </a>

        <a href="#contact" className="btn-outline">
          Contact Me
        </a>

        <a href="/Aswathy-ks.pdf"
           download="Aswathy-ks.pdf"
           className="btn-outline">
          <FaDownload /> Resume
        </a>

      </div>

      <div className="socials">

        <a href="https://github.com/Aswathy-123-tech"
           target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="YOUR_LINKEDIN_URL"
           target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>

        <a href="YOUR_TWITTER_URL"
           target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>

      </div>

    </div>
    {/* RIGHT CARTOON ILLUSTRATION */}
    <div className="hero-illustration">

      <svg viewBox="0 0 600 500"
           xmlns="http://www.w3.org/2000/svg"
           className="developer-svg">

        <defs>
          <linearGradient id="laptop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B5CF6"/>
            <stop offset="100%" stopColor="#22D3EE"/>
          </linearGradient>

          <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A78BFA"/>
            <stop offset="100%" stopColor="#6366F1"/>
          </linearGradient>
        </defs>
   {/* BACKGROUND CIRCLE */}
        <circle cx="300" cy="245" r="190"
                fill="#5535B9" opacity="0.16"/>

        <circle cx="300" cy="245" r="150"
                fill="#22D3EE" opacity="0.07"/>

        {/* CODE CARD */}
        <rect x="65" y="85" width="145" height="95"
              rx="15" fill="#29266F"
              stroke="#8B5CF6" strokeWidth="3"/>

        <text x="105" y="145" fill="#22D3EE"
              fontSize="36" fontWeight="bold">
          {"</>"}
        </text>

        {/* JS CARD */}
        <rect x="400" y="75" width="115" height="75"
              rx="14" fill="#29266F"
              stroke="#22D3EE" strokeWidth="2"/>

        <text x="435" y="123" fill="#FACC15"
              fontSize="32" fontWeight="bold">
          JS
        </text>

        {/* PLANT */}
        <path d="M105 400 L105 330"
              stroke="#22D3EE" strokeWidth="5"/>

        <ellipse cx="88" cy="345" rx="15" ry="30"
                 fill="#22D3EE"
                 transform="rotate(-40 88 345)"/>

        <ellipse cx="125" cy="325" rx="15" ry="28"
                 fill="#A78BFA"
                 transform="rotate(40 125 325)"/>

        <path d="M75 400 L135 400 L125 445 L85 445 Z"
              fill="#8B5CF6"/>

        {/* PERSON'S HEAD */}
        <circle cx="315" cy="170" r="65"
                fill="#F6B89B"/>

        {/* HAIR */}
        <path d="M255 168
                 C235 90 290 70 340 100
                 C395 105 390 165 370 190
                 L365 145
                 C335 165 285 145 260 190 Z"
              fill="#25214D"/>

        {/* FACE */}
        <circle cx="292" cy="175" r="5" fill="#25214D"/>
        <circle cx="340" cy="175" r="5" fill="#25214D"/>

        <path d="M300 200 Q315 213 333 199"
              fill="none" stroke="#A64F65"
              strokeWidth="4" strokeLinecap="round"/>
       {/* BODY */}
        <path d="M235 245
                 Q240 220 280 220
                 L355 220
                 Q395 225 410 275
                 L425 360
                 L210 360 Z"
              fill="url(#shirt)"/>

        {/* NECK */}
        <rect x="292" y="215" width="45" height="40"
              rx="12" fill="#F6B89B"/>

        {/* LEFT ARM */}
        <path d="M245 260
                 Q200 280 215 335
                 L275 340"
              fill="none" stroke="#A78BFA"
              strokeWidth="30" strokeLinecap="round"/>

        {/* RIGHT ARM */}
        <path d="M380 265
                 Q420 285 390 335
                 L350 340"
              fill="none" stroke="#A78BFA"
              strokeWidth="30" strokeLinecap="round"/>

        {/* LAPTOP */}
        <rect x="195" y="300" width="230" height="145"
              rx="14" fill="url(#laptop)"/>

        <rect x="207" y="312" width="206" height="120"
              rx="8" fill="#17194E"/>

        {/* LAPTOP CODE */}
        <text x="230" y="350" fill="#22D3EE"
              fontSize="18">
          {"<ReactNative />"}
        </text>

        <rect x="230" y="365" width="125" height="6"
              rx="3" fill="#8B5CF6"/>

        <rect x="230" y="380" width="95" height="6"
              rx="3" fill="#22D3EE"/>

        <rect x="230" y="395" width="145" height="6"
              rx="3" fill="#8B5CF6"/>

        <path d="M175 445 L445 445 L465 460
                 Q465 468 450 468 L170 468
                 Q155 468 160 460 Z"
              fill="#A5B4FC"/>

        {/* DECORATIVE DOTS */}
        <circle cx="470" cy="220" r="12" fill="#22D3EE"/>
        <circle cx="155" cy="225" r="8" fill="#A78BFA"/>
        <circle cx="450" cy="180" r="6" fill="#FACC15"/>

      </svg>

    </div>

  </div>

</section>
     <section className="section about-section" id="about">
        <div className="about-container">
          <div className="about-content">
            <h3 className="section-title">About Me</h3>
<p>
  I am a passionate developer with experience in building
  cross-platform mobile applications using React Native.
  I enjoy creating user-friendly interfaces and practical solutions.
</p>

<p>
  I have hands-on experience with JavaScript, TypeScript, Redux,
  REST APIs, and Firebase. I also completed an internship in
  MERN Stack Development, gaining knowledge of full-stack
  web development using MongoDB, Express.js, React, and Node.js.
</p>

<p>
  I am always eager to learn new technologies, improve my skills,
  and build meaningful digital solutions.
</p>
          </div>
          <div className="about-image">
            <img
              src="/about.svg"
              alt="Illustration of a developer working at a desk"
              loading="lazy"
            />
          </div>
        </div>
      </section>
            <section className="section" id="education">

        <div className="section-heading-row">
          <div className="section-heading-copy">
            <h3 className="section-title">Education</h3>
            <p className="section-subtitle">
              My academic background and qualifications
            </p>
          </div>
          <img
            src="/education.svg"
            alt="Graduation illustration"
            className="section-illustration"
            loading="lazy"
          />
        </div>

        <div className="edu-list">

          {education.map((e) => (

            <div key={e.degree} className="edu-card">

              <div className="edu-icon">
                <FaGraduationCap />
              </div>

              <div className="edu-content">

                <span className="edu-year">{e.year}</span>

                <h4>{e.degree}</h4>

                <p className="edu-school">{e.school}</p>

                <p className="edu-desc">{e.desc}</p>

                <button
                  className="certificate-btn"
                  onClick={() => openCertificate(e)}
                >
                  <FaEye />
                  View Certificate
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

            {/* EXPERIENCE */}
      <section className="section" id="experience">

        <div className="section-heading-row">
          <div className="section-heading-copy">
            <h3 className="section-title">Experience</h3>
            <p className="section-subtitle">My professional journey</p>
          </div>
          <img
            src="/experience.svg"
            alt="Professional working illustration"
            className="section-illustration"
            loading="lazy"
          />
        </div>

        <div className="edu-list">

          {experience.map((e) => (

            <div key={e.role} className="edu-card">

              <div className="edu-icon">
                <FaReact />
              </div>

              <div className="edu-content">

                <span className="edu-year">{e.year}</span>

                <h4>{e.role}</h4>

                <p className="edu-school">{e.company}</p>

                <p className="edu-desc">{e.desc}</p>

              </div>

            </div>

          ))}

        </div>

      </section>
     {/* SKILLS */}
      <section className="section" id="skills">

        <div className="section-heading-row">
          <div className="section-heading-copy">
            <h3 className="section-title">Skills</h3>
            <p className="section-subtitle">
              Technologies and tools I work with
            </p>
          </div>
          <img
            src="/skills.svg"
            alt="Programming and technology illustration"
            className="section-illustration"
            loading="lazy"
          />
        </div>

        <div className="skills-grid">

          {skills.map((s) => (

            <div key={s.name} className="skill-card">

              <span
                className="skill-icon"
                style={{ color: s.color }}
              >
                {s.icon}
              </span>

              <span className="skill-name">
                {s.name}
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">

        <div className="section-heading-row">
          <div className="section-heading-copy">
            <h3 className="section-title">Projects</h3>
            <p className="section-subtitle">Some of my recent work</p>
          </div>
          <img
            src="/projects.svg"
            alt="Web and mobile development illustration"
            className="section-illustration"
            loading="lazy"
          />
        </div>

        <div className="projects-grid">

          {projects.map((p) => (

            <div key={p.title} className="project-card">

              <h4>{p.title}</h4>

              <p>{p.desc}</p>

              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>

              {/* <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="card-link"
              >
                View Project <FaExternalLinkAlt />
              </a> */}

            </div>

          ))}

        </div>

      </section>


      {/* CONTACT */}
      <section className="section" id="contact">
        <h3 className="section-title">Get In Touch</h3>
        <p className="section-subtitle">Have an opportunity or project in mind? Feel free to reach out.</p>

        <div className="contact-cards">
          <a href="mailto:aswathyks1303@gmail.com" className="contact-card">
            <span className="contact-card-icon"><FaEnvelope /></span>
            <span className="contact-card-label">Email</span>
            <span className="contact-card-value">aswathyks1303@gmail.com</span>
          </a>

          <a href="https://www.linkedin.com/in/aswathykss" target="_blank" rel="noreferrer" className="contact-card">
            <span className="contact-card-icon"><FaLinkedin /></span>
            <span className="contact-card-label">LinkedIn</span>
            <span className="contact-card-value">linkedin.com/in/aswathykss</span>
          </a>

          <a href="https://github.com/Aswathy-123-tech" target="_blank" rel="noreferrer" className="contact-card">
            <span className="contact-card-icon"><FaGithub /></span>
            <span className="contact-card-label">GitHub</span>
            <span className="contact-card-value">github.com/Aswathy-123-tech</span>
          </a>

          <div className="contact-card">
            <span className="contact-card-icon"><FaMapMarkerAlt /></span>
            <span className="contact-card-label">Location</span>
            <span className="contact-card-value">Kerala, India</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-socials">
          <a href="https://github.com/Aswathy-123-tech" aria-label="GitHub">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/aswathykss" aria-label="LinkedIn">
            <FaLinkedin />
          </a>

          <a href="https://www.instagram.com/_._.aswathy_/" aria-label="Twitter">
            <FaInstagram />
          </a>
        </div>

        <p>© 2026 Aswathy ks · Built with React & Vite</p>

      </footer>

      {/* CERTIFICATE MODAL */}
      {selectedCertificate && (

        <div
          className="certificate-overlay"
          onClick={closeCertificate}
        >

          <div
            className="certificate-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">

              <div>
                <h3>{selectedCertificate.degree}</h3>
                <p>{selectedCertificate.school}</p>
              </div>

              <button
                className="modal-close"
                onClick={closeCertificate}
                aria-label="Close certificate"
              >
                <FaTimes />
              </button>

            </div>

            <div className="certificate-preview">

              <img
                src={selectedCertificate.certificate}
                alt={`${selectedCertificate.degree} certificate`}
              />

            </div>

            <div className="modal-footer">

              {/* <a
                href={selectedCertificate.certificate}
                download
                className="btn-primary"
              >
                <FaDownload />
                Download Certificate
              </a> */}

              <button
                className="btn-outline"
                onClick={closeCertificate}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default App