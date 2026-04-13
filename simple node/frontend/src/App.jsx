import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000/upload';

function App() {
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploadResult, setUploadResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setError('');
    setUploadResult(null);

    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file.');
        return;
      }
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!imageFile) {
      setError('Choose an image before uploading.');
      return;
    }

    const formData = new FormData();
    formData.append('image', imageFile);

    try {
      setLoading(true);
      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUploadResult(response.data);
      setError('');
    } catch (uploadError) {
      setError(uploadError.response?.data?.message || uploadError.message || 'Upload failed.');
      setUploadResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>React Image Upload</h1>

      <div className="upload-card">
        <label className="file-label">
          Select image
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </label>

        {previewUrl && (
          <div className="preview-section">
            <img src={previewUrl} alt="preview" className="preview-image" />
          </div>
        )}

        <button onClick={handleUpload} disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Image'}
        </button>

        {uploadResult && (
          <div className="result-box">
            <p>Upload successful!</p>
            <a href={uploadResult.url} target="_blank" rel="noreferrer">
              View uploaded image
            </a>
          </div>
        )}

        {error && <div className="error-box">{error}</div>}
      </div>
    </div>
  );
}

export default App;
