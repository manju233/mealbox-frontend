import React from 'react';

export default function RandomButton({ setSelectedMeal }) {
  const base = process.env.REACT_APP_API_BASE_URL || '';

  async function getRandom() {
  try {
    const res = await fetch(`${base}/random`); // new backend endpoint
    const data = await res.json();
    const meal = data.meals[0];
    if (meal) setSelectedMeal(meal.idMeal);
  } catch (err) {
    console.error(err);
  }
}


  return <button onClick={getRandom}>I'm feeling hungry</button>;
}

