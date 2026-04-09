const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  }
});

router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const diseases = [
      {
        disease: 'Leaf Blight',
        confidence: '87',
        severity: 'Moderate',
        treatment: 'Apply copper-based fungicide spray. Remove infected leaves. Ensure proper drainage and avoid overhead watering.'
      },
      {
        disease: 'Powdery Mildew',
        confidence: '92',
        severity: 'Mild',
        treatment: 'Apply sulfur-based fungicide. Improve air circulation. Remove affected plant parts.'
      },
      {
        disease: 'Bacterial Wilt',
        confidence: '78',
        severity: 'Severe',
        treatment: 'Remove and destroy infected plants. Practice crop rotation. Use resistant varieties.'
      },
      {
        disease: 'Healthy',
        confidence: '95',
        severity: 'None',
        treatment: 'No treatment needed. Continue regular care and monitoring.'
      }
    ];

    const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];

    res.json(randomDisease);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error analyzing crop image' });
  }
});

router.get('/diseases', async (req, res) => {
  try {
    const diseases = [
      {
        id: '1',
        name: 'Leaf Blight',
        description: 'Fungal disease affecting leaves',
        symptoms: ['Brown spots on leaves', 'Yellowing', 'Wilting'],
        prevention: ['Proper spacing', 'Good air circulation', 'Avoid overhead watering']
      },
      {
        id: '2',
        name: 'Powdery Mildew',
        description: 'White powdery coating on leaves',
        symptoms: ['White powder on leaves', 'Leaf distortion', 'Stunted growth'],
        prevention: ['Adequate sunlight', 'Good air flow', 'Resistant varieties']
      }
    ];

    res.json(diseases);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching disease information' });
  }
});

module.exports = router;
