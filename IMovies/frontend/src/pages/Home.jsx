import { useEffect, useState } from 'react';
import { Search, PlayCircle, Sparkles } from 'lucide-react';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
export default function Home() {
  const [movies,setMovies]=useState([]), [search,setSearch]=useState(''), [loading,setLoading]=useState(true), [error,setError]=useState('');
  useEffect(()=>{api.get('/movies').then(r=>setMovies(r.data.movies)).catch(e=>setError(e.response?.data?.message||'Cannot load movies. Start the backend and seed the database.')).finally(()=>setLoading(false));},[]);
  const filtered=movies.filter(m=>m.title.toLowerCase().includes(search.toLowerCase())||m.genre.join(' ').toLowerCase().includes(search.toLowerCase()));
  const featured=movies.find(m=>m.featured)||movies[0];
  return <main>
    <section className="hero" style={featured?.backdrop?{backgroundImage:`linear-gradient(90deg,#090b12 4%,rgba(9,11,18,.88) 43%,rgba(9,11,18,.25)),url(${featured.backdrop})`}:{}}>
      <div className="hero-content"><div className="eyebrow"><Sparkles size={14}/> YOUR NEXT GREAT EXPERIENCE</div><h1>Movies are better<br/><span>on the big screen.</span></h1><p>Discover stories worth watching. Find your show, pick your seats and make it a movie night.</p><div className="hero-actions"><a href="#movies" className="btn btn-primary"><PlayCircle size={17}/> Explore movies</a><span className="hero-note">✦ Simple. Secure. Seamless.</span></div></div>
      <div className="hero-stamp"><span>NOW</span><strong>SHOWING</strong><small>ON IMOVIES</small></div>
    </section>
    <section className="section" id="movies"><div className="section-heading"><div><div className="eyebrow">CURATED FOR YOU</div><h2>Explore movies</h2><p className="muted">Find something you'll love.</p></div><label className="search-box"><Search size={17}/><input placeholder="Search movies or genres…" value={search} onChange={e=>setSearch(e.target.value)}/></label></div>
      {loading?<div className="loading">Loading movies…</div>:error?<div className="notice error">{error}</div>:filtered.length?<div className="movie-grid">{filtered.map(m=><MovieCard key={m._id} movie={m}/>)}</div>:<div className="empty">No movies match your search.</div>}
    </section>
    <footer className="footer"><span className="brand">iMOVIES<span className="brand-dot">.</span></span><span>Made for movie lovers · Demo booking platform</span></footer>
  </main>;
}
