function ExtrasSection() {
  return (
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
                <p className="period">October 2025 - Present</p>
              </div>
              <div className="external-link"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExtrasSection;
