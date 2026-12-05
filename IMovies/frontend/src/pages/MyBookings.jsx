import { useEffect,useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Ticket,CalendarDays,Clock, XCircle } from 'lucide-react';
import api from '../services/api';
export default function MyBookings(){
 const [bookings,setBookings]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState('');
 const location=useLocation();
 const load=()=>api.get('/bookings/my').then(r=>setBookings(r.data.bookings)).catch(e=>setError(e.response?.data?.message||'Could not load bookings.'));
 useEffect(()=>{load();},[]);
 async function cancel(id){if(!window.confirm('Cancel this booking?'))return;setBusy(id);try{await api.patch(`/bookings/${id}/cancel`);await load();}catch(e){setError(e.response?.data?.message||'Could not cancel booking.');}finally{setBusy('');}}
 return <main className="page-wrap"><div className="section-heading"><div><div className="eyebrow">YOUR MOVIE PLANS</div><h1>My bookings</h1><p className="muted">All your tickets, in one place.</p></div><Ticket size={30}/></div>{location.state?.success&&<div className="notice success">{location.state.success}</div>}{error&&<div className="notice error">{error}</div>}
 {bookings.length?<div className="booking-list">{bookings.map(b=><article className="booking-card" key={b._id}><img src={b.movie?.poster} alt="" onError={e=>e.currentTarget.src='https://placehold.co/100x140/171b29/ffffff?text=Movie'}/><div className="booking-card-info"><div className="booking-card-top"><h3>{b.movie?.title||'Movie'}</h3><span className={`status ${b.status}`}>{b.status}</span></div><p><CalendarDays size={14}/> {b.showDate} <Clock size={14}/> {b.showtime}</p><p>Seats: <strong>{b.seats.join(', ')}</strong></p><strong className="booking-price">₹{b.totalAmount}</strong></div>{b.status==='confirmed'&&<button className="btn btn-outline btn-small cancel-btn" disabled={busy===b._id} onClick={()=>cancel(b._id)}><XCircle size={14}/>{busy===b._id?'Cancelling':'Cancel'}</button>}</article>)}</div>:<div className="empty"><Ticket size={32}/><h3>No bookings yet</h3><p>Your confirmed movie tickets will appear here.</p><a className="btn btn-primary" href="/">Explore movies</a></div>}</main>;
}
