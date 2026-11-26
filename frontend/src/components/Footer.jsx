
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>L5SOD Exam Hub</h2>
          <p>
            Learn, practise and prepare for your examinations.
          </p>
        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} L5SOD Exam Hub.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
