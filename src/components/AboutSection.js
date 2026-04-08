export default function AboutSection() {
  return (
    <div className="about-section">
      <div className="about-left">
        <h2>Home of the<br/>Chicago-Style<br/>Thin Crust Pizza</h2>
        <p>Devoted to our passion, a distinct value to best dollar-for-dollar taste and our homemade thin crust menu, crafted to perfection for amazing years.</p>
        <div className="icon-grid">
          <div className="icon-box">
            <div className="icon-circle">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
            </div>
            Crust Quality
          </div>
          <div className="icon-box">
            <div className="icon-circle">
              <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
            </div>
            Corporate Offices
          </div>
          <div className="icon-box">
            <div className="icon-circle">
              <svg viewBox="0 0 24 24"><path d="M1 9l11 6 9-4.91V17h2V9L12 3 1 9zm5 13.18v4L12 21l7-3.82v-4L12 17 6 13.18z"/></svg>
            </div>
            Wi-Fi Dine-In
          </div>
          <div className="icon-box">
            <div className="icon-circle">
              <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
            </div>
            Learn More
          </div>
          <div className="icon-box">
            <div className="icon-circle">
              <svg viewBox="0 0 24 24"><path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm0 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>
            </div>
            Nutrition Pickup
          </div>
          <div className="icon-box">
            <div className="icon-circle">
              <svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
            </div>
            Partnerships
          </div>
        </div>
        <div className="about-btns">
          <button className="btn-orange">Learn More</button>
          <button className="btn-text">See Locations</button>
        </div>
      </div>
      <div className="about-photos">
        <div className="polaroid">
          <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=300&q=80" alt="Staff member"/>
        </div>
        <div className="polaroid">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&q=80" alt="Team"/>
        </div>
      </div>
    </div>
  )
}