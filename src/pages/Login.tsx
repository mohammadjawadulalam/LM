// // import React, { useState } from 'react';
// // import { useAuth } from '../contexts/AuthContext';
// // import { useNavigate, Link } from 'react-router-dom';
// // import './Auth.css';

// // const Login: React.FC = () => {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [error, setError] = useState('');
// //   const { login } = useAuth();
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     const success = await login(email, password);
// //     if (success) {
// //       navigate('/');
// //     } else {
// //       setError('Invalid credentials');
// //     }
// //   };

// //   return (
// //     <div className="container">
// //       <section className="section">
// //         <h2>Login</h2>
// //         <form onSubmit={handleSubmit} className="auth-form">
// //           <input
// //             type="email"
// //             placeholder="Email"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             required
// //           />
// //           <input
// //             type="password"
// //             placeholder="Password"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             required
// //           />
// //           {error && <p className="error">{error}</p>}
// //           <button type="submit">Login</button>
// //         </form>
// //         <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
// //       </section>
// //     </div>
// //   );
// // };

// // export default Login;

// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate, Link } from 'react-router-dom';
// import './Auth.css';

// const Login: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false); // New state to toggle visibility
//   const [error, setError] = useState('');
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const success = await login(email, password);
//     if (success) {
//       navigate('/');
//     } else {
//       setError('Invalid credentials');
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword); // Toggle the state
//   };

//   return (
//     <div className="container">
//       <section className="section">
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit} className="auth-form">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <div className="password-container"> {/* New container for input and icon */}
//             <input
//               type={showPassword ? 'text' : 'password'} // Toggle input type
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             {/* <button type="button" onClick={togglePasswordVisibility} className="eye-btn">
//               {showPassword ? '🙈' : '👁️'} {/* Eye emoji: open eye to show, closed to hide */}
//             {/* {</button> }} */}
//           </div>
//           {error && <p className="error">{error}</p>}
//           <button type="submit">Login</button>
//         </form>
//         <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
//       </section>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate, Link } from 'react-router-dom';
// import './Auth.css';

// const Login: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false); // State to toggle visibility
//   const [error, setError] = useState('');
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const success = await login(email, password);
//     if (success) {
//       navigate('/');
//     } else {
//       setError('Invalid credentials');
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword); // Toggle the state
//   };

//   return (
//     <div className="container">
//       <section className="section">
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit} className="auth-form">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <div className="password-container">
//             <input
//               type={showPassword ? 'text' : 'password'}
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             {/* <button type="button" onClick={togglePasswordVisibility} className="eye-btn">
//               {showPassword ? '🙈' : '👁️'}
//             </button> */}
//           </div>
//           {error && <p className="error">{error}</p>}
//           <button type="submit">Login</button>
//         </form>
//         <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
//       </section>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    const success = await login(email, password);
    setLoading(false);

    if (success) {
      navigate('/');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        <p className="auth-subtitle">Welcome back to LUMOTIX BD</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;