
import { Link } from 'react-router-dom';
import './AuthLayout.css';

function AuthLayout({ title, subtitle, children, footerText, footerLink, footerLabel }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-logo">
          L5SOD <span>Exam Hub</span>
        </Link>

        <div className="auth-heading">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        {children}

        <div className="auth-footer">
          <p>{footerText}</p>
          <Link to={footerLink}>{footerLabel}</Link>
        </div>

        <Link to="/" className="auth-back-home">
          ← Back to homepage
        </Link>
      </section>
    </main>
  );
}

export default AuthLayout;
