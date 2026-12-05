import { Routes,Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Auth from './pages/Auth';
import MovieDetails from './pages/MovieDetails';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
export default function App(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/movie/:id" element={<MovieDetails/>}/><Route path="/book/:id" element={<ProtectedRoute><Booking/></ProtectedRoute>}/><Route path="/bookings" element={<ProtectedRoute><MyBookings/></ProtectedRoute>}/><Route path="*" element={<main className="page-wrap"><h1>Page not found</h1><a href="/">Go home</a></main>}/></Routes></>}
