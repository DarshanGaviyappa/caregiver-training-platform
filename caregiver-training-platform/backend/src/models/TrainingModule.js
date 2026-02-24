const mongoose = require('mongoose');

const trainingModuleSchema = new mongoose.Schema({
  title: {
    en: { type: String, required: true },
    hi: String,
    gu: String,
    ne: String
  },
  description: {
    en: String,
    hi: String,
    gu: String,
    ne: String
  },
  category: {
    type: String,
    required: true,
    enum: ['onboarding', 'documentation', 'communication', 'safety', 'scenarios']
  },
  contentType: {
    type: String,
    required: true,
    enum: ['slides', 'video', 'quiz', 'scenario']
  },
  slides: [{
    title: {
      en: String,
      hi: String,
      gu: String,
      ne: String
    },
    content: {
      en: String,
      hi: String,
      gu: String,
      ne: String
    },
    bulletPoints: [{
      en: String,
      hi: String,
      gu: String,
      ne: String
    }],
    videoUrl: String,
    imageUrl: String,
    orderIndex: Number
  }],
  quiz: [{
    question: {
      en: String,
      hi: String,
      gu: String,
      ne: String
    },
    options: [{
      key: String,
      text: {
        en: String,
        hi: String,
        gu: String,
        ne: String
      },
      isCorrect: Boolean
    }],
    explanation: {
      en: String,
      hi: String,
      gu: String,
      ne: String
    },
    orderIndex: Number
  }],
  pointsValue: {
    type: Number,
    default: 100
  },
  passingScore: {
    type: Number,
    default: 70
  },
  estimatedMinutes: Number,
  isRequired: {
    type: Boolean,
    default: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  orderIndex: Number
}, {
  timestamps: true
});

module.exports = mongoose.model('TrainingModule', trainingModuleSchema);