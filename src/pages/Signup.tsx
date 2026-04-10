// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate, Link } from 'react-router-dom';

// const Signup: React.FC = () => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { signup } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     if (password.length < 6) {
//       setError('Password must be at least 6 characters');
//       return;
//     }
//     setLoading(true);
//     const success = await signup(name, email, password);
//     setLoading(false);
//     if (success) {
//       navigate('/');
//     } else {
//       setError('Signup failed. Please try again.');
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
//       <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,204,0,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
//       <div style={{ position: 'absolute', bottom: '-100px', left: '-60px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(0,100,200,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

//       <div style={{
//         width: '100%',
//         maxWidth: '460px',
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
//         <div style={{ textAlign: 'center', marginBottom: '32px' }}>
//           <img src="/logo.jpeg" alt="LUMOTIX BD" style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover', marginBottom: '14px', boxShadow: '0 4px 16px rgba(255,204,0,0.3)' }} />
//           <h1 style={{ color: '#ffffff', fontSize: '26px', fontWeight: '800', margin: '0 0 4px', letterSpacing: '1px' }}>
//             LUMOTIX <span style={{ color: '#0A5CB1' }}>BD</span>
//           </h1>
//           <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>Create your account</p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           {/* Full Name */}
//           <div style={{ marginBottom: '18px' }}>
//             <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px', letterSpacing: '0.5px' }}>
//               FULL NAME
//             </label>
//             <div style={{ position: 'relative' }}>
//               <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', pointerEvents: 'none' }}>👤</span>
//               <input
//                 type="text"
//                 placeholder="Your full name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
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
//           <div style={{ marginBottom: '24px' }}>
//             <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px', letterSpacing: '0.5px' }}>
//               PASSWORD
//             </label>
//             <div style={{ position: 'relative' }}>
//               <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', pointerEvents: 'none' }}>🔒</span>
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 placeholder="Min. 6 characters"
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
//             {/* Password strength bar */}
//             {password.length > 0 && (
//               <div style={{ marginTop: '8px' }}>
//                 <div style={{ height: '3px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
//                   <div style={{
//                     height: '100%',
//                     width: password.length < 6 ? '30%' : password.length < 10 ? '65%' : '100%',
//                     background: password.length < 6 ? '#e53e3e' : password.length < 10 ? '#ffcc00' : '#48bb78',
//                     borderRadius: '2px',
//                     transition: 'width 0.3s',
//                   }} />
//                 </div>
//                 <p style={{ color: password.length < 6 ? '#e53e3e' : password.length < 10 ? '#ffcc00' : '#48bb78', fontSize: '11px', margin: '4px 0 0' }}>
//                   {password.length < 6 ? 'Weak password' : password.length < 10 ? 'Good password' : 'Strong password'}
//                 </p>
//               </div>
//             )}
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
//             {loading ? 'Creating Account...' : 'Create Account →'}
//           </button>
//         </form>

//         {/* Divider */}
//         <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0' }}>
//           <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
//           <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', padding: '0 12px' }}>Already a member?</span>
//           <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
//         </div>

//         <Link
//           to="/login"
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
//           Login to Existing Account
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Signup;




import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const success = await signup(name, email, password);
    setLoading(false);
    if (success) {
      navigate('/');
    } else {
      setError('Email already registered. Please login instead.');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 14px 13px 44px',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '10px', color: '#ffffff',
    fontSize: '15px', outline: 'none', boxSizing: 'border-box',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #000000 0%, #00182f 60%, #003060 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px',
    }}>
      <div style={{
        width: '100%', maxWidth: '440px',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '20px', padding: '44px 40px',
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <img src="/logo.jpeg" alt="LUMOTIX BD" style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover', marginBottom: '14px' }} />
          <h1 style={{ color: '#ffffff', fontSize: '26px', fontWeight: '800', margin: '0 0 4px' }}>
            LUMOTIX <span style={{ color: '#0A5CB1' }}>BD</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>Create your free account</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>FULL NAME</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>👤</span>
              <input type="text" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} required style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#ffcc00'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'} />
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>EMAIL ADDRESS</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>✉️</span>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#ffcc00'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'} />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>PASSWORD</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>🔒</span>
              <input type={showPassword ? 'text' : 'password'} placeholder="Min 6 characters" value={password} onChange={e => setPassword(e.target.value)} required style={{ ...inputStyle, paddingRight: '44px' }}
                onFocus={e => e.target.style.borderColor = '#ffcc00'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>CONFIRM PASSWORD</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>🔒</span>
              <input type={showPassword ? 'text' : 'password'} placeholder="Repeat your password" value={confirm} onChange={e => setConfirm(e.target.value)} required style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#ffcc00'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'} />
            </div>
          </div>

          {error && (
            <div style={{ background: 'rgba(229,62,62,0.15)', border: '1px solid rgba(229,62,62,0.4)', borderRadius: '8px', padding: '10px 14px', color: '#fc8181', fontSize: '13px', marginBottom: '16px' }}>
              ⚠️ {error}
            </div>
          )}

          <button type="submit" disabled={loading}
            style={{ width: '100%', padding: '14px', marginTop: '8px', background: loading ? 'rgba(255,204,0,0.5)' : 'linear-gradient(135deg, #ffcc00 0%, #e6b800 100%)', color: '#004080', border: 'none', borderRadius: '10px', fontWeight: '800', fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 4px 20px rgba(255,204,0,0.3)' }}>
            {loading ? 'Creating Account...' : 'Create Account →'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', padding: '0 12px' }}>Already have an account?</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
        </div>

        <Link to="/login" style={{ display: 'block', textAlign: 'center', padding: '13px', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: '10px', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: '600', fontSize: '15px' }}
          onMouseOver={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#ffcc00'; (e.currentTarget as HTMLAnchorElement).style.color = '#ffcc00'; }}
          onMouseOut={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.2)'; (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.8)'; }}>
          Login to Existing Account
        </Link>
      </div>
    </div>
  );
};

export default Signup;