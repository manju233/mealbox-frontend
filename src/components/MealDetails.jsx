import React, { useEffect, useState } from 'react';

export default function MealDetails({ id, onClose }) {
  const [meal, setMeal] = useState(null);
  const base = process.env.REACT_APP_API_BASE_URL || '';

  useEffect(() => {
  if (!id) return;
  let mounted = true;

  fetch(`${base}/details/${id}`) // matches backend /details/{id}
    .then(r => r.json())
    .then(d => { if (!mounted) return; setMeal(d.meals[0]); })
    .catch(err => console.error(err));

  return () => { mounted = false; };
}, [id, base]);


  if (!meal) return <div className="modal">Loading...</div>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${ing} - ${measure || ''}`);
  }

  const youtubeId = meal.strYoutube ? new URL(meal.strYoutube).searchParams.get('v') : null;

  return (
    <div className="modal">
      <button onClick={onClose} className="close">Close</button>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} style={{ maxWidth: '300px' }} />
      <h3>Ingredients</h3>
      <ul>{ingredients.map((it, i) => <li key={i}>{it}</li>)}</ul>
      <h3>Instructions</h3>
      <p>{meal.strInstructions}</p>
      {youtubeId && (
        <div className="video">
          <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title="YouTube video"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}
