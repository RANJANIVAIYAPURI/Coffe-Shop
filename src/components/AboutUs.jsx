import { Coffee, Award, Users } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-container">
            <img 
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Coffee preparation" 
              className="about-image"
            />
            <div className="experience-badge">
              <span className="years">10+</span>
              <span className="text">Years of<br/>Passion</span>
            </div>
          </div>
          
          <div className="about-content">
            <h2 className="section-title">Our Story</h2>
            <h3 className="about-subtitle">Brewing Memories Since 2013</h3>
            <p className="about-text">
              What started as a small passion project has blossomed into the heart of our neighborhood. At Ranjani Coffee, we believe that every cup tells a story. From the altitude of the farm to the perfect pour, we are meticulous about every step.
            </p>
            <p className="about-text">
              We source our beans directly from sustainable farms, ensuring fair wages for farmers while bringing you the richest, most complex flavors possible.
            </p>
            
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon"><Coffee size={24} /></div>
                <h4>Premium Beans</h4>
                <p>100% Arabica sourced globally</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon"><Award size={24} /></div>
                <h4>Expert Roasting</h4>
                <p>Crafted to perfection daily</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon"><Users size={24} /></div>
                <h4>Community First</h4>
                <p>A welcoming space for all</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
