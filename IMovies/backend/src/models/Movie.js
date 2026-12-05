import mongoose from 'mongoose';
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  genre: { type: [String], default: [] },
  duration: { type: Number, default: 120 },
  language: { type: String, default: 'English' },
  rating: { type: Number, default: 8 },
  releaseDate: { type: String, default: '' },
  poster: { type: String, default: '' },
  backdrop: { type: String, default: '' },
  featured: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model('Movie', movieSchema);
