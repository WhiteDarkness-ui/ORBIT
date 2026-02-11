import express from 'express';
import { 
  getDebris, 
  getDebrisByRisk, 
  getStats, 
  analyzeDebris, 
  getInsights 
} from '../controllers/debrisController.js';

const router = express.Router();

// GET all debris
router.get('/', getDebris);

// GET debris statistics
router.get('/stats', getStats);

// GET debris by risk level
router.get('/risk/:level', getDebrisByRisk);

// GET AI analysis of high-risk debris
router.get('/analyze', analyzeDebris);

// GET AI-generated insights
router.get('/insights', getInsights);

export default router;
