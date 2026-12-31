// All personal content lives here.
window.PORTFOLIO = {
  name: 'G M Mota-Tahrin Tayef', short: 'Tayef',
  roles: ['Backend Developer.', 'Vision Engineer.', 'ML Builder.'],
  value: 'I build backends and computer vision pipelines that help teams and researchers turn models into measurable, usable systems.',
  status: 'Based in Dhaka, Bangladesh · Open to opportunities',
  email: 'gmtahrin.tayef@gmail.com', github: 'https://github.com/gmtayef',
  cv: 'assets/G_M_Mota-Tahrin_Tayef_CV.pdf', photo: 'assets/tayef.webp',
  linkedin: '', // add your profile URL to show the link
  socials: { Facebook: 'https://www.facebook.com/gmtayef206', Instagram: 'https://www.instagram.com/iamtayef20/', WhatsApp: 'https://wa.me/8801714757309' },
  stats: [['5', 'model families in one evaluation notebook'], ['4', 'road surface classes'], ['95%', 'bootstrap confidence intervals reported'], ['2022', 'started BSc in CSE']],
  flagship: [
    { title: 'Road Hazard Detection & Segmentation', tag: 'Capstone · active research', role: 'Backend developer',
      problem: 'Comparing many vision models on manhole, pothole, crack and safe road surfaces is unreliable without one shared evaluation path.',
      approach: 'A unified notebook runs multi-model inference and evaluation, supported by auth APIs, database schemas, duplicate checks and CSV export.',
      outcomes: [['5', 'model families'], ['4', 'surface classes'], ['95%', 'bootstrap CI']],
      stack: ['U-Net', 'DINOv2', 'DINOv3', 'YOLO26', 'RT-DETR'],
      flow: ['Image', 'Models', 'Metrics', 'CSV'], links: { 'GitHub profile': 'https://github.com/gmtayef' } },
    { title: 'UCI EMG Physical Action Classification', tag: 'CSE 475 · group project', role: 'Group 07',
      problem: 'Recognising physical actions from muscle (EMG) signals needs results that can be explained, not just scored.',
      approach: 'Exploratory analysis, baseline models, a proposed model, explainability and ablation studies on the UCI dataset.',
      outcomes: [], stack: ['Python', 'scikit-learn', 'PyTorch', 'Jupyter'],
      flow: ['EMG', 'EDA', 'Models', 'Explain'], links: { GitHub: 'https://github.com/gmtayef/Group-07-UCI_EMG-Physical-Action_CSE-475' } }
  ],
  other: [
    ['Competitive Programming', 'Array, matrix and time-conversion solutions under strict GCC C11 flags.', ['C', 'C++', 'GCC'], 'https://github.com/gmtayef'],
    ['This Portfolio', 'A dependency-free static site driven by a single content file.', ['HTML', 'CSS', 'JavaScript'], 'https://github.com/gmtayef/portfolio']
  ],
  capabilities: [
    ['Computer vision', ['YOLO', 'RT-DETR', 'U-Net', 'DINOv2/v3'], 'Road Hazard Detection'],
    ['Machine learning', ['Python', 'PyTorch', 'scikit-learn', 'Kaggle', 'Colab'], 'EMG Classification'],
    ['Backend', ['Node.js', 'Express.js', 'MongoDB', 'Firebase Auth', 'PHP'], 'Road Hazard Detection'],
    ['Frontend', ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3'], 'This Portfolio'],
    ['Systems & tools', ['C', 'C++', 'Git', 'Linux', 'LaTeX'], 'Competitive Programming']
  ],
  pipeline: [
    ['Client', 'Sends images or video to the system.'],
    ['Auth API', 'Verifies who is making the request.'],
    ['Validation', 'Checks input and rejects duplicates.'],
    ['Inference', 'Runs detection and segmentation models.'],
    ['Evaluation', 'mAP, F1, confusion matrices and bootstrap intervals.'],
    ['Export', 'Stores results and produces CSV files.']
  ],
  about: [
    'I am a Computer Science and Engineering student at East West University who likes the part where a model has to work inside a real system.',
    'On my capstone that means the unglamorous work: Git workflows, server setup, schemas, auth and checks that keep results trustworthy.'
  ],
  timeline: [['2022 – now', 'BSc in CSE, East West University'], ['2020', 'Tester, Govt. ARRP Project'], ['2019', 'Higher Secondary Certificate, GPA 4.91'], ['2017', 'Secondary School Certificate, GPA 3.25']],
  contact: [['Full-time roles', 'Backend, ML or computer vision positions.', 'Full-time role for Tayef'], ['Freelance builds', 'APIs, web backends and vision prototypes.', 'Project enquiry'], ['Research & collaboration', 'Benchmarks, evaluation and applied vision.', 'Research collaboration']]
};
