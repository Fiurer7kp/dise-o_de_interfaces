export default function EnjoySection() {
  return (
    <div className="enjoy-section">
      <div className="section-title">Ways to Enjoy</div>
      <div className="enjoy-grid">
        <div className="enjoy-pizza-wrap">
          <div className="enjoy-pizza">
            <div className="pizza-brand-seal">
              <span className="big">CRUST</span>
              PIZZA<br/>CO.
            </div>
          </div>
        </div>
        <div className="enjoy-right">
          <div className="enjoy-cards-row">
            <div className="enjoy-card-dark">
              <div className="enjoy-icon">
                <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              </div>
              <h3>Award-Winning Pizza &amp; Service</h3>
              <p>Our downtown locations bring award-winning pizza and exceptional service to the community.</p>
              <button className="btn-orange" style={{fontSize:"12px",padding:"9px 16px"}}>Learn More</button>
            </div>
            <div className="enjoy-card-dark">
              <div className="enjoy-icon">
                <svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
              </div>
              <h3>Kids Eat Free Tuesdays!</h3>
              <p>Your child eats complimentary when you dine in on our exclusive Tuesday promotion.</p>
              <button className="btn-orange" style={{fontSize:"12px",padding:"9px 16px"}}>View Our Complete Menu</button>
            </div>
          </div>
          <div>
            <div className="why-section-title">Why Choose Us</div>
            <div className="why-photo-grid">
              <img src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80" alt="Pizza"/>
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" alt="Service"/>
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80" alt="Restaurant"/>
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" alt="Food"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}