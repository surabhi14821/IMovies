import dotenv from 'dotenv';
dotenv.config();
import connectDB from '../config/db.js';
import Movie from '../models/Movie.js';
const movies = [
  { title:'The Last Horizon', genre:['Sci-Fi','Adventure'], duration:142, language:'English', rating:8.7, releaseDate:'2026-10-10', featured:true, description:'A daring crew travels beyond the known stars and discovers a signal that could change humanity forever.', poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg' },
  { title:'Midnight Run', genre:['Action','Thriller'], duration:118, language:'English', rating:8.1, releaseDate:'2026-09-18', featured:true, description:'One night, one city and one impossible mission. A former detective races to uncover the truth.', poster:'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg' },
  { title:'Letters to Tomorrow', genre:['Drama','Romance'], duration:126, language:'Hindi', rating:7.9, releaseDate:'2026-08-22', featured:false, description:'Two strangers find a collection of letters that connects their families across generations.', poster:'https://image.tmdb.org/t/p/w500/6KErczPBROQty7QoIsaa6wJYXZi.jpg', backdrop:'' },
  { title:'The Hidden Kingdom', genre:['Fantasy','Adventure'], duration:135, language:'English', rating:8.4, releaseDate:'2026-11-02', featured:true, description:'A young mapmaker discovers a forgotten kingdom hidden behind the mountains.', poster:'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', backdrop:'' },
  { title:'Laugh Out Loud', genre:['Comedy'], duration:109, language:'Hindi', rating:7.5, releaseDate:'2026-07-14', featured:false, description:'A chaotic family road trip turns into a hilarious adventure full of unexpected surprises.', poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop:'' },
  { title:'Deep Blue', genre:['Mystery','Thriller'], duration:121, language:'English', rating:8.0, releaseDate:'2026-06-30', featured:false, description:'A marine researcher investigates an unusual discovery beneath the ocean floor.', poster:'https://image.tmdb.org/t/p/w500/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg', backdrop:'' }
];
await connectDB();
await Movie.deleteMany({});
await Movie.insertMany(movies);
console.log(`Seeded ${movies.length} movies`);
process.exit(0);
