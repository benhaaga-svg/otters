import '../styles/main.css';

function Resume() {
  return (
    <div className="resume-page">
      <div className="container">
        <header id="resume-header">
          <h1 className="resume-title">Ben Haaga's Resume</h1>
          <p className="resume-subtitle">Software Developer</p>
        </header>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <ul>
            <li className="navigate"><a href="#experience">Experience</a></li>
            <li className="navigate"><a href="#skills">Skills</a></li>
            <span className="separator">|</span>
            <li className="navigate"><a href="#education">Education</a></li>
            <li className="navigate"><a href="#awards">Awards</a></li>
            <span className="separator">|</span>
            <li className="navigate"><a href="#languages">Languages</a></li>
            <li className="navigate"><a href="#volunteer">Volunteer</a></li>
          </ul>
        </nav>

        {/* Contact Section */}
        <div className="profile-section">
          <img src="/1658043330338.jpg" alt="Ben Haaga" className="profile-image" />
          <div className="profile-info">
            <h2 id="berry-name">Ben Haaga</h2>
            <p className="job-title">Software Developer</p>
            <p className="bio">
              <strong>Email:</strong> benhaaga@gmail.com<br />
              <strong>Phone:</strong> (801) 509-4456<br />
              <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/benjamin-haaga-8702611ab/" target="_blank" rel="noopener noreferrer">Benjamin Haaga</a>
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="resume-content">
          {/* Experience Section */}
          <section id="experience" className="resume-section">
            <h3 className="section-title"><span className="bold">Professional Experience</span></h3>
            <div className="job-entry">
              <h4 className="job-position">Lead Software Developer</h4>
              <p className="job-duration">August 2021 - July 2022</p>
              <p className="job-company">Mobile App Development Project</p>
              <ul>
                <li>Led a 3-person team to develop a mobile app that won 1st place at FBLA Nationals</li>
                <li>Designed front-end and back-end components</li>
                <li>Implemented user feedback to enhance UX</li>
              </ul>
            </div>
            <div className="job-entry">
              <h4 className="job-position">Associate</h4>
              <p className="job-duration">July 2022 - December 2022</p>
              <p className="job-company">Software Engineering Internship, Vivint Inc</p>
              <ul>
                <li>Improved and maintained microservice-based software architecture</li>
                <li>Utilized GitHub, JavaScript, and APIs to streamline backend development</li>
                <li>Contributed to cross-functional teams, enhancing software reliability</li>
              </ul>
            </div>
            <div className="job-entry">
              <h4 className="job-position">Intern</h4>
              <p className="job-duration">December 2021 - May 2022</p>
              <p className="job-company">AI Internship</p>
              <ul>
                <li>Co-developed a facial recognition AI system in collaboration with senior developers</li>
                <li>Conducted research on deep learning AI and preprocessing techniques</li>
              </ul>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="resume-section">
            <h3 className="section-title"><span className="bold">Core Competencies</span></h3>
            <ul className="skills-list">
              <li>Python</li>
              <li>JavaScript</li>
              <li>Git</li>
              <li>APIs</li>
              <li>Object-Oriented Programming</li>
              <li>Data Visualization</li>
              <li>Microservices</li>
              <li>Web Scraping</li>
              <li>SQL</li>
            </ul>
          </section>

          {/* Education Section */}
          <section id="education" className="resume-section">
            <h3 className="section-title"><span className="bold">Education</span></h3>
            <div className="education-entry">
              <h4 className="degree">Bachelor of Science in Computer Science</h4>
              <p className="institution">Brigham Young University, Provo Utah</p>
              <p className="graduation">Expected 2027</p>
              <p className="coursework"><strong>Coursework:</strong> CS 111 - Python, Object-Oriented Programming, Web Scraping, Data Visualization</p>
            </div>
          </section>

          {/* Awards Section */}
          <section id="awards" className="resume-section">
            <h3 className="section-title"><span className="bold">Awards</span></h3>
            <ul className="skills-list">
              <li>1st Place at FBLA Nationals in Mobile App Development 2022</li>
            </ul>
          </section>

          {/* Languages Section */}
          <section id="languages" className="resume-section">
            <h3 className="section-title"><span className="bold">Languages</span></h3>
            <ul className="skills-list">
              <li>English: Native</li>
              <li>Spanish: Advanced Mid (OPIC AM rating)</li>
            </ul>
          </section>

          {/* Volunteer Work Section */}
          <section id="volunteer" className="resume-section">
            <h3 className="section-title"><span className="bold">Volunteer Work</span></h3>
            <div className="education-entry">
              <h4 className="degree">Hearts of Gold</h4>
              <p className="institution">50+ Hours of Door-to-Door Knocking</p>
              <p className="graduation">$145,000 earned by Herriman High School</p>
            </div>
          </section>

          <div className="back-to-top">
            <a href="#resume-header">Back to Top</a>
          </div>
        </div>
      </div>

      <footer>© 2024 Ben Haaga's Professional Portfolio</footer>
    </div>
  );
}

export default Resume;
