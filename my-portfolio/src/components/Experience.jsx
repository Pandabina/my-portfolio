import { BriefcaseBusiness, GraduationCap } from 'lucide-react';

function Experience() {
  return (
    <section id="experience" className="section-container">
      <div className="section-heading">
        <span>MY JOURNEY</span>
        <h2>Experience & <span className="gradient-text">Education</span></h2>
      </div>

      <div className="timeline">

        <div className="timeline-item">
          <div className="timeline-icon">
            <BriefcaseBusiness />
          </div>

          <div className="timeline-content">
            <span className="timeline-label">PROFESSIONAL EXPERIENCE</span>
            <h3>IT Associate</h3>
            <h4>Infocus Technologies Pvt Ltd · Deployed at PwC</h4>
            <p>
              Contributing to technical operations and software development,
              using Java, JavaScript, and React. Working with DevOps tools,
              cloud infrastructure, CI/CD pipelines, and cross-functional teams.
            </p>
            <span className="timeline-date">May 2025 – Present · Bhubaneswar, Odisha</span>

          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-icon">
            <BriefcaseBusiness />
          </div>

          <div className="timeline-content">
            <span className="timeline-label">INTERNSHIP</span>
            <h3>Software Developer Intern</h3>
            <h4>Fingravy Technology</h4>
            <p>
              Gained experience in application development, problem-solving,
              technical troubleshooting, teamwork, and software workflows.
            </p>
            <span className="timeline-date">July 2024 – September 2024 · Bhubaneswar, Odisha</span>

          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-icon">
            <GraduationCap />
          </div>

          <div className="timeline-content">
            <span className="timeline-label">EDUCATION</span>
            <h3>Bachelor of Technology in Computer Science</h3>
            <h4>Trident Academy of Technology</h4>
            <p>CGPA: 8.95</p>
            <span className="timeline-date">July 2020 – June 2024</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;