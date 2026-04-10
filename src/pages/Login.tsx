// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate, Link } from 'react-router-dom';

// const Login: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);
//     const success = await login(email, password);
//     setLoading(false);
//     if (success) {
//       navigate('/');
//     } else {
//       setError('Invalid credentials. Please check your email or sign up first.');
//     }
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #000000 0%, #00182f 60%, #003060 100%)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       padding: '40px 16px',
//       position: 'relative',
//       overflow: 'hidden',
//     }}>
//       {/* Decorative glow circles */}
//       <div style={{ position: 'absolute', top: '-80px', left: '-80px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,204,0,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
//       <div style={{ position: 'absolute', bottom: '-100px', right: '-60px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(0,100,200,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

//       <div style={{
//         width: '100%',
//         maxWidth: '440px',
//         background: 'rgba(255,255,255,0.04)',
//         backdropFilter: 'blur(16px)',
//         border: '1px solid rgba(255,255,255,0.10)',
//         borderRadius: '20px',
//         padding: '44px 40px',
//         boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
//         position: 'relative',
//         zIndex: 1,
//       }}>
//         {/* Logo / Brand */}
//         <div style={{ textAlign: 'center', marginBottom: '36px' }}>
//           <img src="/logo.jpeg" alt="LUMOTIX BD" style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover', marginBottom: '14px', boxShadow: '0 4px 16px rgba(255,204,0,0.3)' }} />
//           <h1 style={{ color: '#ffffff', fontSize: '26px', fontWeight: '800', margin: '0 0 4px', letterSpacing: '1px' }}>
//             LUMOTIX <span style={{ color: '#0A5CB1' }}>BD</span>
//           </h1>
//           <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>Welcome back! Please log in.</p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           {/* Email */}
//           <div style={{ marginBottom: '18px' }}>
//             <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px', letterSpacing: '0.5px' }}>
//               EMAIL ADDRESS
//             </label>
//             <div style={{ position: 'relative' }}>
//               <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', pointerEvents: 'none' }}>✉️</span>
//               <input
//                 type="email"
//                 placeholder="you@example.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 style={{
//                   width: '100%',
//                   padding: '13px 14px 13px 44px',
//                   background: 'rgba(255,255,255,0.07)',
//                   border: '1px solid rgba(255,255,255,0.15)',
//                   borderRadius: '10px',
//                   color: '#ffffff',
//                   fontSize: '15px',
//                   outline: 'none',
//                   boxSizing: 'border-box',
//                   transition: 'border-color 0.2s',
//                 }}
//                 onFocus={e => e.target.style.borderColor = '#ffcc00'}
//                 onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div style={{ marginBottom: '10px' }}>
//             <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px', letterSpacing: '0.5px' }}>
//               PASSWORD
//             </label>
//             <div style={{ position: 'relative' }}>
//               <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', pointerEvents: 'none' }}>🔒</span>
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 placeholder="Your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 style={{
//                   width: '100%',
//                   padding: '13px 44px 13px 44px',
//                   background: 'rgba(255,255,255,0.07)',
//                   border: '1px solid rgba(255,255,255,0.15)',
//                   borderRadius: '10px',
//                   color: '#ffffff',
//                   fontSize: '15px',
//                   outline: 'none',
//                   boxSizing: 'border-box',
//                   transition: 'border-color 0.2s',
//                 }}
//                 onFocus={e => e.target.style.borderColor = '#ffcc00'}
//                 onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '4px' }}
//               >
//                 {showPassword ? '🙈' : '👁️'}
//               </button>
//             </div>
//           </div>

//           {/* Error */}
//           {error && (
//             <div style={{
//               background: 'rgba(229,62,62,0.15)',
//               border: '1px solid rgba(229,62,62,0.4)',
//               borderRadius: '8px',
//               padding: '10px 14px',
//               color: '#fc8181',
//               fontSize: '13px',
//               marginBottom: '18px',
//               marginTop: '12px',
//             }}>
//               ⚠️ {error}
//             </div>
//           )}

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: '100%',
//               padding: '14px',
//               marginTop: '22px',
//               background: loading ? 'rgba(255,204,0,0.5)' : 'linear-gradient(135deg, #ffcc00 0%, #e6b800 100%)',
//               color: '#004080',
//               border: 'none',
//               borderRadius: '10px',
//               fontWeight: '800',
//               fontSize: '16px',
//               cursor: loading ? 'not-allowed' : 'pointer',
//               letterSpacing: '0.5px',
//               boxShadow: '0 4px 20px rgba(255,204,0,0.3)',
//               transition: 'all 0.2s',
//             }}
//           >
//             {loading ? 'Logging in...' : 'Login →'}
//           </button>
//         </form>

//         {/* Divider */}
//         <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0' }}>
//           <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
//           <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', padding: '0 12px' }}>New to LUMOTIX?</span>
//           <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
//         </div>

//         <Link
//           to="/signup"
//           style={{
//             display: 'block',
//             textAlign: 'center',
//             padding: '13px',
//             border: '1.5px solid rgba(255,255,255,0.2)',
//             borderRadius: '10px',
//             color: 'rgba(255,255,255,0.8)',
//             textDecoration: 'none',
//             fontWeight: '600',
//             fontSize: '15px',
//             transition: 'all 0.2s',
//           }}
//           onMouseOver={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#ffcc00'; (e.currentTarget as HTMLAnchorElement).style.color = '#ffcc00'; }}
//           onMouseOut={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.2)'; (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.8)'; }}
//         >
//           Create a Free Account
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Login;





import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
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
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #000000 0%, #00182f 60%, #003060 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '-80px', left: '-80px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,204,0,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-100px', right: '-60px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(0,100,200,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{
        width: '100%', maxWidth: '440px',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '20px', padding: '44px 40px',
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <img src="/logo.jpeg" alt="LUMOTIX BD" style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover', marginBottom: '14px', boxShadow: '0 4px 16px rgba(255,204,0,0.3)' }} />
          <h1 style={{ color: '#ffffff', fontSize: '26px', fontWeight: '800', margin: '0 0 4px', letterSpacing: '1px' }}>
            LUMOTIX <span style={{ color: '#0A5CB1' }}>BD</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>Welcome back! Please log in.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px', letterSpacing: '0.5px' }}>EMAIL ADDRESS</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', pointerEvents: 'none' }}>✉️</span>
              <input
                type="email" placeholder="you@example.com" value={email}
                onChange={(e) => setEmail(e.target.value)} required
                style={{ width: '100%', padding: '13px 14px 13px 44px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', color: '#ffffff', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = '#ffcc00'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              />
            </div>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px', letterSpacing: '0.5px' }}>PASSWORD</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', pointerEvents: 'none' }}>🔒</span>
              <input
                type={showPassword ? 'text' : 'password'} placeholder="Your password"
                value={password} onChange={(e) => setPassword(e.target.value)} required
                style={{ width: '100%', padding: '13px 44px 13px 44px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', color: '#ffffff', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = '#ffcc00'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '4px' }}>
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && (
            <div style={{ background: 'rgba(229,62,62,0.15)', border: '1px solid rgba(229,62,62,0.4)', borderRadius: '8px', padding: '10px 14px', color: '#fc8181', fontSize: '13px', marginBottom: '18px', marginTop: '12px' }}>
              ⚠️ {error}
            </div>
          )}

          <button type="submit" disabled={loading}
            style={{ width: '100%', padding: '14px', marginTop: '22px', background: loading ? 'rgba(255,204,0,0.5)' : 'linear-gradient(135deg, #ffcc00 0%, #e6b800 100%)', color: '#004080', border: 'none', borderRadius: '10px', fontWeight: '800', fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 4px 20px rgba(255,204,0,0.3)' }}>
            {loading ? 'Logging in...' : 'Login →'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', padding: '0 12px' }}>New to LUMOTIX?</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
        </div>

        <Link to="/signup" style={{ display: 'block', textAlign: 'center', padding: '13px', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: '10px', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: '600', fontSize: '15px' }}
          onMouseOver={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#ffcc00'; (e.currentTarget as HTMLAnchorElement).style.color = '#ffcc00'; }}
          onMouseOut={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.2)'; (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.8)'; }}>
          Create a Free Account
        </Link>
      </div>
    </div>
  );
};

export default Login;