import './styles.css';
import React, {useState} from 'react';
import SearchBar from './components/SearchBar';
import CategoryList from './components/CategoryList';
import MealDetails from './components/MealDetails';
import RandomButton from './components/RandomButton';


export default function App() {
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);

  return (
    <div className="app">
      <header>
        <h1>TheMealDB Explorer</h1>
      </header>
      <main>
        <div className="controls">
          <SearchBar setMeals={setMeals} />
          <RandomButton setSelectedMeal={setSelectedMeal} />
        </div>

        <CategoryList setMeals={setMeals} setSelectedMeal={setSelectedMeal} />

        <section className="results">
          {meals && meals.length > 0 ? (
            meals.map(m => (
              <div key={m.idMeal} className="meal-card" onClick={() => setSelectedMeal(m.idMeal)}>
                <img src={m.strMealThumb} alt={m.strMeal} />
                <p>{m.strMeal}</p>
              </div>
            ))
          ) : (
            <p>No meals yet. Search or choose a category.</p>
          )}
        </section>

        {selectedMeal && <MealDetails id={selectedMeal} onClose={() => setSelectedMeal(null)} />}
      </main>
    </div>
  );
}
