const express = require('express');
const TrainingModule = require('../models/TrainingModule');
const UserProgress = require('../models/UserProgress');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all training modules with user progress
router.get('/modules', authenticateToken, async (req, res) => {
  try {
    console.log('📚 GET /modules - User:', req.user.email);

    const modules = await TrainingModule.find({ isActive: true })
      .sort({ orderIndex: 1 });

    const progress = await UserProgress.find({ userId: req.user.userId });
    
    console.log(`✅ Found ${modules.length} modules, ${progress.length} progress records`);
    
    const modulesWithProgress = modules.map(module => {
      const moduleProgress = progress.find(p => p.moduleId.toString() === module._id.toString());
      return {
        ...module.toObject(),
        progress: moduleProgress ? {
          status: moduleProgress.status,
          score: moduleProgress.quizScore,
          completedAt: moduleProgress.completedAt
        } : null
      };
    });

    res.json(modulesWithProgress);
  } catch (error) {
    console.error('❌ Error fetching modules:', error);
    res.status(500).json({ error: 'Error fetching training modules' });
  }
});

// Get single module with full details
router.get('/modules/:id', authenticateToken, async (req, res) => {
  try {
    console.log('📖 GET /modules/:id - Module ID:', req.params.id);

    const module = await TrainingModule.findById(req.params.id);
    
    if (!module) {
      console.log('❌ Module not found:', req.params.id);
      return res.status(404).json({ error: 'Module not found' });
    }

    const progress = await UserProgress.findOne({
      userId: req.user.userId,
      moduleId: req.params.id
    });

    console.log('✅ Module found:', module.title.en);

    res.json({
      _id: module._id,
      title: module.title,
      description: module.description,
      isRequired: module.isRequired,
      pointsValue: module.pointsValue,
      quiz: module.quiz,
      progress: progress ? {
        status: progress.status,
        currentSlide: progress.currentSlide || 0,
        score: progress.quizScore,
        completedAt: progress.completedAt
      } : {
        status: 'not_started',
        currentSlide: 0
      }
    });
  } catch (error) {
    console.error('❌ Error fetching module:', error);
    res.status(500).json({ error: 'Error fetching module' });
  }
});

// Complete module (UPDATED TO AWARD POINTS)
router.post('/modules/:id/complete', authenticateToken, async (req, res) => {
  try {
    const { score } = req.body;
    console.log('✅ Module completion - User:', req.user.email, 'Score:', score);

    // Get module to check points value
    const module = await TrainingModule.findById(req.params.id);
    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    // Find or create user progress
    let progress = await UserProgress.findOne({
      userId: req.user.userId,
      moduleId: req.params.id
    });

    const isFirstCompletion = !progress || progress.status !== 'completed';

    if (!progress) {
      progress = new UserProgress({
        userId: req.user.userId,
        moduleId: req.params.id,
        startedAt: new Date()
      });
    }

    progress.status = 'completed';
    progress.quizScore = score || 100;
    progress.completedAt = new Date();
    progress.lastAccessedAt = new Date();

    await progress.save();

    // Award points to user (only on first completion)
    if (isFirstCompletion && score >= 80) {
      const user = await User.findById(req.user.userId);
      
      if (user) {
        const pointsToAward = module.pointsValue || 100;
        user.points.totalPoints += pointsToAward;
        user.points.currentLevel = Math.floor(user.points.totalPoints / 500) + 1;
        await user.save();
        
        console.log(`💰 Points awarded: ${pointsToAward} (Total: ${user.points.totalPoints})`);
        
        return res.json({ 
          message: 'Module completed successfully', 
          score: progress.quizScore,
          pointsEarned: pointsToAward,
          totalPoints: user.points.totalPoints,
          currentLevel: user.points.currentLevel
        });
      }
    }

    res.json({ 
      message: 'Module completed successfully', 
      score: progress.quizScore,
      pointsEarned: 0
    });
  } catch (error) {
    console.error('❌ Error completing module:', error);
    res.status(500).json({ error: 'Error completing module' });
  }
});

// Get overall progress stats
router.get('/progress', authenticateToken, async (req, res) => {
  try {
    console.log('📊 GET /progress - User:', req.user.email);

    const allModules = await TrainingModule.find({ isActive: true });
    const userProgress = await UserProgress.find({ userId: req.user.userId });
    
    const completed = userProgress.filter(p => p.status === 'completed').length;
    const total = allModules.filter(m => m.isRequired).length;
    
    console.log(`Progress: ${completed}/${total} modules completed`);
    
    res.json({
      completedModules: completed,
      totalModules: total,
      percentComplete: total > 0 ? Math.round((completed / total) * 100) : 0
    });
  } catch (error) {
    console.error('❌ Error fetching progress:', error);
    res.status(500).json({ error: 'Error fetching progress' });
  }
});

module.exports = router;