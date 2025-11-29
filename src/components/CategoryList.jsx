import React, { useEffect, useState } from 'react';

export default function CategoryList({ setMeals, setSelectedMeal }) {
  const base = process.env.REACT_APP_API_BASE_URL || '';
  const [categories, setCategories] = useState([]);

 useEffect(() => {
  let mounted = true;
  fetch(`${base}/categories`) // matches backend /categories
    .then(r => r.json())
    .then(d => { if (mounted) setCategories(d.categories || []); })
    .catch(err => { console.error(err); if (mounted) setCategories([]); });
  return () => { mounted = false; };
}, [base]);

async function selectCategory(name) {
  try {
    const res = await fetch(`${base}/category/${encodeURIComponent(name)}`);
    const data = await res.json();
    setMeals(data.meals || []);
  } catch (err) {
    console.error(err);
    setMeals([]);
  }
}


  return (
    <div className="categories">
      {categories.map(c => (
        <button
          key={c.idCategory}
          className="cat-btn"
          onClick={() => selectCategory(c.strCategory)}
        >
          {c.strCategory}
        </button>
      ))}
    </div>
  );
}
