import { useEffect,useState } from 'react';
import { useParams,Link } from 'react-router-dom';
import { Star,Clock,CalendarDays,ArrowLeft } from 'lucide-react';
import api from '../services/api';
export default function MovieDetails(){
 const {id}=useParams();const [movie,setMovie]=useState(null),[error,setError]=useState('');
 useEffect(()=>{api.get(`/movies/${id}`).then(r=>setMovie(r.data.movie)).catch(e=>setError(e.response?.data?.message||'Could not load movie.'));},[id]);
 if(error)return <main className="page-wrap"><div className="notice error">{error}</div><Link to="/">← Home</Link></main>;
 if(!movie)return <div className="loading">Loading movie…</div>;
 return <main className="details-page"><Link to="/" className="back-link"><ArrowLeft size={15}/> Back to movies</Link><div className="details-layout"><img className="details-poster" src={movie.poster} alt={movie.title} onError={e=>e.currentTarget.src='https://placehold.co/400x600/171b29/ffffff?text=IMovies'}/><div className="details-info"><div className="eyebrow">NOW SHOWING</div><h1>{movie.title}</h1><div className="details-tags"><span><Star size={15} fill="currentColor"/> {movie.rating}/10</span><span><Clock size={15}/> {movie.duration} min</span><span><CalendarDays size={15}/> {movie.releaseDate||'Coming soon'}</span></div><div className="genre-tags">{movie.genre.map(g=><span key={g}>{g}</span>)}</div><p>{movie.description}</p><div className="booking-panel"><div><strong>Ready for movie night?</strong><small>Choose your show and seats in the next step.</small></div><Link className="btn btn-primary" to={`/book/${movie._id}`}>Book tickets <span>→</span></Link></div></div></div></main>;
}
