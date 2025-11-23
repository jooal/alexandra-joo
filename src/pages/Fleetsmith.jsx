import { useNavigate } from 'react-router-dom';
import FleetsmithImg from '../assets/fleetsmith.png';

function Fleetsmith() {
  const navigate = useNavigate();

  return (
    <div className="project-detail-page">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Home
      </button>

      <div className="project-detail-container">
        <div className="project-detail-header">
          <h1>MDM & DEP</h1>
          <h2>Fleetsmith</h2>
        </div>

        <div className="project-detail-image">
          <img src={FleetsmithImg} alt="Fleetsmith MDM & DEP" />
        </div>

        <div className="project-detail-content">
          <section className="project-overview">
            <h3>Project Overview</h3>
            <p>
              Fleetsmith (acquired by Apple in 2020) provided Mobile Device Management (MDM) for
              Apple devices. As a frontend engineer on the Growth team, I focused on expanding
              customer acquisition by building enterprise authentication capabilities and optimizing
              conversion across the marketing website and web application to attract SMB and startup
              customers.
            </p>
          </section>

          <section className="project-work">
            <h3>Work Carried Out</h3>

            <div className="work-item">
              <h4>Enterprise Authentication & Customer Expansion</h4>
              <p>
                Built enterprise identity provider integration that expanded signup authentication
                from Gmail/Microsoft to Okta, Azure AD, and other enterprise IDPs, increasing
                sign-ups by 30% and opening the SMB customer funnel. Collaborated with 4-person
                Growth team (PM, designer, 2 engineers) to prioritize features based on direct sales
                team feedback.
              </p>
            </div>

            <div className="work-item">
              <h4>Growth-Focused Product Development</h4>
              <p>
                Partnered with marketing team to build conversion-optimized features across
                marketing website and web application. Implemented HubSpot analytics tracking (page
                views, button clicks, form submissions), developed A/B testing landing pages, and
                improved onboarding experience to better communicate product value and drive SMB
                customer adoption.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Fleetsmith;
