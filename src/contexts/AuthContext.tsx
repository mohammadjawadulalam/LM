// // import React, { createContext, useContext, useState, useEffect } from 'react';

// // interface User {
// //   email: string;
// //   name: string;
// // }

// // interface AuthContextType {
// //   user: User | null;
// //   login: (email: string, password: string) => Promise<boolean>;
// //   signup: (name: string, email: string, password: string) => Promise<boolean>;
// //   logout: () => void;
// // }

// // const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (!context) throw new Error('useAuth must be used within AuthProvider');
// //   return context;
// // };

// // export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
// //   const [user, setUser] = useState<User | null>(null);

// //   useEffect(() => {
// //     const storedUser = localStorage.getItem('user');
// //     if (storedUser) {
// //       try {
// //         setUser(JSON.parse(storedUser));
// //       } catch {
// //         localStorage.removeItem('user');
// //       }
// //     }
// //   }, []);

// //   const login = async (email: string, password: string): Promise<boolean> => {
// //     const storedUser = localStorage.getItem('user');
// //     if (storedUser) {
// //       const parsedUser = JSON.parse(storedUser);
// //       if (parsedUser.email === email) {
// //         setUser(parsedUser);
// //         return true;
// //       }
// //     }
// //     return false;
// //   };

// //   const signup = async (name: string, email: string, password: string): Promise<boolean> => {
// //     const newUser: User = { name, email };
// //     localStorage.setItem('user', JSON.stringify(newUser));
// //     setUser(newUser);
// //     return true;
// //   };

// //   const logout = () => {
// //     setUser(null);
// //     localStorage.removeItem('user');
// //   };

// //   return (
// //     <AuthContext.Provider value={{ user, login, signup, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };
// import React, { createContext, useContext, useState, useEffect } from 'react';

// interface User {
//   email: string;
//   name: string;
// }

// interface AuthContextType {
//   user: User | null;
//   login: (email: string, password: string) => Promise<boolean>;
//   signup: (name: string, email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// };

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);

//   useEffect(() => {
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) {
//       try {
//         setUser(JSON.parse(storedUser));
//       } catch {
//         localStorage.removeItem('user');
//       }
//     }
//   }, []);

//   const login = async (email: string, password: string): Promise<boolean> => {
//     const storedUser = localStorage.getItem('user');
//     const storedPassword = localStorage.getItem('userPassword');
//     if (storedUser && storedPassword) {
//       const parsedUser = JSON.parse(storedUser);
//       if (parsedUser.email === email && storedPassword === password) {
//         setUser(parsedUser);
//         return true;
//       }
//     }
//     return false;
//   };

//   const signup = async (name: string, email: string, password: string): Promise<boolean> => {
//     const newUser: User = { name, email };
//     localStorage.setItem('user', JSON.stringify(newUser));
//     localStorage.setItem('userPassword', password);
//     setUser(newUser);
//     return true;
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('user');
//     localStorage.removeItem('userPassword');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, signup, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from 'react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On app load — check if token exists and get user info
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};