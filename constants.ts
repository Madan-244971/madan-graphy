
import { Project, Skill } from './types';

export const CAREER_OBJECTIVE = "Highly motivated Bachelor of Computer Applications (BCA) professional specializing in Data Analytics and Predictive Intelligence. My objective is to synthesize high-volume, complex datasets into actionable narratives, leveraging statistical modeling and machine learning to bridge the gap between raw data and strategic business decisions.";

export const PROJECTS: Project[] = [
  {
    id: 'ats-checker',
    title: 'HR Data Optimization Engine',
    description: 'An analytical tool that parses candidate data using LLMs to quantify resume-job alignment and identify systemic talent gaps.',
    problem: 'Recruitment pipelines suffer from high noise-to-signal ratios in candidate documentation.',
    solution: 'Engineered a semantic analysis model to extract and weigh professional variables against industry benchmarks.',
    tech: ['Python', 'Gemini AI', 'Pandas', 'NLP'],
    result: 'Automated the filtering of 95% of non-relevant data points in high-volume hiring cycles.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800',
    category: 'AI',
    codeLink: 'https://github.com/nexus-architect/ats-checker',
    demoLink: 'https://ats-checker.nexus.ai',
    architecture: {
      flow: 'Data Extraction -> Semantic Tokenization -> Weighting Algorithm -> Visualization of Talent Fit',
      logic: [
        'Multimodal parsing of raw document data',
        'Statistical matching of skill frequencies',
        'Automated scoring based on historic HR success metrics'
      ]
    },
    files: [
      {
        name: 'analysis_logic.py',
        language: 'python',
        content: `def calculate_fit_score(resume_data, job_requirements):\n    # Extract key features using TF-IDF\n    score = semantic_similarity(resume_data, job_requirements)\n    return {"score": round(score * 100, 2), "confidence": 0.94}`
      }
    ]
  },
  {
    id: 'ai-pokedex',
    title: 'Visual Entity Classifier',
    description: 'A computer vision project focused on real-time entity classification and automated data entry from visual streams.',
    problem: 'Manual classification of visual assets is slow and prone to human error.',
    solution: 'Implemented a convolutional neural network (CNN) for high-accuracy object detection and statistical stat generation.',
    tech: ['TensorFlow.js', 'OpenCV', 'React', 'D3.js'],
    result: 'Achieved 98% classification accuracy on test sets with sub-200ms latency.',
    image: 'https://images.unsplash.com/photo-1613771404721-1f92d799e49f?auto=format&fit=crop&q=80&w=800',
    category: 'AI',
    codeLink: 'https://github.com/nexus-architect/ai-pokedex',
    demoLink: 'https://pokedex-ai.nexus.ai',
    architecture: {
      flow: 'Video Stream -> Frame Sampling -> Feature Extraction -> Probability Matrix -> Output Visualization',
      logic: [
        'Real-time object detection via MobileNet backbone',
        'Bayesian probability application for species verification',
        'D3.js integration for dynamic stat-radar charts'
      ]
    },
    files: [
      {
        name: 'model_inference.js',
        language: 'javascript',
        content: `const predict = async (tensor) => {\n  const probabilities = await model.predict(tensor).data();\n  const topClass = probabilities.indexOf(Math.max(...probabilities));\n  return { class: topClass, probability: probabilities[topClass] };\n};`
      }
    ]
  },
  {
    id: 'weather-predictor',
    title: 'Predictive Climate Modeler',
    description: 'A forecasting engine that leverages historical meteorological data to detect micro-climate patterns.',
    problem: 'Macro-scale weather models often fail to account for local environmental variables.',
    solution: 'Developed an LSTM neural network optimized for time-series forecasting of local sensor data.',
    tech: ['Python', 'FastAPI', 'SciKit-Learn', 'Matplotlib'],
    result: 'Improved local temperature prediction accuracy by 15.4% over standard API forecasts.',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=800',
    category: 'AI',
    codeLink: 'https://github.com/nexus-architect/weather-ai',
    demoLink: 'https://forecast-engine.nexus.ai',
    architecture: {
      flow: 'Historical Data Ingestion -> Feature Engineering -> LSTM Training -> Prediction Output',
      logic: [
        'Time-series forecasting using LSTM units',
        'Standardization of heterogeneous sensor inputs',
        'Correlation analysis between humidity and pressure shifts'
      ]
    },
    files: [
      {
        name: 'lstm_model.py',
        language: 'python',
        content: `model = Sequential([\n    LSTM(50, activation='relu', input_shape=(n_steps, n_features)),\n    Dense(1)\n])\nmodel.compile(optimizer='adam', loss='mse')`
      }
    ]
  },
  {
    id: 'cinematic-sentiment',
    title: 'Cinematic Sentiment Analytics',
    description: 'A behavioral analytics platform that maps human emotional descriptors to cinematic metadata for precision recommendation.',
    problem: 'Traditional genre-based categorization ignores the complex psychological drivers of content consumption.',
    solution: 'Built a multi-modal recommendation engine that processes sentiment vectors to predict viewer engagement levels.',
    tech: ['NLP', 'Gemini AI', 'Node.js', 'YouTube API'],
    result: 'Reduced recommendation variance by 40% compared to standard metadata searches.',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800',
    category: 'AI',
    codeLink: 'https://github.com/nexus-architect/movie-scout',
    demoLink: 'https://trailer-scout.nexus.ai',
    architecture: {
      flow: 'Sentiment Input -> Vector Embedding -> Metadata Correlation -> Ranked Retrieval',
      logic: [
        'Sentiment extraction using LLM latent space',
        'Vector-based similarity search against film metadata',
        'Weighted ranking algorithm for engagement prediction'
      ]
    },
    files: [
      {
        name: 'SentimentEngine.ts',
        language: 'typescript',
        content: `const correlateMood = async (moodQuery) => {\n  const vector = await gemini.embed(moodQuery);\n  const candidates = await db.queryVector(vector);\n  return rankByRelevance(candidates);\n};`
      }
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python (Pandas/NumPy)', proficiency: 96, category: 'Backend' },
  { name: 'SQL / NoSQL', proficiency: 94, category: 'Backend' },
  { name: 'Tableau / PowerBI', proficiency: 90, category: 'Frontend' },
  { name: 'Predictive Modeling', proficiency: 92, category: 'AI/ML' },
  { name: 'Statistical Analysis', proficiency: 88, category: 'AI/ML' },
  { name: 'D3.js / Chart.js', proficiency: 85, category: 'Frontend' },
  { name: 'R Programming', proficiency: 80, category: 'Backend' },
  { name: 'A/B Testing Logic', proficiency: 85, category: 'AI/ML' }
];

export const TIMELINE = [
  { year: '2023', event: 'Initiated BCA Degree with focus on Mathematical Foundations and Logic' },
  { year: '2024', event: 'Mastered Statistical Computing and Big Data Visualization' },
  { year: '2025', event: 'Specialized in Predictive Analytics and AI-Driven Data Narrative' }
];
