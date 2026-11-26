
import { useState } from 'react';
import AuthLayout from '../../components/auth/AuthLayout';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Login form is ready. Backend connection is the next stage.');
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue your examination preparation."
      footerText="Don't have an account?"
      footerLink="/register"
      footerLabel="Create account"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="auth-submit">
          Login
        </button>

        {message && <p role="status">{message}</p>}
      </form>
    </AuthLayout>
  );
}

export default Login;
