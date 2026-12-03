import { Code2, Cloud, Terminal } from 'lucide-react';

function About() {
  return (
    <section id="about" className="section-container">
      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>About <span className="gradient-text">Me</span></h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3>Building applications and reliable workflows.</h3>

          <p>
            I am an IT Associate and software developer at Infocus Technologies,
            deployed at PwC Bhubaneswar. I use Java, JavaScript, and React for
            application development and maintenance.
          </p>

          <p>
            I also work with Git, GitHub, Docker, Kubernetes, Microsoft Azure,
            Terraform, and CI/CD pipelines to support modern development workflows.
          </p>

          <p>
            My goal is to solve technical problems, improve systems, and continue
            growing as a full-stack developer and DevOps professional.
          </p>
        </div>

        <div className="about-cards">
          <div className="info-card">
            <Code2 />
            <h3>Frontend Development</h3>
            <p>Building React.js interfaces and dashboard workflows.</p>
          </div>

          <div className="info-card">
            <Terminal />
            <h3>Backend &amp; Automation</h3>
            <p>Working with Java, JavaScript, APIs, and CI/CD workflows.</p>
          </div>

          <div className="info-card">
            <Cloud />
            <h3>Cloud &amp; DevOps</h3>
            <p>Azure, Docker, Kubernetes, Terraform, and Linux.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;