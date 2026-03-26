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
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const login = async (email: string, password: string): Promise<boolean> => {
//     // Mock login: Check against stored user
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) {
//       const parsedUser = JSON.parse(storedUser);
//       if (parsedUser.email === email) {
//         setUser(parsedUser);
//         return true;
//       }
//     }
//     return false;
//   };

//   const signup = async (name: string, email: string, password: string): Promise<boolean> => {
//     // Mock signup: Store user in localStorage
//     const newUser: User = { name, email };
//     localStorage.setItem('user', JSON.stringify(newUser));
//     setUser(newUser);
//     return true;
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, signup, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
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

  useEffect(() => {
    console.log('AuthProvider useEffect running'); // Debug
    const storedUser = localStorage.getItem('user');
    console.log('Stored user from localStorage:', storedUser); // Debug
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log('Parsed user:', parsedUser); // Debug
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log('Login called with email:', email); // Debug
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      console.log('Login successful, setting user:', parsedUser); // Debug
      setUser(parsedUser);
      return true;
    }
    console.log('Login failed: no stored user'); // Debug
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    console.log('Signup called with name:', name, 'email:', email); // Debug
    const newUser: User = { name, email };
    localStorage.setItem('user', JSON.stringify(newUser));
    console.log('Signup successful, setting user:', newUser); // Debug
    setUser(newUser);
    return true;
  };

  const logout = () => {
    console.log('Logout called'); // Debug
    setUser(null);
    localStorage.removeItem('user');
  };

  console.log('AuthProvider rendering with user:', user); // Debug

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
  
};