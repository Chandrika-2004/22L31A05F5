import React, { useState } from 'react';
import './App.css';

function generateShortUrl() {
  return Math.random().toString(36).substring(2, 8);
}

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [urls, setUrls] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!originalUrl) return;
    const shortUrl = generateShortUrl();
    setUrls([{ original: originalUrl, short: shortUrl }, ...urls]);
    setOriginalUrl('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h2>React URL Shortener</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="url"
            placeholder="Enter URL to shorten"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            required
            style={{ width: '300px', padding: '8px' }}
          />
          <button type="submit" style={{ marginLeft: '8px', padding: '8px' }}>
            Shorten
          </button>
        </form>
        <div style={{ marginTop: '32px', width: '400px' }}>
          <h3>Shortened URLs</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {urls.map((item, idx) => (
              <li key={idx} style={{ marginBottom: '12px', background: '#222', padding: '12px', borderRadius: '8px' }}>
                <div>
                  <strong>Original:</strong> <a href={item.original} target="_blank" rel="noopener noreferrer">{item.original}</a>
                </div>
                <div>
                  <strong>Short:</strong> <span style={{ color: '#61dafb' }}>{window.location.origin}/{item.short}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;