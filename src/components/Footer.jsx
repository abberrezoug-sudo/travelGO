import { Link } from 'react-router-dom';
import { Compass, Camera, UsersRound, Play, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <Link to="/" className="brand footer-brand" aria-label="TravelGo home">
            <span className="brand-mark"><Compass size={22} /></span>
            travel<span>go</span>
          </Link>
          <p>Find your somewhere.<br />Make every journey matter.</p>
          <div className="socials">
            <a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer">
              <Camera />
            </a>
            <a aria-label="Facebook" href="https://facebook.com" target="_blank" rel="noreferrer">
              <UsersRound />
            </a>
            <a aria-label="YouTube" href="https://youtube.com" target="_blank" rel="noreferrer">
              <Play />
            </a>
          </div>
        </div>

        <div>
          <h4>Discover</h4>
          <Link to="/explore">Explore destinations</Link>
          <Link to="/favorites">Your favorites</Link>
          <Link to="/trips">My trips</Link>
        </div>

        <div>
          <h4>TravelGo</h4>
          <Link to="/#why">Our story</Link>
          <Link to="/#newsletter">Travel notes</Link>
          <a href="mailto:hello@travelgo.example">Get in touch</a>
        </div>

        <Link className="footer-note" to="/" aria-label="Back to TravelGo home">
          <p>Made for the moments<br />you'll remember.</p>
          <ArrowUpRight />
        </Link>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 TravelGo. Find your somewhere.</span>
        <span>Bookings are simulated for demonstration.</span>
      </div>
    </footer>
  );
}
