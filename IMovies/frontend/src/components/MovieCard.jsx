import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
export default function MovieCard({ movie }) {
  return <Link to={`/movie/${movie._id}`} className="movie-card">
    <div className="poster-wrap"><img src={movie.poster} alt={`${movie.title} poster`} loading="lazy" onError={e => {e.currentTarget.src='https://placehold.co/400x600/171b29/ffffff?text=IMovies';}}/><span className="rating"><Star size={13} fill="currentColor"/> {movie.rating?.toFixed(1)}</span><span className="card-overlay">View details</span></div>
    <div className="movie-meta"><h3>{movie.title}</h3><p>{movie.genre?.slice(0,2).join(' • ')} <span>·</span> <Clock size={12}/> {movie.duration} min</p></div>
  </Link>;
}
