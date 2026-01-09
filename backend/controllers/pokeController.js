const axios = require('axios');
exports.getPokemon = async (req, res) => {
  const { name } = req.params;
  try {
    const r = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = {
      id: r.data.id,
      name: r.data.name,
      types: r.data.types.map(t => t.type.name),
      image: r.data.sprites.other['official-artwork'].front_default,
      stats: r.data.stats.map(s => ({ name: s.stat.name, value: s.base_stat }))
    };
    res.json(data);
  } catch (e) { res.status(404).json({ error: 'No encontrado' }); }
};