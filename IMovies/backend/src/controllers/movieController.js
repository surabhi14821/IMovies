import Movie from '../models/Movie.js';
export async function getMovies(req, res) {
  const filter = {};
  if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
  if (req.query.genre) filter.genre = req.query.genre;
  const movies = await Movie.find(filter).sort({ featured: -1, createdAt: -1 });
  res.json({ movies });
}
export async function getMovie(req, res) {
  const movie = await Movie.findById(req.params.id);
  if (!movie) return res.status(404).json({ message: 'Movie not found.' });
  res.json({ movie });
}
