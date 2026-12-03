import {
  Code2, Server, Cloud, Database
} from 'lucide-react';

const skillGroups = [
  {
    title: 'Languages & Databases',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'SQL', 'PostgreSQL']
  },
  {
    title: 'Frontend Development',
    icon: Code2,
    skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript']
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    skills: ['Microsoft Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux']
  },
  {
    title: 'Tools & AI',
    icon: Database,
    skills: ['Git', 'GitHub', 'Azure DevOps', 'Claude AI', 'AI-Assisted Development']
  }
];

function Skills() {
  return (
    <section id="skills" className="section-container">
      <div className="section-heading">
        <span>WHAT I WORK WITH</span>
        <h2>Technical <span className="gradient-text">Skills</span></h2>
        <p>Technologies and tools I use to bring ideas to life.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div className="skill-card" key={group.title}>
              <div className="skill-icon">
                <Icon size={25} />
              </div>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;