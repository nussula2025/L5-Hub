
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">
          L5 SOFTWARE DEVELOPMENT
        </span>

        <h1>
          Prepare Today.
          <span> Succeed Tomorrow.</span>
        </h1>

        <p>
          Improve your examination skills with practice questions,
          mock examinations and NESA past papers.
        </p>

        <div className="hero-actions">
          <Link to="/subjects" className="hero-primary-btn">
            Start Practising
          </Link>

          <Link to="/past-papers" className="hero-secondary-btn">
            Explore Past Papers
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
