import React, { useState } from 'react';

export default function SearchBar({ setMeals }) {
  const [q, setQ] = useState('');
  const base = process.env.REACT_APP_API_BASE_URL || '';

  async function doSearch(e) {
  e.preventDefault();
  if (!q) return;
  try {
    const res = await fetch(`${base}/search/${encodeURIComponent(q)}`); // matches backend /search/{query}
    const data = await res.json();
    setMeals(data.meals || []);
  } catch (err) {
    console.error(err);
    setMeals([]);
  }
}


  return (
    <form onSubmit={doSearch} className="search-bar">
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search meals by name..."
      />
      <button type="submit">Search</button>
    </form>
  );
}
