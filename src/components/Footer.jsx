import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="location" className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Ranjani Coffee</h3>
          <p>Elevating your daily ritual with ethically sourced, artisan roasted coffee in a welcoming atmosphere.</p>
          <div className="social-links">
            <a href="#" className="social-icon"><Instagram size={20} /></a>
            <a href="#" className="social-icon"><Facebook size={20} /></a>
            <a href="#" className="social-icon"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#location">Find Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact & Location</h3>
          <ul className="contact-info">
            <li><MapPin size={18} /> <span>123 Brew Avenue, Coffee District</span></li>
            <li><Phone size={18} /> <span>+1 (555) 123-4567</span></li>
            <li><Mail size={18} /> <span>hello@ranjanicoffee.com</span></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Opening Hours</h3>
          <ul className="contact-info">
             <li><Clock size={18} /> <span>Mon - Fri: 7:00 AM - 8:00 PM</span></li>
             <li><Clock size={18} /> <span>Sat - Sun: 8:00 AM - 9:00 PM</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Ranjani Coffee Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}
