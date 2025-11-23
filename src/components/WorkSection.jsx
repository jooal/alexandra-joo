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
                This exploration centers on crafting an engaging brand, selecting an appealing color
                palette, and utilizing captivating imagery to enhance the overall user experience.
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
                Soft color schemes ensure a visually pleasing experience, aiming to keep users
                engaged and at ease while navigating this site, in hopes that all the information we
                wish to convey is easily absorbed by the user.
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
