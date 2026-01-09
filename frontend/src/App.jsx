import { useState, useContext } from 'react';
import { AuthContext, AuthProvider } from './AuthContext';
import api from './api';

function Pokedex() {
  const { user, login, favorites, toggleFav } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [search, setSearch] = useState('pikachu');
  const [poke, setPoke] = useState(null);

  const handleLogin = (e) => { e.preventDefault(); login(email, pass); };
  const buscar = async () => {
     try { const res = await api.get(`/api/pokemon/${search}`); setPoke(res.data); }
     catch { alert('No encontrado'); }
  };

  if (!user) return (
    <form onSubmit={handleLogin}>
       <h2>Login</h2>
       <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
       <input type="password" placeholder="Pass" onChange={e=>setPass(e.target.value)}/>
       <button>Entrar</button>
    </form>
  );

  return (
    <div>
       <h1>Pokedex BFF</h1>
       <input value={search} onChange={e=>setSearch(e.target.value)}/>
       <button onClick={buscar}>Buscar</button>
       {poke && (
         <div style={{border: '1px solid #ccc', padding: 20, marginTop: 20}}>
            <h3>{poke.name}</h3>
            <img src={poke.image} width="150" />
            <button onClick={() => toggleFav(poke.name)}>
              {favorites.includes(poke.name) ? '❤️' : '🤍'}
            </button>
            <ul>{poke.stats.map(s => <li key={s.name}>{s.name}: {s.value}</li>)}</ul>
         </div>
       )}
    </div>
  );
}

export default function App() {
  return <AuthProvider><Pokedex /></AuthProvider>;
}