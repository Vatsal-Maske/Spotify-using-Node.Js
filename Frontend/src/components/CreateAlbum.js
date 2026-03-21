import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CreateAlbum = () => {
  const [formData, setFormData] = useState({
    title: '',
    musics: []
  });
  const [availableMusics, setAvailableMusics] = useState([]);
  const [message, setMessage] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchMusics();
  }, []);

  const fetchMusics = async () => {
    try {
      const response = await axios.get('/api/music/');
      setAvailableMusics(response.data.musics);
    } catch (err) {
      console.error('Error fetching musics:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMusicSelect = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({
      ...formData,
      musics: selectedOptions
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.musics.length === 0) {
      setMessage('Please select at least one music');
      return;
    }

    setCreating(true);
    try {
      await axios.post('/api/music/album', formData);
      setMessage('Album created successfully!');
      setFormData({ title: '', musics: [] });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Album creation failed');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="container">
      <form className="upload-form" onSubmit={handleSubmit}>
        <h2>Create Album</h2>
        {message && <p style={{ color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}
        <input
          type="text"
          name="title"
          placeholder="Album Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <select
          name="musics"
          multiple
          value={formData.musics}
          onChange={handleMusicSelect}
          style={{ height: '150px' }}
        >
          {availableMusics.map((music) => (
            <option key={music._id} value={music._id}>
              {music.title} - {music.artist?.username || 'Unknown'}
            </option>
          ))}
        </select>
        <p style={{ fontSize: '12px', color: '#b3b3b3' }}>Hold Ctrl/Cmd to select multiple songs</p>
        <button type="submit" disabled={creating}>
          {creating ? 'Creating...' : 'Create Album'}
        </button>
      </form>
    </div>
  );
};

export default CreateAlbum;