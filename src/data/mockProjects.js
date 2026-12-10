export const initialProjects = [
  {
    id: "proj-101",
    title: "LiDAR-Guided Campus Delivery Rover",
    tagline: "Autonomous 4-wheel rover for hostel-to-library document drops.",
    status: "Available for Continuation",
    category: "Hardware & Robotics",
    techStack: ["Arduino Mega", "ROS2", "RPLIDAR A1", "Python"],
    failureTag: "Power & Weight Bottleneck",
    attempted:
      "Built a 3D-printed chassis with dual 12V DC motors, ultrasonic collision sensors, and a Raspberry Pi 4 running SLAM navigation.",
    worked:
      "Motor controller PWM driver, obstacle avoidance logic, and indoor floor mapping at speeds under 0.8 m/s.",
    failed:
      "PLA chassis warped under the 4.2 kg SLA battery weight, and outdoor sunlight blinded the cheap IR wheel encoders—causing drift after 15 meters.",
    unfinished: [
      "Switch from PLA to aluminum extrusion frame",
      "Replace IR encoders with magnetic Hall-effect encoders",
      "Integrate campus GPS waypoints for outdoor paths",
    ],
    assets: {
      repoUrl: "https://github.com/example/campus-rover-v1",
      docsNote: "Includes full Fritzing wiring schematics & BOM cost sheet (₹6,400 spent).",
    },
    lineage: [
      {
        generation: 1,
        team: "Team RoboKnights (Sem 5)",
        period: "Aug – Nov 2026",
        outcome: "Abandoned after hardware prototype testing due to exam deadlines.",
      },
    ],
  },
  {
    id: "proj-102",
    title: "Vernacular Lecture Summarizer & Quiz Bot",
    tagline: "Converts recorded engineering lectures into regional-language flashcards.",
    status: "Abandoned",
    category: "AI & EdTech",
    techStack: ["React", "Node.js", "Whisper API", "PostgreSQL"],
    failureTag: "API Cost & Latency",
    attempted:
      "Real-time audio transcription and LLM concept extraction for 60-minute recorded classroom lectures.",
    worked:
      "Audio chunking pipeline, clean React flashcard UI, and automated JSON quiz generator.",
    failed:
      "Running Whisper + GPT inference synchronously on 60-minute audio files timed out on free-tier hosting and burned through our ₹2,000 API credit in 4 days.",
    unfinished: [
      "Implement background job queue (BullMQ / Redis)",
      "Swap cloud transcription for local faster-whisper quantized model",
    ],
    assets: {
      repoUrl: "https://github.com/example/lecture-afterlife",
      docsNote: "React frontend is 90% complete; backend needs queue architecture.",
    },
    lineage: [
      {
        generation: 1,
        team: "ByteBuilders",
        period: "Jul – Oct 2026",
        outcome: "Shelved due to cloud hosting costs.",
      },
    ],
  },
  {
    id: "proj-103",
    title: "Smart Hostel Mess Waste & Demand Predictor",
    tagline: "ML model forecasting daily meal counts to cut hostel food waste.",
    status: "Completed",
    category: "Data Science",
    techStack: ["Python", "Scikit-Learn", "FastAPI", "React"],
    failureTag: "Cold-Start Data Gap",
    attempted:
      "Predicting lunch/dinner headcount across 4 hostel blocks using historical swipe logs and exam calendars.",
    worked:
      "Random Forest regressor hit 91% accuracy after adding Friday/weekend travel patterns; adopted by Hostel Block B.",
    failed:
      "Initial neural network overfit badly on 3 weeks of data—switching to a simpler feature-engineered Random Forest solved it.",
    unfinished: [],
    assets: {
      repoUrl: "https://github.com/example/mess-forecast",
      docsNote: "Includes anonymized 6-month meal swipe dataset (CSV).",
    },
    lineage: [
      {
        generation: 1,
        team: "DataCooks",
        period: "Jan – Apr 2026",
        outcome: "Abandoned (Model overfit on raw swipe logs).",
      },
      {
        generation: 2,
        team: "ZeroWaste Lab",
        period: "Aug – Nov 2026",
        outcome: "Adopted Gen-1 dataset, rebuilt feature pipeline, and deployed live.",
      },
    ],
  },
];