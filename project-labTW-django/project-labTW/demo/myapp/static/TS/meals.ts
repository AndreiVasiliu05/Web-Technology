// API Card
// API Name: TheMealDB
// Base URL: https://www.themealdb.com/api/json/v1/1
// Endpoint used: /search.php?s={termen}
// HTTP method: GET
// Status code seen: 200
// Fields used: meals[].idMeal, meals[].strMeal, meals[].strCategory, meals[].strArea, meals[].strMealThumb

interface Meal {
    idMeal: string;
    strMeal: string;
    strCategory: string;
    strArea: string;
    strMealThumb: string;
}

interface MealResponse {
    meals: Meal[] | null;
}

const BASE_URL = "https://www.themealdb.com/api/json/v1/1/search.php";
const TIMEOUT_MS = 5000;

const searchForm = document.getElementById("searchForm") as HTMLFormElement;
const queryInput = document.getElementById("queryInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;
const exportBtn = document.getElementById("exportBtn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLParagraphElement;
const resultsEl = document.getElementById("results") as HTMLDivElement;

let currentMeals: Meal[] = [];

async function getJSON<T>(url: string): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json() as T;
    } finally {
        clearTimeout(timer);
    }
}

function setStatus(text: string): void {
    statusEl.textContent = text;
}

function createCard(meal: Meal): HTMLElement {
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

function render(meals: Meal[]): void {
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

function buildURL(query: string): string {
    return `${BASE_URL}?s=${encodeURIComponent(query)}`;
}

async function search(): Promise<void> {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }

    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";

    try {
        const data = await getJSON<MealResponse>(buildURL(query));
        const meals: Meal[] = data.meals ?? [];
        render(meals);
        localStorage.setItem("lastQuery", query);
    } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setStatus(`Load failed: ${msg}`);
    } finally {
        searchBtn.disabled = false;
    }
}

function csvCell(value: string): string {
    return `"${value.replace(/"/g, '""')}"`;
}

function exportCSV(meals: Meal[]): void {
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

searchForm.addEventListener("submit", (e: SubmitEvent) => {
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
