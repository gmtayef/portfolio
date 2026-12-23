<?php
const GITHUB = 'https://github.com/gmtayef';
const EMAIL  = 'gmtahrin.tayef@gmail.com'; // add your address to show the email buttons

$skills = [
  'ML & Computer Vision' => ['Python','PyTorch','Ultralytics (YOLO)','scikit-learn','DINOv2/DINOv3','U-Net','RT-DETR','Kaggle','Google Colab'],
  'Backend & Web' => ['Node.js','Express.js','MongoDB','Firebase Auth','React.js','Tailwind CSS','PHP','HTML5','CSS3'],
  'Systems & Competitive Programming' => ['C (C11)','C++','GCC','Git','Git Bash','Ubuntu Linux','Kali Linux','LaTeX'],
];

$projects = [
  ['title'=>'Multi-Model Road Hazard Detection & Segmentation System', 'badge'=>'Capstone, active research', 'wide'=>true,
   'problem'=>'End-to-end vision pipeline that classifies and segments manhole, pothole, crack and safe road surfaces, with one notebook for multi-model inference and evaluation.',
   'details'=>['Backend developer: Git workflows, server provisioning, database schemas, auth APIs, pipeline wiring, duplicate checks and CSV exports.','Evaluation: mAP, accuracy, precision, recall, F1, confusion matrices and 95% bootstrap confidence intervals.'],
   'pills'=>['U-Net','DINOv2','DINOv3 vitb16','yolo26n','yolo26n-seg','yolo26n-sem','rtdetr-l','rtdetr-x'], 'link'=>GITHUB],
  ['title'=>'UCI EMG Physical Action Classification',
   'problem'=>'Classifying physical actions from EMG signals: EDA, baselines, proposed model training, explainability and ablation studies.',
   'pills'=>['Python','scikit-learn','PyTorch','Jupyter'], 'link'=>GITHUB.'/Group-07-UCI_EMG-Physical-Action_CSE-475'],
  ['title'=>'Competitive Programming & Algorithmic Solutions',
   'problem'=>'Efficient solutions for array manipulation, matrix operations and time conversion, compiled under strict GCC C11 flags.',
   'pills'=>['C (C11)','C++','GCC'], 'link'=>GITHUB],
];

$flows = [
  'Backend architecture' => ['Client','Auth API','Validation & duplicate check','MongoDB / storage','CSV export'],
  'CV evaluation pipeline' => ['Image / video input','Multi-model inference','Metric aggregation','95% bootstrap CI','Confusion matrix'],
];

const SOCIALS = [
  'Facebook'  => 'https://www.facebook.com/gmtayef206',
  'Instagram' => 'https://www.instagram.com/iamtayef20/',
  'WhatsApp'  => 'https://wa.me/8801714757309',
];

const CV = 'assets/G_M_Mota-Tahrin_Tayef_CV.pdf';
