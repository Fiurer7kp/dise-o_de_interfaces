export default function CommunitySection() {
  return (
    <div className="community-section">
      <div>
        <p className="community-handle">@yourbrandhandle</p>
        <h2>Let's Work Together<br/>For Our Community</h2>
        <p>Join us as we build a stronger community one slice at a time — opportunities and partnerships always open.</p>
      </div>
      <div className="delivery-guys">
        <div className="guy-figure">
          <div className="guy-sign">Work With Us Today</div>
          <div className="guy-body-shape">
            <svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2z"/></svg>
          </div>
        </div>
        <div className="guy-figure offset">
          <div className="guy-body-shape" style={{background:"#c5500a"}}>
            <svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2z"/></svg>
          </div>
        </div>
      </div>
    </div>
  )
}