import "./App.css";
import Profile from "./assets/prof.jpeg";
import ABE from "./assets/abe.png";
import Fleetsmith from "./assets/fleetsmith.png";

function App() {
  const projects = [
    {
      id: 1,
      name: "E-commerce Platform",
      type: "Web Development",
      color: "#4285f4",
    },
    {
      id: 2,
      name: "Mobile Banking App",
      type: "UI/UX Design",
      color: "#ea4335",
    },
    { id: 3, name: "Portfolio Website", type: "Frontend", color: "#34a853" },
  ];

  const handleProjectClick = project => {
    console.log("Clicked project:", project.name);
    // Add your navigation logic here
  };
  return (
    <>
      <div>
        <div className="nav-bar">
          <div className="nav-container">
            <div className="nav-left">
              <div className="profile-pic">Alex</div>
            </div>
            <div className="nav-center">
              <nav>
                <a href="#playground">Recent Work</a>
                <a href="#services">Projects</a>
                <a href="#case-studies">Extras</a>
                <a href="#about">About me</a>
              </nav>
            </div>
          </div>
        </div>

        <div className="hero">
          <div className="hero-content">
            <div className="hero-left">
              <div className="profile-image">
                <img src={Profile} alt="Sebastian Brooks" />
              </div>
              <div className="hero-text">
                <h1>Hello! I'm Alex</h1>
              </div>
            </div>
            <div className="hero-right">
              <div className="location-card">
                <h2>Currently doing frontend software</h2>
                <p>Passionate about product, growth, and strategy.</p>
                <div className="hero-buttons">
                  <button className="btn-primary">Hire With Me</button>
                  <button className="btn-secondary">See my work</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="work-section">
          <h2>Most Recent Work</h2>

          <div className="section-1">
            <div className="section-1-left">
              <div className="card-item">
                <div className="project-image">
                  <img
                    src={ABE}
                    alt="https://www.apple.com/business/essentials/"
                  />
                </div>
                <div className="project-content">
                  <h2>Apple Business Essentials</h2>
                  <h3>Apple</h3>
                  <p className="description">
                    This exploration centers on crafting an engaging brand,
                    selecting an appealing color palette, and utilizing
                    captivating imagery to enhance the overall user experience.
                  </p>
                  <button className="btn-detail">View detail works</button>
                </div>
              </div>
            </div>
            <div className="section-1-right">
              <div className="card-item">
                <div
                  className="project-image"
                  style={{
                    padding: "1em",
                    maxWidth: "90%",
                    display: "flex",
                    justifyContent: "center",
                    margin: "auto",
                  }}
                >
                  <img
                    src={Fleetsmith}
                    alt="https://techcrunch.com/2020/06/24/apple-has-acquired-fleetsmith-a-startup-that-helps-it-manage-apple-devices-remotely/"
                  />
                </div>
                <div className="project-content">
                  <h2>MDM & DEP</h2>
                  <h3>Fleetsmith</h3>
                  <p className="description">
                    Soft color schemes ensure a visually pleasing experience,
                    aiming to keep users engaged and at ease while navigating
                    this site, in hopes that all the information we wish to
                    convey is easily absorbed by the user.
                  </p>
                  <button className="btn-detail">View detail works</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="project-section">
          <h2>Projects</h2>
          {Array.from({ length: Math.ceil(projects.length / 3) }).map(
            (_, slideIndex) => (
              <div key={slideIndex} className="project-grid">
                {projects
                  .slice(slideIndex * 3, slideIndex * 3 + 3)
                  .map(project => (
                    <div
                      key={project.id}
                      className="project-card"
                      onClick={() => handleProjectClick(project)}
                    >
                      <div
                        className="project-icon"
                        style={{ backgroundColor: project.color }}
                      >
                        {project.name.charAt(0)}
                      </div>
                      <h4>{project.name}</h4>
                      <p>{project.type}</p>
                    </div>
                  ))}
              </div>
            )
          )}
        </div>

        <div className="experience-awards-section">
          <h2>Extras</h2>

          <div className="container">
            {/* Working Experience */}
            <div className="column">
              <div className="items-list">
                <div className="item">
                  <div className="item-content">
                    <h3>Case Western Reserve University Fullstack Bootcamp</h3>
                    <p className="period">July 2018 - January 2019</p>
                  </div>
                </div>

                <div className="item">
                  <div className="item-content">
                    <h3>On Deck Health Fellowship</h3>
                    <p className="period">July 2021 - December 2021</p>
                  </div>
                </div>

                <div className="item">
                  <div className="item-content">
                    <h3>YC Startup School</h3>
                    <p className="period">January 2020 - Febraruy 2020</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Awards & Recognition */}
            <div className="column">
              <div className="items-list">
                <div className="item">
                  <div className="item-content">
                    <h3>SF Social Club Membership Committee</h3>
                    <p className="period">December 2025 - Present</p>
                  </div>
                  <div className="external-link"></div>
                </div>

                <div className="item">
                  <div className="item-content">
                    <h3>MBA Essentials - University of Glasgow</h3>
                    <p className="period">September 2025 - Present</p>
                  </div>
                  <div className="external-link"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer">footer</div>
      </div>
    </>
  );
}

export default App;
