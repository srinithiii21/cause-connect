
import { Link } from 'react-router-dom'
import './Donate.css'

function Donate() {
  return (
    <div className="donate-page">

      <nav className="donate-navbar">
        <Link to="/" className="donate-logo">
          Cause<span>Connect.</span>
        </Link>
        <Link to="/" className="donate-back">
          ← Back to Home
        </Link>
      </nav>

      <section className="donate-hero">
        <p className="eyebrow">SUPPORT OUR MISSION</p>
        <h1>Every Contribution<br />
          <span>Makes a Difference.</span>
        </h1>
        <p>
          Your generosity can help support meaningful
          community initiatives and create positive change.
        </p>
      </section>

      <section className="donate-payment">
        <p className="eyebrow">MAKE A CONTRIBUTION</p>
        <h2>Scan & Donate</h2>
        <p>Scan the QR code below to make a contribution.</p>

        <div className="donate-qr-card">
          <img
            src="/donate-qr.jpeg"
            alt="Donation QR code"
          />
          <h3>SURABHI FOUNDATION</h3>
          <p>Thank you for supporting our mission.</p>
        </div>
      </section>

      <section className="donate-impact">
        <p className="eyebrow">YOUR SUPPORT MATTERS</p>
        <h2>Small Contributions. Meaningful Impact.</h2>

        <div className="donate-info-grid">
          <div>
            <span>📚</span>
            <h3>Support Education</h3>
            <p>Encourage learning opportunities and brighter futures.</p>
          </div>

          <div>
            <span>🌱</span>
            <h3>Support Communities</h3>
            <p>Help strengthen community-focused initiatives.</p>
          </div>

          <div>
            <span>💚</span>
            <h3>Spread Kindness</h3>
            <p>Be part of positive change through collective support.</p>
          </div>
        </div>
      </section>

      <footer className="donate-footer">
        <h2>CauseConnect.</h2>
        <p>Connecting people. Inspiring change.</p>
        <Link to="/">Return to Homepage →</Link>
      </footer>

    </div>
  )
}

export default Donate
