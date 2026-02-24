const mongoose = require("mongoose");
const TrainingModule = require("./src/models/TrainingModule");
require("dotenv").config();

const MONGO_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/caregiver_training";

async function upsertModule(filter, data) {
  return TrainingModule.findOneAndUpdate(
    filter,
    { $set: data },
    { new: true, upsert: true }
  );
}

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const modules = [
      // 1) Welcome
      {
        title: { en: "Welcome to Care Home Health" },
        description: { en: "Introduction to our company, mission, and what it means to be a caregiver" },
        category: "onboarding",
        contentType: "slides",
        estimatedMinutes: 10,
        pointsValue: 50,
        passingScore: 70,
        isRequired: false,
        isActive: true,
        orderIndex: 1,
        slides: [],
        quiz: []
      },

      // 2) Documentation (MATCH FRONTEND: "Documentation & AxisCare")
      {
        title: { en: "Documentation & AxisCare", hi: "दस्तावेज़ीकरण और AxisCare" },
        description: { en: "Learn the importance of proper documentation and how to use AxisCare effectively" },
        category: "documentation",
        contentType: "slides",
        estimatedMinutes: 20,
        pointsValue: 150,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 2,
        slides: [
          {
            title: { en: "Documentation & AxisCare" },
            content: { en: "The golden rule of healthcare documentation." },
            bulletPoints: [
              { en: "\"If it was not documented, it was not done\"" },
              { en: "Documentation is your professional responsibility" },
              { en: "Protects you, the client, and the agency" }
            ],
            orderIndex: 1
          },
          {
            title: { en: "What is Documentation?" },
            content: { en: "Documentation is the foundation of quality care delivery." },
            bulletPoints: [
              { en: "Written form of communication" },
              { en: "Evidence of care, interactions, and outcomes" },
              { en: "Records interventions and client responses" },
              { en: "Supports present and future care needs" }
            ],
            orderIndex: 2
          },
          {
            title: { en: "Using AxisCare" },
            content: { en: "AxisCare is our official electronic documentation system." },
            bulletPoints: [
              { en: "Clock in / clock out accurately" },
              { en: "Record caregiver notes and daily log" },
              { en: "Document changes in condition" },
              { en: "Report refusals and incidents" }
            ],
            orderIndex: 3
          }
        ],
        quiz: [
          {
            question: { en: "What system does Care Home Health use for documentation?" },
            options: [
              { key: "A", text: { en: "Google Docs" }, isCorrect: false },
              { key: "B", text: { en: "AxisCare" }, isCorrect: true },
              { key: "C", text: { en: "Microsoft Word" }, isCorrect: false },
              { key: "D", text: { en: "Paper forms only" }, isCorrect: false }
            ],
            explanation: { en: "AxisCare is the official system for all caregiver notes and logs." },
            orderIndex: 1
          }
        ]
      },

      // 3) Communication
      {
        title: { en: "Communication Skills" },
        description: { en: "Understanding U.S. family expectations and professional caregiving standards" },
        category: "communication",
        contentType: "slides",
        estimatedMinutes: 18,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 3,
        slides: [],
        quiz: []
      },

      // 4) Safety
      {
        title: { en: "Safety & Infection Control" },
        description: { en: "Non-clinical care for safety, comfort, and dignity of elderly patients" },
        category: "safety",
        contentType: "slides",
        estimatedMinutes: 20,
        pointsValue: 150,
        passingScore: 85,
        isRequired: true,
        isActive: true,
        orderIndex: 4,
        slides: [],
        quiz: []
      },

      // 5) Dementia (your interactive version)
      {
        title: { en: "Caring for Clients with Dementia", hi: "मनोभ्रंश वाले ग्राहकों की देखभाल" },
        description: { en: "Understanding dementia and how to provide compassionate, effective care" },
        category: "scenarios",
        contentType: "slides",
        estimatedMinutes: 25,
        pointsValue: 150,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 5,
        slides: [
          {
            title: { en: "Understanding Dementia" },
            content: { en: "Dementia affects memory, thinking, and behavior. Provide calm, structured support." },
            videoUrl: "https://www.youtube.com/watch?v=8NXfD77R5t8",
            bulletPoints: [
              { en: "Not a normal part of aging" },
              { en: "Alzheimer’s is most common" },
              { en: "Symptoms progress over time" }
            ],
            orderIndex: 1
          }
        ],
        quiz: []
      },

      // 6) Hand Washing (store videoUrl but keep contentType slides until frontend supports video)
      {
        title: { en: "Hand Washing Technique", hi: "हाथ धोने की तकनीक" },
        description: { en: "Proper handwashing technique demonstration - the #1 way to prevent infection" },
        category: "safety",
        contentType: "slides",
        estimatedMinutes: 10,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 6,
        slides: [
          {
            title: { en: "Proper Hand Washing Technique" },
            content: { en: "Watch the video and follow the steps." },
            videoUrl: "https://www.youtube.com/watch?v=3PmVJQUCm4E",
            bulletPoints: [
              { en: "Wet hands with clean running water" },
              { en: "Apply soap and lather for 20 seconds" },
              { en: "Scrub backs, between fingers, under nails" },
              { en: "Rinse and dry" }
            ],
            orderIndex: 1
          }
        ],
        quiz: []
      },

      // 7) Body Mechanics
      {
        title: { en: "Understanding Body Mechanics", hi: "शरीर यांत्रिकी को समझना" },
        description: { en: "Learn proper body mechanics to prevent injury while caring for clients" },
        category: "safety",
        contentType: "slides",
        estimatedMinutes: 15,
        pointsValue: 125,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 7,
        slides: [],
        quiz: []
      },

      // 8) Medication Safety
      {
        title: { en: "Medication Safety Basics", hi: "दवा सुरक्षा मूल बातें" },
        description: { en: "Understanding medication safety and caregiver responsibilities" },
        category: "safety",
        contentType: "slides",
        estimatedMinutes: 20,
        pointsValue: 150,
        passingScore: 85,
        isRequired: true,
        isActive: true,
        orderIndex: 8,
        slides: [],
        quiz: []
      }
    ];

    for (const m of modules) {
      const saved = await upsertModule({ "title.en": m.title.en }, m);
      console.log(`✅ Upserted: ${saved.title.en} (orderIndex=${saved.orderIndex})`);
    }

    console.log("\n🎉 Done seeding modules.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();