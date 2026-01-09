const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashedPassword });
    res.status(201).json({ message: 'Usuario creado' });
  } catch (e) { res.status(400).json({ error: 'Email duplicado' }); }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
  res.json({ token, favorites: user.favorites });
};

exports.toggleFavorite = async (req, res) => {
   const { pokemonName } = req.body;
   const userId = req.user.userId;
   const user = await User.findByPk(userId);
   let favs = [...(user.favorites || [])];

   const index = favs.indexOf(pokemonName);
   if(index === -1) favs.push(pokemonName);
   else favs.splice(index, 1);

   await User.update({ favorites: favs }, { where: { id: userId } });
   res.json(favs);
};