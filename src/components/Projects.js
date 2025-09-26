import React from "react";

const projectData = [
  {
    title: "Cloud-Native HR Platform",
    description: "Built with Java, Spring Boot, Angular, AWS, Terraform.",
    link: "#"
  },
  {
    title: "Insurance Claims Automation",
    description: "Developed scalable microservices on GCP with Kafka & Docker.",
    link: "#"
  },
  {
    title: "E-Commerce Backend",
    description: "Java, Spring Boot, Redis, RabbitMQ, Docker, React frontend.",
    link: "#"
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projectData.map((proj, idx) => (
          <div className="project-card" key={idx}>
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <a href={proj.link} target="_blank" rel="noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;