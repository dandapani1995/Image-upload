const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 8000;

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.\-\_]/g, '_')}`;
    cb(null, safeName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase()) && allowedTypes.test(file.mimetype);
    cb(isValid ? null : new Error('Only image files are allowed'), isValid);
  }
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file uploaded.' });
  }

  const imageUrl = `http://localhost:${port}/uploads/${req.file.filename}`;
  res.json({ message: 'Upload successful', fileName: req.file.filename, url: imageUrl });
});

app.get('/', (req, res) => {
  res.json({ message: 'Image upload backend is running.' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
  
  
  
  
  
  