function ProjectSection() {
  const projects = [
    {
      id: 1,
      name: 'E-commerce Platform',
      type: 'Web Development',
      color: '#4285f4',
    },
    {
      id: 2,
      name: 'Mobile Banking App',
      type: 'UI/UX Design',
      color: '#ea4335',
    },
    { id: 3, name: 'Portfolio Website', type: 'Frontend', color: '#34a853' },
  ];

  const handleProjectClick = (project) => {
    console.log('Clicked project:', project.name);
    // Add your navigation logic here
  };

  return (
    <div className="project-section">
      <h2>Projects</h2>
      {Array.from({ length: Math.ceil(projects.length / 3) }).map((_, slideIndex) => (
        <div key={slideIndex} className="project-grid">
          {projects.slice(slideIndex * 3, slideIndex * 3 + 3).map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => handleProjectClick(project)}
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
