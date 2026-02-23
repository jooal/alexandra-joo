function ProjectSection() {
  const projects = [
    {
      id: 4,
      name: 'Track Competitors',
      type: 'Web Application',
      color: '#fbbc04',
      url: 'https://trackcompetitors.vercel.app/',
    },
  ];

  const handleProjectClick = (project) => {
    if (project.url) {
      window.open(project.url, '_blank', 'noopener,noreferrer');
    } 
  };

  return (
    <div className="project-section">
      <h2>Vibe Coding Journey</h2>
      {Array.from({ length: Math.ceil(projects.length / 3) }).map((_, slideIndex) => (
        <div key={slideIndex} className="project-grid">
          {projects.slice(slideIndex * 3, slideIndex * 3 + 3).map((project) => (
            <div
              key={project.id}
              className={`project-card ${project.url ? 'clickable' : 'disabled'}`}
              onClick={() => project.url && handleProjectClick(project)}
              style={{ cursor: project.url ? 'pointer' : 'default' }}
            >
              <div className="project-icon" style={{ backgroundColor: project.color }}>
                {project.name.charAt(0)}
              </div>
              <h4>{project.name}</h4>
              <p>{project.type}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ProjectSection;
