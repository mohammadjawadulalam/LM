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


import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // State to toggle visibility
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid credentials');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword); // Toggle the state
  };

  return (
    <div className="container">
      <section className="section">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {/* <button type="button" onClick={togglePasswordVisibility} className="eye-btn">
              {showPassword ? '🙈' : '👁️'}
            </button> */}
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
      </section>
    </div>
  );
};

export default Login;