package com.example.themealdb_backend.service;

public interface MealService {

    String getMealsByCategory(String category);

    String getMealDetails(String mealId);

    String searchMeals(String query);

    String getRandomMeal();

    String getAllCategories();
}
