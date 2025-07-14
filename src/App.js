
import React from 'react';
import './App.css';
import profile from './assets/profile.jpg';

function App() {
  return (
    <div className="App">
      <header className="fade-in">
        <img src={profile} alt="Nitin Sharma" className="profile-pic" />
        <h1>Nitin Sharma</h1>
        <p>DevOps Engineer | Cloud Enthusiast | Full-Stack Developer</p>
      </header>
      <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </nav>
      <main>
        <section id="about" className="fade-in">
          <h2>About Me</h2>
          <p>I'm a BE-CSE (Hons) student specializing in Cloud Computing. Passionate about automation, infrastructure as code,
             and building scalable DevOps solutions. Experienced with cloud platforms, CI/CD pipelines, and full-stack apps.</p>
        </section>
        <section id="skills" className="slide-in">
          <h2>Skills</h2>
          <ul>
            <li><strong>Languages:</strong> Python, Java, JavaScript, Bash</li>
            <li><strong>Tools:</strong> Docker, Kubernetes, Git, Jenkins, Ansible, Terraform</li>
            <li><strong>Platforms:</strong> AWS, Azure, GCP, Hostinger</li>
            <li><strong>Frameworks:</strong> React, Node.js, Express, JSP</li>
          </ul>
        </section>
        <section id="projects" className="fade-in">
          <h2>Projects</h2>
          <ul>
            <li><strong>CI/CD Pipeline:</strong> End-to-end pipeline with Jenkins, GitHub, Docker.</li>
            <li><strong>Cloud Hosted Web App:</strong> React app deployed on AWS EC2 & S3 with domain.</li>
            <li><strong>Vehicle Detection System:</strong> OpenCV + sensor integration for motion tracking.</li>
            <li><strong>E-Commerce Platform:</strong> Full-stack JSP site with product management dashboard.</li>
          </ul>
        </section>
        <section id="education" className="slide-in">
          <h2>Education</h2>
          <ul>
            <li>Chandigarh University (2021–2025), BE-CSE (HONS) Cloud – 8.0 CGPA</li>
            <li>RPS School – XII: 94%, X: 91.8%</li>
          </ul>
        </section>
        <section id="certifications" className="fade-in">
          <h2>Certifications</h2>
          <ul>
            <li>AWS Cloud Practitioner | Azure Administrator Associate | OCI Architect Associate</li>
            <li>IBM Cloud Security | Database Essentials – Coursera</li>
            <li>Palo Alto Cloud Security | GirlScript Summer of Code Contributor</li>
          </ul>
        </section>
        <section id="contact" className="fade-in">
          <h2>Contact</h2>
          <form action="https://formspree.io/f/manbwlgy" method="POST">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="_replyto" placeholder="Your Email" required />
            <textarea name="message" placeholder="Your Message" required></textarea>
            <button type="submit">Send</button>
          </form>
          <div className="socials">
            <a href="mailto:nitinsharma071102@gmail.com">Email</a> |
            <a href="https://github.com/nitinsharma0711">GitHub</a> |
            <a href="https://www.linkedin.com/in/nitinsharma0/">LinkedIn</a>
          </div>
        </section>
      </main>
      <footer>
        <p>© 2025 Nitin Sharma — Built with ❤️ in React & DevOps</p>
      </footer>
    </div>
  );
}

export default App;
