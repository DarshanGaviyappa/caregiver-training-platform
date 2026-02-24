const mongoose = require('mongoose');

const userProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  moduleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TrainingModule',
    required: true
  },
  status: {
    type: String,
    enum: ['not_started', 'in_progress', 'completed', 'failed'],
    default: 'not_started'
  },
  currentSlide: {
    type: Number,
    default: 0
  },
  quizScore: Number,
  quizAnswers: [{
    questionIndex: Number,
    selectedOption: String,
    isCorrect: Boolean
  }],
  attempts: {
    type: Number,
    default: 0
  },
  timeSpentMinutes: {
    type: Number,
    default: 0
  },
  startedAt: Date,
  completedAt: Date,
  lastAccessedAt: Date
}, {
  timestamps: true
});

userProgressSchema.index({ userId: 1, moduleId: 1 }, { unique: true });

module.exports = mongoose.model('UserProgress', userProgressSchema);
