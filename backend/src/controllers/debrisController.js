import { getAllDebris, getDebrisByRiskLevel, getDebrisStats } from '../services/debrisService.js';
import { analyzeDebrisRisk, generateDebrisInsights } from '../services/claudeService.js';

export async function getDebris(req, res) {
  try {
    const debris = getAllDebris();
    res.json({
      success: true,
      count: debris.length,
      data: debris,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getDebrisByRisk(req, res) {
  try {
    const { level } = req.params;
    const debris = getDebrisByRiskLevel(level);
    res.json({
      success: true,
      riskLevel: level.toUpperCase(),
      count: debris.length,
      data: debris,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getStats(req, res) {
  try {
    const stats = getDebrisStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function analyzeDebris(req, res) {
  try {
    const debris = getAllDebris();
    const risky = debris.filter(d => d.riskLevel === 'HIGH' || d.riskLevel === 'CRITICAL');
    
    const analysis = await analyzeDebrisRisk(risky);
    res.json({
      success: true,
      analysis,
      debrisCount: risky.length,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getInsights(req, res) {
  try {
    const debris = getAllDebris();
    const insights = await generateDebrisInsights(debris);
    res.json({
      success: true,
      insights,
      debrisCount: debris.length,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
