import express, { Router } from 'express';
import { getWeather} from '../controllers/weatherController.js';

const router = express.Router();

//endpoint
router.get('/:city', getWeather);

export default router;