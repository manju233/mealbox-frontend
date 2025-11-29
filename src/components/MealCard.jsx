import React from 'react';

export default function MealCard({ meal, onClick }) {
  return (
    <div className="meal-card" onClick={() => onClick(meal.idMeal)}>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p>{meal.strMeal}</p>
    </div>
  );
}
