package com.example.themealdb_backend.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service   // IMPORTANT
public class MealServiceImpl implements MealService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public String getMealsByCategory(String category) {
        String url = "https://www.themealdb.com/api/json/v1/1/filter.php?c=" + category;
        return restTemplate.getForObject(url, String.class);
    }

    @Override
    public String getMealDetails(String mealId) {
        String url = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + mealId;
        return restTemplate.getForObject(url, String.class);
    }

    @Override
    public String searchMeals(String query) {
        String url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + query;
        return restTemplate.getForObject(url, String.class);
    }

    @Override
    public String getRandomMeal() {
        String url = "https://www.themealdb.com/api/json/v1/1/random.php";
        return restTemplate.getForObject(url, String.class);
    }

    @Override
    public String getAllCategories() {
        String url = "https://www.themealdb.com/api/json/v1/1/categories.php";
        return restTemplate.getForObject(url, String.class);
    }
}
