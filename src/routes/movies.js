const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const mongoose = require('mongoose');

/**
 * ENDPOINTS:
 * - GET /api/movies               -> listado con filtros (varios query params)
 * - GET /api/movies/search        -> filtros compuestos (genre + director AND)
 * - GET /api/movies/duration      -> duración entre min y max
 * - GET /api/movies/genres        -> buscar por múltiples géneros (IN)
 * - GET /api/movies/exclude       -> excluir por director (NE/NOT)
 * - GET /api/movies/project       -> proyectar campos
 * - GET /api/movies/sort          -> ordenar por año (query sort)
 * - GET /api/movies/stats/genre-count -> agrupar y contar por género
 * - GET /api/movies/recent        -> la película/serie más reciente (limit)
 */

// 1) GET /api/movies?year_gte=YYYY&sort=year:asc&fields=title,year,director
router.get('/', async (req, res) => {
  try {
    const { year_gte, sort, fields, limit, type } = req.query;
    const filter = {};

    if (year_gte) filter.year = { $gte: Number(year_gte) };
    if (type) filter.type = type; // movie o series

    let query = Movie.find(filter);

    // Proyección
    if (fields) {
      const proj = fields.split(',').join(' ');
      query = query.select(proj);
    }

    // Sorting: ejemplo sort=year:desc
    if (sort) {
      const [key, order] = sort.split(':');
      query = query.sort({ [key]: order === 'desc' ? -1 : 1 });
    }

    if (limit) query = query.limit(Number(limit));

    const results = await query.exec();
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2) AND query: GET /api/movies/search?genre=Accion&director=Spielberg
router.get('/search', async (req, res) => {
  try {
    const { genre, director } = req.query;
    if (!genre || !director) return res.status(400).json({ error: 'genre y director son requeridos' });

    // AND: género en el array y director exacto
    const movies = await Movie.find({ genres: genre, director: director });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3) duración entre min y max: GET /api/movies/duration?min=80&max=120
router.get('/duration', async (req, res) => {
  try {
    const min = Number(req.query.min ?? 0);
    const max = Number(req.query.max ?? 10000);
    const movies = await Movie.find({ duration: { $gte: min, $lte: max } });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4) buscar por múltiples géneros IN: GET /api/movies/genres?in=Accion,Comedia
router.get('/genres', async (req, res) => {
  try {
    const { in: inGenres } = req.query; // query param 'in'
    if (!inGenres) return res.status(400).json({ error: 'in query param requerido' });

    const genresArray = inGenres.split(',').map(g => g.trim());
    // buscamos documentos donde al menos uno de los géneros está en genresArray
    const movies = await Movie.find({ genres: { $in: genresArray } });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5) excluir por director: GET /api/movies/exclude?director=Alguien
router.get('/exclude', async (req, res) => {
  try {
    const { director } = req.query;
    if (!director) return res.status(400).json({ error: 'director es requerido' });

    const movies = await Movie.find({ director: { $ne: director } });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6) proyectar (title, year, director) -> GET /api/movies/project?fields=title,year,director
router.get('/project', async (req, res) => {
  try {
    const { fields } = req.query;
    if (!fields) return res.status(400).json({ error: 'fields es requerido' });

    const proj = fields.split(',').join(' ');
    const movies = await Movie.find({}).select(proj);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7) ordenar por año: GET /api/movies/sort?by=year&order=desc
router.get('/sort', async (req, res) => {
  try {
    const { by = 'year', order = 'desc' } = req.query;
    const movies = await Movie.find({}).sort({ [by]: order === 'desc' ? -1 : 1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8) contar cuántas por género: GET /api/movies/stats/genre-count
router.get('/stats/genre-count', async (req, res) => {
  try {
    // pipeline: unwind genres, group by genre, count
    const pipeline = [
      { $unwind: '$genres' },
      { $group: { _id: '$genres', count: { $sum: 1 } } },
      { $project: { genre: '$_id', count: 1, _id: 0 } },
      { $sort: { count: -1 } }
    ];
    const result = await Movie.aggregate(pipeline);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 9) Mostrar detalles de duración y género (project): GET /api/movies/details?fields=duration,genres
router.get('/details', async (req, res) => {
  try {
    const { fields = 'duration,genres' } = req.query;
    const proj = fields.split(',').join(' ');
    const movies = await Movie.find({}).select(proj);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 10) obtener la más reciente: GET /api/movies/recent?limit=1
router.get('/recent', async (req, res) => {
  try {
    const limit = Number(req.query.limit ?? 1);
    const movies = await Movie.find({}).sort({ year: -1 }).limit(limit);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
