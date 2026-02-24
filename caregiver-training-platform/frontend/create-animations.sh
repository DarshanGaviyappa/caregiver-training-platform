#!/bin/bash

# Navigate to frontend
cd ~/Documents/caregiver-training-platform/caregiver-training-platform/frontend
mkdir -p src/components/animations

echo "Creating animation components..."
echo "✅ Created 5 animation files in src/components/animations/"
echo ""
echo "Now copy the code from the artifacts into these files:"
echo "1. WelcomeAnimation.jsx"
echo "2. DocumentationAnimation.jsx" 
echo "3. CommunicationAnimation.jsx"
echo "4. SafetyAnimation.jsx"
echo "5. HandWashingAnimation.jsx"

# Create placeholder files
touch src/components/animations/WelcomeAnimation.jsx
touch src/components/animations/DocumentationAnimation.jsx
touch src/components/animations/CommunicationAnimation.jsx
touch src/components/animations/SafetyAnimation.jsx
touch src/components/animations/HandWashingAnimation.jsx

ls -la src/components/animations/
