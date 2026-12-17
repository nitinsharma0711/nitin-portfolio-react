import React from 'react';
import profile from './assets/profile.jpg';

const experience = [
  {
    role: 'Graduate Engineer Trainee (AI Developer)',
    company: 'Polyplastics Industries (India) Pvt. Ltd.',
    period: 'Present',
    details: [
      'Assisted in building real-time computer vision pipelines with YOLO, OpenCV, and PyTorch to accelerate automated surface and dimensional inspection on automotive production lines.',
      'Developed an Industry 4.0 analytics dashboard with Streamlit and Grafana. It streams live telemetry through MQTT and FastAPI and visualizes injection pressure, shot counts, and cycle times for real-time anomaly detection.',
      'Work on speech recognition and synthesis, including Google Speech-to-Text, and use Google Cloud Natural Language for entity analysis and Google Document AI to automate document processing.',
    ],
  },
  {
    role: 'Development Trainee',
    company: 'OrangeMantra',
    period: 'July–August 2025',
    details: [
      'Developed, tested, and fine-tuned machine learning and large language models with Python, PyTorch, and Hugging Face to improve output relevance and accuracy.',
      'Built data preprocessing pipelines, packaged model services with Docker, and integrated REST APIs using FastAPI.',
      'Helped implement retrieval-augmented generation (RAG) and vector search with LangChain to improve context retrieval and streamline inference.',
    ],
  },
];

const projects = [
  {
    id: 'proposal-assistant',
    title: 'GenAI Proposal Assistant',
    tags: 'Amazon Bedrock / RAG / AWS CDK',
    description: 'Deployed and adapted an Amazon Bedrock reference architecture to generate proposal and presentation content from source documents. Provisioned the RAG stack with AWS CDK, OpenSearch, DynamoDB, and Lambda, then configured the workspace, embedding model, and LLM integration.',
  },
  {
    id: 'aivao',
    title: 'AIVAO',
    subtitle: 'AI-Powered Customer Complaint Management System',
    tags: 'LangGraph / Groq / FastAPI / React',
    description: 'Built AI agents with LangGraph and Groq-hosted LLMs to triage and route customer complaints for a pharmaceutical quality management system. Built the backend with Python and FastAPI and the frontend with React 18 and Redux Toolkit, backed by SQLite and PostgreSQL.',
  },
  {
    id: 'student-performance',
    title: 'Student Performance Insight',
    tags: 'MLOps / Flask / CI/CD / AWS',
    description: 'Built an end-to-end pipeline to predict student performance, from data preprocessing to training linear regression, XGBRegressor, and decision tree models. Added a Flask interface and deployed the application to AWS using GitHub Actions for CI/CD.',
  },
];

const skills = [
  'Machine Learning', 'Python', 'AWS Ecosystem', 'Generative AI', 'SQL', 'LangChain & LangGraph',
  'Computer Vision', 'TensorFlow & PyTorch', 'Tableau & Power BI', 'Data Science',
  'FastAPI & Docker', 'PostgreSQL & Vector Databases',
];

const certifications = [
  'Oracle Cloud Infrastructure Architect Associate',
  'OCI 2024 Generative AI Certified Professional',
  'AWS Cloud Practitioner Essentials',
  'Cloud Security Foundations (Palo Alto Networks)',
];

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top">Nitin Sharma</a>
          <nav aria-label="Portfolio sections">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" className="shell" tabIndex={-1}>
        <section id="about" className="hero" aria-labelledby="name">
          <div>
            <h1 id="name">Nitin Sharma</h1>
            <p className="role">AI Developer</p>
            <p className="intro">I build Python-based tools that use machine learning to inspect automotive parts, work with documents, and route customer complaints. My experience spans real-time computer vision on production lines, document-based generative AI, and deploying models through APIs.</p>
            <div className="hero-actions">
              <a className="button" href="#projects">View projects</a>
              <a href="#contact">Get in touch</a>
            </div>
          </div>
          <div className="portrait">
            <img src={profile} alt="Nitin Sharma" width="200" height="200" />
          </div>
        </section>

        <section id="ai-focus" className="resume-section">
          <h2>What I Build</h2>
          <ul className="focus-list">
            <li><strong>Computer vision:</strong> Helped build real-time defect detection with YOLO, OpenCV, and PyTorch for <a href="#experience">automotive production lines</a>.</li>
            <li><strong>Generative AI and search:</strong> Adapted a <a href="#proposal-assistant">Bedrock RAG pipeline</a> to turn source documents into proposal and presentation content.</li>
            <li><strong>AI agents and APIs:</strong> Used LangGraph and FastAPI to <a href="#aivao">triage and route customer complaints</a> in a pharmaceutical quality management system.</li>
          </ul>
        </section>

        <section id="experience" className="resume-section">
          <h2>Experience</h2>
          {experience.map(({ role, company, period, details }) => (
            <article className="experience-row" key={company}>
              <div>
                <h3>{role}</h3>
                <p className="company">{company}</p>
                <p className="metadata">{period}</p>
                <ul className="details">{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className="resume-section">
          <h2>Selected Projects</h2>
          <div className="project-list">
            {projects.map(({ id, title, subtitle, tags, description }) => (
              <article className="project" id={id} key={id}>
                <h3>{title}</h3>
                {subtitle && <p className="company">{subtitle}</p>}
                <p className="metadata">{tags}</p>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="resume-section">
          <h2>Skills</h2>
          <ul className="skills">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </section>

        <div className="credentials">
          <section id="education" className="resume-section">
            <h2>Education</h2>
            <article>
              <h3>Chandigarh University</h3>
              <p>Bachelor of Engineering in Computer Science</p>
              <p className="metadata">2021–2025 · Mohali · 8.0 CGPA</p>
            </article>
            <article>
              <h3>Rao Pahalad Singh Sr. Sec School</h3>
              <p>Senior Secondary (Class XII, Non-Medical)</p>
              <p className="metadata">2021 · Mahendragarh · 94%</p>
            </article>
          </section>
          <section id="certifications" className="resume-section">
            <h2>Certifications</h2>
            <ul className="details">{certifications.map(certification => <li key={certification}>{certification}</li>)}</ul>
          </section>
        </div>

        <section id="contact" className="resume-section">
          <h2>Contact</h2>
          <div className="contact-grid">
            <address className="contact-links">
              <a href="mailto:nitinsharma071102@gmail.com">nitinsharma071102@gmail.com</a>
              <a href="tel:+918901025239">+91 89010 25239</a>
              <a href="https://www.linkedin.com/in/nitinsharma0/">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href="https://github.com/nitinsharma0711">GitHub <span aria-hidden="true">↗</span></a>
            </address>
            <form action="https://formspree.io/f/manbwlgy" method="POST">
              <label>Your name<input name="name" autoComplete="name" required /></label>
              <label>Your email<input type="email" name="_replyto" autoComplete="email" required /></label>
              <label>Message<textarea name="message" rows="4" required /></label>
              <button className="button" type="submit">Send message <span aria-hidden="true">↗</span></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="shell site-footer">
        <span>Nitin Sharma</span>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}

export default App;
