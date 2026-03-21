import React, { useState } from 'react';
import axios from 'axios';

const UploadMusic = () => {
  const [formData, setFormData] = useState({
    title: '',
    music: null
  });
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === 'music') {
      setFormData({
        ...formData,
        music: e.target.files[0]
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.music) {
      setMessage('Please select a music file');
      return;
    }

    setUploading(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('music', formData.music);

    try {
      await axios.post('/api/music/upload', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('Music uploaded successfully!');
      setFormData({ title: '', music: null });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container">
      <form className="upload-form" onSubmit={handleSubmit}>
        <h2>Upload Music</h2>
        {message && <p style={{ color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}
        <input
          type="text"
          name="title"
          placeholder="Music Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="file"
          name="music"
          accept="audio/*"
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={uploading}>
          {uploading ? 'Uploading...' : 'Upload Music'}
        </button>
      </form>
    </div>
  );
};

export default UploadMusic;