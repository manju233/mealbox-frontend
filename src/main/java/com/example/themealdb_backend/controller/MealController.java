package com.example.themealdb_backend.controller;

import com.example.themealdb_backend.service.MealService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/meals")
@CrossOrigin(origins = "http://localhost:3000")
public class MealController {

    private final MealService mealService;

    public MealController(MealService mealService) {
        this.mealService = mealService;
    }

    @GetMapping("/category/{category}")
    public String getMealsByCategory(@PathVariable String category) {
        return mealService.getMealsByCategory(category);
    }

    @GetMapping("/details/{id}")
    public String getMealDetails(@PathVariable String id) {
        return mealService.getMealDetails(id);
    }

    @GetMapping("/search/{query}")
    public String searchMeals(@PathVariable String query) {
        return mealService.searchMeals(query);
    }

    // New: Random meal
    @GetMapping("/random")
    public String getRandomMeal() {
        return mealService.getRandomMeal();
    }

    // Optional: List of categories
    @GetMapping("/categories")
    public String getAllCategories() {
        return mealService.getAllCategories();
    }
}
