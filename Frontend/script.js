// Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const content = document.querySelector('.content');

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    loadHomeContent();
});

// Navigation Setup
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Load content based on navigation
            const section = item.textContent.toLowerCase().replace(' ', '');
            loadSection(section);
        });
    });
}

// Content Loading Functions
function loadSection(section) {
    switch(section) {
        case 'home':
            loadHomeContent();
            break;
        case 'search':
            loadSearchContent();
            break;
        case 'yourlibrary':
            loadLibraryContent();
            break;
    }
}

async function loadHomeContent() {
    content.innerHTML = `
        <h2>Good evening</h2>
        <div class="loading">Loading your music...</div>
    `;

    try {
        const songs = await fetchSongs();
        displaySongs(songs.slice(0, 6));
    } catch (error) {
        content.innerHTML = `
            <h2>Good evening</h2>
            <div class="error">Failed to load music. Please try again.</div>
        `;
    }
}

function loadSearchContent() {
    content.innerHTML = `
        <h2>Search</h2>
        <input type="text" placeholder="Search for songs..." id="searchInput">
        <div id="searchResults"></div>
    `;

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
}

function loadLibraryContent() {
    content.innerHTML = `
        <h2>Your Library</h2>
        <div class="loading">Loading your library...</div>
    `;

    // TODO: Load library content
}

// API Functions
async function fetchSongs() {
    const response = await fetch(`${API_BASE_URL}/music`);
    if (!response.ok) throw new Error('Failed to fetch songs');
    const data = await response.json();
    return data.musics || [];
}

// Display Functions
function displaySongs(songs) {
    if (songs.length === 0) {
        content.innerHTML = `
            <h2>Good evening</h2>
            <div class="empty">No songs available</div>
        `;
        return;
    }

    const songsHTML = songs.map(song => `
        <div class="song-card">
            <h3>${song.title}</h3>
            <p>${song.artist ? song.artist.name : 'Unknown Artist'}</p>
        </div>
    `).join('');

    content.innerHTML = `
        <h2>Good evening</h2>
        <div class="songs-grid">
            ${songsHTML}
        </div>
    `;
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const resultsDiv = document.getElementById('searchResults');

    if (!query) {
        resultsDiv.innerHTML = '';
        return;
    }

    // TODO: Implement search functionality
    resultsDiv.innerHTML = `<div class="loading">Searching for "${query}"...</div>`;
}

// Utility Functions
function showLoading() {
    return `<div class="loading">Loading...</div>`;
}

function showError(message) {
    return `<div class="error">${message}</div>`;
}