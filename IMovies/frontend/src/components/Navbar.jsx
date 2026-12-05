import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Clapperboard, Ticket, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <header className="navbar"><Link to="/" className="brand"><span className="brand-icon"><Clapperboard size={21}/></span>iMOVIES<span className="brand-dot">.</span></Link>
    <nav><NavLink to="/">Discover</NavLink>{user && <NavLink to="/bookings"><Ticket size={16}/> My bookings</NavLink>}</nav>
    <div className="nav-right">{user ? <><span className="welcome"><UserRound size={15}/> {user.name.split(' ')[0]}</span><button className="btn btn-outline btn-small" onClick={() => {logout();navigate('/');}}><LogOut size={15}/> Logout</button></> : <><Link className="nav-login" to="/login">Log in</Link><Link className="btn btn-primary btn-small" to="/register">Sign up</Link></>}</div>
  </header>;
}
