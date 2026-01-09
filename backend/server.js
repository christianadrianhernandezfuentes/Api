require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

// Middleware Auth
const verifyToken = (req, res, next) => {
   const token = req.headers['authorization'];
   if(!token) return res.status(403).send('Token requerido');
   try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
   catch { res.status(401).send('Invalido'); }
};

// Rutas
const auth = require('./controllers/authController');
const poke = require('./controllers/pokeController');

app.post('/api/auth/register', auth.register);
app.post('/api/auth/login', auth.login);
app.post('/api/user/favorite', verifyToken, auth.toggleFavorite);
app.get('/api/pokemon/:name', poke.getPokemon);

sequelize.sync({ force: false }).then(() => {
  console.log('DB Conectada');
  app.listen(process.env.PORT || 5000, () => console.log('Server ON'));
});