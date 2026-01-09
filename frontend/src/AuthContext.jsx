import { createContext, useState } from 'react';
import api from './api';
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);
   const [favorites, setFavorites] = useState([]);

   const login = async (email, password) => {
     const res = await api.post('/api/auth/login', { email, password });
     localStorage.setItem('token', res.data.token);
     setUser({ token: res.data.token });
     setFavorites(res.data.favorites || []);
   };

   const toggleFav = async (name) => {
     const res = await api.post('/api/user/favorite', { pokemonName: name });
     setFavorites(res.data);
   };
   return (
     <AuthContext.Provider value={{ user, favorites, login, toggleFav }}>
       {children}
     </AuthContext.Provider>
   );
};