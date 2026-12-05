import { Router } from 'express';
import { getMovies, getMovie } from '../controllers/movieController.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router = Router();
router.get('/', asyncHandler(getMovies));
router.get('/:id', asyncHandler(getMovie));
export default router;
