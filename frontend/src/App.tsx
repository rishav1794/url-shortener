import React, { useState, useEffect } from "react";
import type { ShortURL } from "./types";
import { createShortURL, getShortURLs } from "./api";

function App() {
  const [urls, setUrls] = useState<ShortURL[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const loadUrls = async () => {
    const data = await getShortURLs();
    setUrls(data)
  };

  useEffect(()=> {
    loadUrls();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue) return;

    setLoading(true)
    await createShortURL(inputValue)
    setInputValue('');
    await loadUrls();
    setLoading(false)
  };

  return (
    <div style={{padding: '2rem', maxWidth: '600px', margin: '0 auto'}}>
      <h1>URL Shortener</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Paste a long URL here"
          style={{width:'70%', padding:'0.5rem'}}
        />
        <button type="submit" disabled={loading}>
          {loading? 'shortening...':'shorten'}
        </button>
      </form>
      <ul>
        {urls.map((url) => (
          <li key={url.id}>
            <a href={`http://localhost:8000/${url.short_code}`}> 
              localhost:8000/{url.short_code}
            </a>
            {' -> '}{url.original_url}
            {' '}(clicks: {url.click_count})
          </li>
        ))}
      </ul>
    </div>
  )
}
    export default App