"use strict";
// API Card
// API Name: TheMealDB
// Base URL: https://www.themealdb.com/api/json/v1/1
// Endpoint used: /search.php?s={termen}
// HTTP method: GET
// Status code seen: 200
// Fields used: meals[].idMeal, meals[].strMeal, meals[].strCategory, meals[].strArea, meals[].strMealThumb
const BASE_URL = "https://www.themealdb.com/api/json/v1/1/search.php";
const TIMEOUT_MS = 5000;
const searchForm = document.getElementById("searchForm");
const queryInput = document.getElementById("queryInput");
const searchBtn = document.getElementById("searchBtn");
const exportBtn = document.getElementById("exportBtn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
let currentMeals = [];
async function getJSON(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    }
    finally {
        clearTimeout(timer);
    }
}
function setStatus(text) {
    statusEl.textContent = text;
}
function createCard(meal) {
    const card = document.createElement("div");
    card.className = "card";
    const img = document.createElement("img");
    img.src = meal.strMealThumb;
    img.alt = meal.strMeal;
    img.loading = "lazy";
    const title = document.createElement("h3");
    title.textContent = meal.strMeal;
    const detail = document.createElement("p");
    detail.textContent = `${meal.strCategory} · ${meal.strArea}`;
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(detail);
    return card;
}
function render(meals) {
    currentMeals = meals;
    resultsEl.innerHTML = "";
    exportBtn.disabled = meals.length === 0;
    if (meals.length === 0) {
        setStatus("No results found.");
        return;
    }
    meals.forEach(meal => resultsEl.appendChild(createCard(meal)));
    setStatus(`Loaded ${meals.length} result(s).`);
}
function buildURL(query) {
    return `${BASE_URL}?s=${encodeURIComponent(query)}`;
}
async function search() {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }
    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";
    try {
        const data = await getJSON(buildURL(query));
        const meals = data.meals ?? [];
        render(meals);
        localStorage.setItem("lastQuery", query);
    }
    catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setStatus(`Load failed: ${msg}`);
    }
    finally {
        searchBtn.disabled = false;
    }
}
function csvCell(value) {
    return `"${value.replace(/"/g, '""')}"`;
}
function exportCSV(meals) {
    const header = ["Nume", "Categorie", "Bucatarie", "Imagine"];
    const rows = meals.map(m => [m.strMeal, m.strCategory, m.strArea, m.strMealThumb]);
    const csv = [header, ...rows].map(row => row.map(csvCell).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "retete.csv";
    link.click();
    URL.revokeObjectURL(url);
}
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    search();
});
exportBtn.addEventListener("click", () => exportCSV(currentMeals));
window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem("lastQuery");
    if (lastQuery) {
        queryInput.value = lastQuery;
        search();
    }
});
