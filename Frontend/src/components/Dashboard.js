import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ user }) => {
  const [musics, setMusics] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [musicRes, albumRes] = await Promise.all([
        axios.get('/api/music/'),
        axios.get('/api/music/album/all')
      ]);
      setMusics(musicRes.data.musics);
      setAlbums(albumRes.data.albums);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <h2>Music</h2>
      <div className="music-list">
        {musics.map((music) => (
          <div key={music._id} className="music-card">
            <h3>{music.title}</h3>
            <p>By: {music.artist?.username || 'Unknown Artist'}</p>
            <audio controls className="audio-player">
              <source src={music.uri} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        ))}
      </div>

      <h2>Albums</h2>
      <div className="music-list">
        {albums.map((album) => (
          <div key={album._id} className="music-card">
            <h3>{album.title}</h3>
            <p>By: {album.artist?.username || 'Unknown Artist'}</p>
            <p>{album.musics?.length || 0} songs</p>
            <details>
              <summary>Songs</summary>
              <ul>
                {album.musics?.map((music) => (
                  <li key={music._id}>{music.title}</li>
                ))}
              </ul>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;