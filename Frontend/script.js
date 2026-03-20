// Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const searchInput = document.getElementById('searchInput');

// Music Player Elements
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const progressBar = document.querySelector('.progress-bar');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const currentSongTitle = document.getElementById('currentSongTitle');
const currentSongArtist = document.getElementById('currentSongArtist');
const currentSongImage = document.getElementById('currentSongImage');

// Content Grids
const recentlyPlayedGrid = document.getElementById('recentlyPlayed');
const searchResultsGrid = document.getElementById('searchResults');
const librarySongsGrid = document.getElementById('librarySongs');

// Global State
let currentSongIndex = 0;
let songsList = [];
let isPlaying = false;
let currentSection = 'home';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    showSection('home');
    loadHomeContent();
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.textContent.toLowerCase().replace(' ', '');
            showSection(section);
        });
    });

    // Search
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Music Player Controls
    playPauseBtn.addEventListener('click', togglePlayPause);
    prevBtn.addEventListener('click', playPrevious);
    nextBtn.addEventListener('click', playNext);
    progressBar.addEventListener('click', seekToPosition);

    // Audio Events
    audioPlayer.addEventListener('loadedmetadata', updateTotalTime);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', playNext);
}

// Navigation
function showSection(sectionName) {
    // Update active nav item
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.textContent.toLowerCase().replace(' ', '') === sectionName) {
            item.classList.add('active');
        }
    });

    // Show selected section
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.id === `${sectionName}-section`) {
            section.classList.add('active');
        }
    });

    currentSection = sectionName;
}

// Content Loading
async function loadHomeContent() {
    showLoading(recentlyPlayedGrid);

    try {
        const songs = await fetchSongs();
        songsList = songs;
        displaySongs(recentlyPlayedGrid, songs.slice(0, 6), 'recent');
    } catch (error) {
        console.error('Error loading home content:', error);
        showError(recentlyPlayedGrid, 'Failed to load music');
    }
}

function loadSearchContent() {
    // Search content is handled by the search input event listener
}

async function loadLibraryContent() {
    showLoading(librarySongsGrid);

    try {
        const songs = await fetchSongs();
        songsList = songs;
        displaySongs(librarySongsGrid, songs, 'library');
    } catch (error) {
        console.error('Error loading library content:', error);
        showError(librarySongsGrid, 'Failed to load your library');
    }
}

// API Functions
async function fetchSongs() {
    const response = await fetch(`${API_BASE_URL}/music`);
    if (!response.ok) throw new Error('Failed to fetch songs');
    const data = await response.json();
    return data.musics || [];
}

// Search Functionality
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();

    if (currentSection !== 'search') {
        showSection('search');
    }

    if (!query) {
        searchResultsGrid.innerHTML = '<p>Start typing to search for songs...</p>';
        return;
    }

    showLoading(searchResultsGrid);

    // Filter songs based on search query
    const filteredSongs = songsList.filter(song =>
        song.title.toLowerCase().includes(query) ||
        (song.artist && song.artist.name && song.artist.name.toLowerCase().includes(query))
    );

    displaySongs(searchResultsGrid, filteredSongs, 'search');
}

// Display Functions
function displaySongs(container, songs, context) {
    container.innerHTML = '';

    if (songs.length === 0) {
        showEmptyState(container, 'No songs found');
        return;
    }

    songs.forEach((song, index) => {
        const songCard = createSongCard(song, index, context);
        container.appendChild(songCard);
    });
}

function createSongCard(song, index, context) {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.dataset.songIndex = index;
    card.dataset.context = context;

    card.innerHTML = `
        <div class="play-overlay">▶</div>
        <h3>${song.title}</h3>
        <p>${song.artist ? song.artist.name : 'Unknown Artist'}</p>
    `;

    card.addEventListener('click', () => playSong(index));
    return card;
}

// Music Player Functions
async function playSong(index) {
    if (index < 0 || index >= songsList.length) return;

    currentSongIndex = index;
    const song = songsList[index];

    try {
        // Update UI
        updatePlayerUI(song);
        updateNowPlayingHighlight(index);

        // Load and play audio
        audioPlayer.src = song.uri;
        await audioPlayer.play();
        isPlaying = true;
        playPauseBtn.textContent = '⏸';

    } catch (error) {
        console.error('Error playing song:', error);
        alert('Unable to play this song. Please try another one.');
    }
}

function togglePlayPause() {
    if (!audioPlayer.src) return;

    if (isPlaying) {
        audioPlayer.pause();
        playPauseBtn.textContent = '▶';
    } else {
        audioPlayer.play();
        playPauseBtn.textContent = '⏸';
    }
    isPlaying = !isPlaying;
}

function playPrevious() {
    let newIndex = currentSongIndex - 1;
    if (newIndex < 0) newIndex = songsList.length - 1;
    playSong(newIndex);
}

function playNext() {
    let newIndex = currentSongIndex + 1;
    if (newIndex >= songsList.length) newIndex = 0;
    playSong(newIndex);
}

function seekToPosition(e) {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * audioPlayer.duration;

    if (!isNaN(newTime)) {
        audioPlayer.currentTime = newTime;
    }
}

function updatePlayerUI(song) {
    currentSongTitle.textContent = song.title;
    currentSongArtist.textContent = song.artist ? song.artist.name : 'Unknown Artist';
    currentSongImage.src = song.uri || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTYiIGhlaWdodD0iNTYiIHZpZXdCb3g9IjAgMCA1NiA1NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiBmaWxsPSIjMjgyODI4Ii8+Cjx0ZXh0IHg9IjI4IiB5PSIzNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjI0IiBmaWxsPSIjYjNiM2IyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7ilqDilaA8L3RleHQ+Cjwvc3ZnPg==';
}

function updateNowPlayingHighlight(index) {
    // Remove previous highlights
    document.querySelectorAll('.song-card.now-playing').forEach(card => {
        card.classList.remove('now-playing');
    });

    // Add highlight to current song
    const currentCards = document.querySelectorAll(`.song-card[data-song-index="${index}"]`);
    currentCards.forEach(card => {
        card.classList.add('now-playing');
    });
}

function updateProgress() {
    if (audioPlayer.duration) {
        const percentage = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = `${percentage}%`;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    }
}

function updateTotalTime() {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Utility Functions
function showLoading(container) {
    container.innerHTML = '<div class="loading">Loading...</div>';
}

function showError(container, message) {
    container.innerHTML = `<div class="error">${message}</div>`;
}

function showEmptyState(container, message) {
    container.innerHTML = `<div class="empty">${message}</div>`;
}