import { useNavigate } from 'react-router-dom';
import ABE from '../assets/abe.png';

function Apple() {
  const navigate = useNavigate();

  return (
    <div className="project-detail-page">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Home
      </button>

      <div className="project-detail-container">
        <div className="project-detail-header">
          <h1>Apple Business Essentials</h1>
          <h2>Apple Inc.</h2>
        </div>

        <div className="project-detail-image">
          <img src={ABE} alt="Apple Business Essentials" />
        </div>

        <div className="project-detail-content">
          <section className="project-overview">
            <h3>Project Overview</h3>
            <p>
              Apple Business Essentials is a comprehensive solution designed to help small
              businesses manage their Apple devices, apps, and employees all in one place. This
              project focused on building new features and an engaging and intuitive user experience
              that reflects Apple's commitment to simplicity and elegance.
            </p>
          </section>

          <section className="project-work">
            <h3>Work Carried Out</h3>

            <div className="work-item">
              <h4>Enterprise Feature Development & Product Strategy</h4>
              <p>
                Led end-to-end delivery of flagship Collections feature for Apple Business
                Essentials (demoed at WWDC), amongst other enterprise features serving 1000+
                customers. Owned project management from feature business evaluation through
                post-launch support, partnering with business stakeholders to translate customer
                needs into technical solutions.
              </p>
            </div>

            <div className="work-item">
              <h4>Cross-Functional Collaboration & Technical Leadership</h4>
              <p>
                Architected frontend solutions by bridging technical and business teams—collaborated
                with PMs on requirements, validated technical feasibility with design, and led
                sprint planning with 12 engineers. Drove adoption of new features by maintaining
                clear communication across development cycles and QA.
              </p>
            </div>

            <div className="work-item">
              <h4>Customer-Driven Solutions & Iterative Development</h4>
              <p>
                Iteratively refined solutions through development cycles, optimizing infrastructure
                for enterprise device management by continuously validating technical feasibility
                against real customer pain points and adjusting approach to deliver the most
                effective solution at scale.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Apple;
