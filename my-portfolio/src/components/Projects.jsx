import { FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    number: '01',
    title: 'Accreditation Tool — NAAC & NIRF',
    description:
      'A React.js accreditation management application that helps colleges submit documents and monitor NAAC and NIRF readiness.',
    tech: ['React.js', 'JavaScript', 'Dashboard UI'],
    github: '#contact'
  },
  {
    number: '02',
    title: 'USIRF — Uttarakhand Project',
    description:
      'DevOps implementation covering SMTP configuration, email delivery troubleshooting, and a self-hosted Azure DevOps agent for CI/CD pipelines.',
    tech: ['Azure DevOps', 'SMTP', 'CI/CD', 'Linux'],
    github: '#contact'
  },
  {
    number: '03',
    title: 'Rural Assessment Survey Tool',
    description:
      'A React.js assessment platform with Excel uploads, user submissions, document workflows, and administrative completion dashboards.',
    tech: ['React.js', 'JavaScript', 'Dashboard UI', 'Document Workflows'],
    github: '#contact'
  },
  {
    number: '04',
    title: 'Terraform Infrastructure Automation',
    description:
      'Reusable Terraform modules for Azure resources, centralized shared state management, infrastructure validation, and automated provisioning through a self-hosted Azure DevOps CI/CD agent.',
    tech: ['Terraform', 'Microsoft Azure', 'Azure DevOps', 'CI/CD', 'Infrastructure as Code', 'Docker'],
    github: '#contact'
  }
];

function Projects() {
  return (
    <section id="projects" className="section-container">
      <div className="section-heading">
        <span>MY RECENT WORK</span>
        <h2>Featured <span className="gradient-text">Projects</span></h2>
        <p>Some projects that demonstrate my technical skills.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <a
                href={project.github}
                aria-label={`Discuss ${project.title}`}
              >
                <FiExternalLink />
              </a>
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <a
              href={project.github}
              className="project-link"
            >
              Discuss project <FiExternalLink size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;