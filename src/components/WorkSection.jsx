import { useNavigate } from 'react-router-dom';
import ABE from '../assets/abe.png';
import Fleetsmith from '../assets/fleetsmith.png';

function WorkSection() {
  const navigate = useNavigate();

  return (
    <div className="work-section">
      <h2>Past Work</h2>

      <div className="section-1">
        <div className="section-1-left">
          <div className="card-item">
            <div className="project-image">
              <img src={ABE} alt="https://www.apple.com/business/essentials/" />
            </div>
            <div className="project-content">
              <h2>Apple Business Essentials</h2>
              <h3>Apple</h3>
              <p className="description">
                Apple Business Essentials is a comprehensive solution designed to help small
                businesses manage their Apple devices, apps, and employees all in one place. This
                project focused on building new features and an engaging and intuitive user
                experience that reflects Apple's commitment to simplicity and elegance.{' '}
              </p>
              <button className="btn-detail" onClick={() => navigate('/apple')}>
                View detail works
              </button>
            </div>
          </div>
        </div>
        <div className="section-1-right">
          <div className="card-item">
            <div
              className="project-image"
              style={{
                padding: '1em',
                maxWidth: '90%',
                display: 'flex',
                justifyContent: 'center',
                margin: 'auto',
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
                Fleetsmith (acquired by Apple in 2020) provided Mobile Device Management (MDM) for
                Apple devices. As a frontend engineer on the Growth team, I focused on expanding
                customer acquisition by building enterprise authentication capabilities and
                optimizing conversion across the marketing website and web application to attract
                SMB and startup customers.
              </p>
              <button className="btn-detail" onClick={() => navigate('/fleetsmith')}>
                View detail works
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkSection;
