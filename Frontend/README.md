# Spotify Clone Frontend

A modern, responsive music streaming interface built with vanilla HTML, CSS, and JavaScript.

## Features

🎵 **Complete Music Player**
- Play/pause controls with visual feedback
- Previous/next track navigation
- Progress bar with click-to-seek functionality
- Real-time time display and updates

🎨 **Modern UI Design**
- Spotify-inspired dark theme
- Responsive design for desktop and mobile
- Smooth animations and hover effects
- Clean, intuitive interface

🔍 **Search Functionality**
- Real-time search as you type
- Filter by song title or artist name
- Instant results with no page refresh

📱 **Navigation**
- Home: Recently played songs
- Search: Find songs instantly
- Your Library: All available music

## Tech Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with Grid and Flexbox
- **Vanilla JavaScript**: No frameworks, pure JS
- **Fetch API**: Backend communication

## Setup Instructions

### Prerequisites
- Backend server running on `http://localhost:3000`
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Running the Frontend

1. **Open the HTML file directly:**
   ```bash
   # Navigate to frontend directory
   cd Frontend

   # Open index.html in your browser
   # Or use a local server:
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

2. **Or serve via any static server:**
   - Use VS Code Live Server extension
   - Use `npx serve .` in the Frontend directory
   - Use any web server (Apache, Nginx, etc.)

## API Integration

The frontend connects to these backend endpoints:

- `GET /api/music` - Fetch all songs
- Songs are displayed with title, artist, and playable audio

## Usage Guide

### Navigation
- Click **Home** to see recently played songs
- Click **Search** to find specific songs
- Click **Your Library** to browse all music

### Music Playback
- Click any song card to start playing
- Use the bottom player controls:
  - ▶/⏸ : Play/pause
  - ⏮ : Previous track
  - ⏭ : Next track
- Click the progress bar to jump to any position
- Currently playing song is highlighted

### Search
- Type in the search bar to filter songs instantly
- Search works on both song titles and artist names
- Results update in real-time as you type

## Browser Support

- ✅ Chrome 70+
- ✅ Firefox 65+
- ✅ Safari 12+
- ✅ Edge 79+

## File Structure

```
Frontend/
├── index.html      # Main application structure
├── style.css       # Complete styling and responsive design
└── script.js       # Application logic and API integration
```

## Features Overview

### Responsive Design
- **Desktop**: Full sidebar and grid layout
- **Mobile**: Collapsible navigation and single-column layout
- **Tablet**: Optimized grid layouts

### Error Handling
- Network error handling for API calls
- Graceful fallbacks for missing data
- User-friendly error messages

### Performance
- Efficient DOM manipulation
- Minimal re-renders
- Optimized event listeners

## Development

To modify the frontend:

1. **HTML** (`index.html`): Update structure and layout
2. **CSS** (`style.css`): Modify styling and responsive design
3. **JavaScript** (`script.js`): Add features and modify functionality

The code is written with modern JavaScript features and follows clean coding practices.

## Contributing

1. Make changes to the respective files
2. Test in multiple browsers
3. Ensure responsive design works
4. Commit with descriptive messages

## License

This project is part of a Spotify clone implementation for educational purposes.