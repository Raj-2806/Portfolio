
/* ===== Rajganesh B - Portfolio Content ===== */
const DATA = {
  name: "Rajganesh B",
  titleWord: "PORTFOLIO",
  roleBold: "Full Stack & AI",
  roleItalic: "Developer",
  handle: "@rajganesh28",
  photo: 'assets/profile.jpeg',
  email: "rajganesh280602@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajganesh28",
  github: "https://github.com/Raj-2806",
  phone: "+91 9655996900",
  formEndpoint: "",

  nav: [
    "Home", "About", "Skills", "Experience", "Projects",
    "Achievements", "Certifications", "Education", "Contact"
  ],

  about: {
    text: "B.Tech graduate in <b>Artificial Intelligence & Data Science</b> with internship experience at Zoho and TCS iON. Interested in building full-stack applications, AI-driven solutions, and intelligent IoT systems. Passionate about learning new technologies and turning ideas into practical software solutions.",
    goal: "Seeking opportunities in Full Stack Development, AI/ML Engineering, and Software Development where I can contribute my technical skills and grow professionally.",
    stats: [
  ["8.23", "CGPA"],
  ["5", "Internships"],
  ["7", "Projects"],
  ["2", "Research Publication"]
]
  },

  skills: [
    ["Programming", ["Java", "Python", "SQL"], 90],
    ["Web Development", ["HTML", "CSS", "JavaScript", "React.js", "Node.js"], 85],
    ["Backend & APIs", ["Flask", "Django", "REST API"], 85],
    ["Databases", ["MySQL", "SQLite"], 80],
    ["Cloud", ["IBM Cloud", "AWS", "Azure"], 70],
    ["AI / ML", ["Machine Learning", "Deep Learning", "TensorFlow", "Keras", "EfficientNet", "GNNs", "Grad-CAM", "SHAP"], 85]
  ],

  
experience: [
  {
    role: "Full Stack Developer Intern",
    org: "Zoho",
    when: "Jun – Jul 2025 · Onsite",
    responsibilities: [
      "Developed and enhanced web-based applications for IoT device management.",
      "Built user-friendly frontend interfaces and integrated backend services and REST APIs.",
      "Connected IoT devices with cloud platforms for real-time data monitoring.",
      "Worked with Arduino, sensors and microcontrollers for device integration, communication and troubleshooting."
    ],
    technologies: [
      "HTML", "CSS", "JavaScript", "React.js", "Python",
      "Flask", "REST APIs", "MySQL", "Arduino", "IoT"
    ],
    achievements: [
      "Contributed to the development of web-based IoT application features.",
      "Improved real-time data communication between IoT devices and cloud services.",
      "Gained practical experience in full-stack development, API integration and IoT technologies."
    ]
  },
  {
    role: "Machine Learning Intern",
    org: "TCS iON",
    when: "Jul – Oct 2024 · Remote",
    responsibilities: [
      "Developed a machine learning-based drug side-effect classification solution using Python.",
      "Performed data cleaning, preprocessing, feature extraction and exploratory data analysis.",
      "Implemented classification algorithms and evaluated model performance.",
      "Worked with Ratchet PHP WebSocket for real-time data communication."
    ],
    technologies: [
      "Python", "Pandas", "NumPy", "Scikit-learn",
      "Machine Learning", "Ratchet PHP WebSocket"
    ],
    achievements: [
      "Developed a machine learning solution for drug side-effect classification.",
      "Applied data preprocessing and feature engineering techniques to improve model performance.",
      "Gained practical experience in end-to-end machine learning development."
    ]
  },
  {
    role: "Front-End Developer Intern",
    org: "Edunet Foundation · IBM SkillsBuild",
    when: "Jun – Jul 2024 · Remote",
    responsibilities: [
      "Designed and developed responsive web interfaces using HTML, CSS, JavaScript and React.js.",
      "Implemented reusable UI components and integrated REST APIs.",
      "Worked on website layouts, cross-browser compatibility and debugging.",
      "Focused on frontend performance and improving user experience."
    ],
    technologies: [
      "HTML", "CSS", "JavaScript", "React.js", "REST APIs"
    ],
    achievements: [
      "Developed responsive and interactive web interfaces.",
      "Improved user experience through structured layouts and reusable components.",
      "Strengthened frontend development and debugging skills."
    ]
  },
  {
    role: "Cloud Computing & Big Data Intern",
    org: "YBI Foundation",
    when: "Jun 2024 · Remote",
    responsibilities: [
      "Explored cloud computing infrastructure, data storage and data management.",
      "Studied distributed computing concepts and big data processing techniques.",
      "Gained exposure to cloud service models, data integration and scalability.",
      "Explored approaches for managing and processing large datasets."
    ],
    technologies: [
      "Cloud Computing", "Big Data", "Cloud Infrastructure",
      "Data Processing", "Distributed Computing"
    ],
    achievements: [
      "Developed practical knowledge of cloud computing and big data concepts.",
      "Understood cloud infrastructure, storage and distributed processing.",
      "Strengthened understanding of scalable cloud-based solutions."
    ]
  },
  {
    role: "Machine Learning Intern",
    org: "Slash Mark",
    when: "May – Jun 2024 · Remote",
    responsibilities: [
      "Performed machine learning development activities using Python.",
      "Conducted data analysis, preprocessing and feature selection.",
      "Implemented model training using relevant machine learning algorithms.",
      "Evaluated model performance using validation techniques and performance metrics."
    ],
    technologies: [
      "Python", "Pandas", "NumPy",
      "Scikit-learn", "Jupyter Notebook", "Machine Learning"
    ],
    achievements: [
      "Implemented machine learning models for data-driven problems.",
      "Applied analytical techniques to identify patterns and extract insights.",
      "Strengthened skills in predictive modelling and statistical analysis."
    ]
  }
],


  
projects: [
  {
    name: "Intelligent Audio-Guided Navigation System for Visually Impaired Individuals",
    desc: "Engineered an intelligent assistive navigation solution combining machine learning and computer vision to identify environmental objects and potential obstacles. Implemented image-processing workflows and integrated object detection with audio-based feedback to deliver voice-guided instructions. Focused on improving environmental awareness and reducing delays between object detection and audio feedback.",
    tech: [
      "Python", "Machine Learning", "OpenCV",
      "Computer Vision", "Audio Processing", "Sensor Integration"
    ],
    repo: ""
  },
  {
    name: "Deep Learning-Based Skin Cancer Detection Using EfficientNet",
    desc: "Developed a skin lesion classification application using the EfficientNetB0 architecture and transfer learning to identify benign and malignant cases. Integrated Grad-CAM heatmaps and SHAP-based explainability to interpret model predictions, supported by image preprocessing and augmentation. Built a Flask web application for image uploads, classification results and prediction reports; research published in a Scopus-indexed publication.",
    tech: [
      "Python", "TensorFlow", "Keras", "EfficientNetB0",
      "CNN", "Grad-CAM", "SHAP", "Flask", "OpenCV"
    ],
    repo: ""
  },
  {
    name: "IoTFlow – AI-Powered Smart Device Management Platform",
    desc: "Designed and developed a full-stack IoT management platform using React.js and Flask REST APIs for centralized device onboarding, identification and monitoring. Implemented dynamic hardware recognition for Raspberry Pi, ESP32 and connected sensor modules, with Axios-based frontend and backend communication. Developed prompt-driven onboarding workflows and a unified API architecture to simplify communication across different hardware configurations.",
    tech: [
      "Python", "Flask", "React.js", "JavaScript",
      "REST APIs", "Axios", "Raspberry Pi", "ESP32", "IoT"
    ],
    repo: ""
  },
  {
    name: "AI-Driven Cooktop Performance Monitoring and Predictive Maintenance",
    desc: "Developed an IoT-based monitoring solution to collect and analyze cooktop operational data using ESP32 and MQ4/MQ6 sensors. Implemented sensor data processing and analytical workflows to identify abnormal operating patterns and support predictive maintenance. Integrated sensor telemetry with cloud-based monitoring dashboards to improve equipment visibility and support data-driven performance optimization.",
    tech: [
      "Python", "ESP32", "MQ4", "MQ6",
      "IoT", "Machine Learning", "Sensor Data Processing",
      "Cloud Computing", "Data Analytics"
    ],
    repo: ""
  },
  {
    name: "Real-Time Multi-Face Detection and Automated Attendance System",
    desc: "Developed a Python-based computer vision application to detect multiple faces from live camera input using OpenCV and Dlib. Integrated face detection and image-processing workflows with a Tkinter-based desktop interface and database logging. Connected camera input, face recognition functionality and attendance recording into a unified application to streamline attendance management.",
    tech: [
      "Python", "OpenCV", "Dlib", "Tkinter",
      "Computer Vision", "Image Processing", "Database Management"
    ],
    repo: ""
  },
  {
    name: "Graph Neural Network-Based Financial Transaction Fraud Detection",
    desc: "Developed a graph-based fraud detection approach by modeling relationships between financial transaction entities using nodes and edges. Explored graph representation learning and graph embeddings to capture connected transaction patterns, applying anomaly scoring to identify potentially suspicious activities. Investigated unsupervised and semi-supervised learning approaches to detect relationship-based fraud patterns.",
    tech: [
      "Python", "Graph Neural Networks", "Graph Embeddings",
      "Graph Representation Learning", "Machine Learning",
      "Anomaly Detection", "Unsupervised Learning",
      "Semi-Supervised Learning"
    ],
    repo: ""
  },
  {
    name: "Customer Purchase Pattern Analysis and Market Basket Optimization",
    desc: "Developed a Python-based data analytics solution to identify customer purchasing patterns and product associations from transactional datasets. Performed data cleaning, preprocessing and association rule analysis using support, confidence and lift metrics to discover frequently purchased product combinations. Analyzed the resulting patterns to generate business insights supporting cross-selling strategies and product recommendations.",
    tech: [
      "Python", "Pandas", "NumPy", "Matplotlib",
      "Data Analytics", "Data Visualization",
      "Association Rule Mining", "Apriori Algorithm"
    ],
    repo: ""
  }
],


  achievements: [
    {
      t: "Top 10 - Wonders of AI 2.O Hackathon",
      d: "Recognised among the Top 10 Best Projects in a 24-hour hackathon at Kalasalingam University."
    },
    {
      t: "5th Place - Project Expo",
      d: "Secured 5th place at Panimalar Engineering College for the EfficientNet-based skin cancer detection project."
    },
    {
      t: "Apollo Coding Contest - A Grade",
      d: "Achieved an A grade in the Apollo coding contest."
    }
  ],

  certifications: [
    {
      t: "OCI 2024 Generative AI Certified Professional",
      d: "Oracle · 2024"
    },
    {
      t: "OCI 2023 AI Foundations Associate",
      d: "Oracle · 2023"
    },
    {
      t: "Databases and SQL for Data Science with Python",
      d: "IBM"
    },
    {
      t: "AI For Everyone",
      d: "DeepLearning.AI"
    },
    {
      t: "Machine Learning: Regression and Classification",
      d: "Stanford University"
    },
    {
      t: "Digital Marketing",
      d: "HubSpot Academy"
    },
    {
      t: "Front-End Development",
      d: "IBM SkillsBuild"
    },
    {
      t: "TCS iON Young Professional",
      d: "TCS iON"
    },
    {
      t: "Python Course",
      d: "IITM Pravartak"
    },
    {
      t: "Cyber Hygiene Practices",
      d: "MeitY"
    }
  ],

  education: [
    {
      t: "B.Tech - Artificial Intelligence & Data Science",
      d: "Panimalar Engineering College, Chennai",
      w: "Oct 2022 – Apr 2026 · CGPA 8.23"
    }
  ]
};
