const recipes = [
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    category: "Asian",
    rating: "4.8",
    reviews: "445",
    prep: "20 min",
    cook: "15 min",
    servings: "2 people",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=800&auto=format&fit=crop",
    ingredients: [[ "200 g","Rice noodles"], [ "150 g","Shrimp, peeled"], [ "1 cup" ,"Bean sprouts"], ["2","Eggs"], [ "¼ cup" ,"Crushed peanuts"], [ "3 tbsp","Pad Thai sauce"]],
    instructions: ["Soak the rice noodles in warm water until just tender, then drain.", "Mix the tamarind, fish sauce, and sugar to make the sauce.", "Stir-fry the shrimp in a hot pan until pink, then move them to one side.", "Scramble the eggs, add noodles and sauce, and toss everything together.", "Fold in bean sprouts and top with crushed peanuts and lime."],
    nutrition: [["Calories", "520 kcal"], ["Protein", "28 g"], ["Carbs", "64 g"], ["Fat", "18 g"]],
    tips: ["Don't oversoak noodles or they'll be mushy", "Cook on high heat for authentic wok flavor", "Balance sweet, sour, and salty flavors", "Prepare all ingredients before starting to cook"]
  },
  {
    name: "Creamy Tomato Pasta",
    description: "Comforting pasta tossed in a rich and creamy tomato sauce",
    difficulty: "Easy",
    category: "Italian",
    rating: "4.9",
    reviews: "328",
    prep: "10 min",
    cook: "20 min",
    servings: "2 people",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1100&q=85",
    ingredients: [["200 g" ,"Penne pasta"], [ "1 cup","Tomato sauce"], [ "½ cup" ,"Heavy cream"], [ "2","Garlic cloves"], [ "¼ cup","Parmesan"], ["Fresh basil", "To taste"]],
    instructions: ["Cook pasta in salted boiling water until al dente.", "Warm olive oil in a pan and sauté the garlic briefly.", "Add tomato sauce and cream, then simmer gently.", "Stir in the drained pasta and a splash of pasta water.", "Finish with parmesan and fresh basil."],
    nutrition: [["Calories", "480 kcal"], ["Protein", "17 g"], ["Carbs", "61 g"], ["Fat", "19 g"]],
    tips: ["Reserve a little pasta water to loosen the sauce", "Keep the sauce at a gentle simmer", "Add parmesan just before serving", "Taste and adjust salt after adding the cheese"]
  },
  {
    name: "Chicken Rice Bowl",
    description: "A colorful bowl with juicy chicken, rice, and fresh vegetables",
    difficulty: "Easy",
    category: "Healthy",
    rating: "4.7",
    reviews: "291",
    prep: "15 min",
    cook: "20 min",
    servings: "2 people",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=85",
    ingredients: [[ "250 g","Chicken breast"], ["2 cups","Cooked rice"], [ "½","Cucumber"], [ "1","Avocado"], ["½ cup","Cherry tomatoes"], [ "2 tbsp","Lemon dressing"]],
    instructions: ["Season the chicken with paprika, salt, and pepper.", "Cook the chicken in a lightly oiled pan until fully cooked.", "Prepare the cucumber, avocado, and tomatoes.", "Divide warm rice between two bowls.", "Add sliced chicken and vegetables, then drizzle with dressing."],
    nutrition: [["Calories", "450 kcal"], ["Protein", "35 g"], ["Carbs", "48 g"], ["Fat", "13 g"]],
    tips: ["Let the chicken rest before slicing", "Use warm rice for the best bowl texture", "Cut vegetables into similar-sized pieces", "Add dressing just before serving"]
  },
  {
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    difficulty: "Easy",
    category: "American",
    rating: "4.6",
    reviews: "278 ",
    prep: "15 min",
    cook: "20 min",
    servings: "4 people",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
    ingredients: [[ "500g","ground beef"], [ "8","taco shells"], [ "1","onion, diced"], [ "2","tablespoons taco seasoning"], ["", "Shredded lettuce"], ["","Diced tomatoes"] ,["","Shredded cheddar cheese"], ["","Sour cream"], ["","Salsa"]],
    instructions: ["Heat a large skillet over medium-high heat. Cook ground beef until browned.", "Add diced onion and cook until softened, about 5 minutes.", "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.", "Warm taco shells according to package directions.", "Fill each shell with seasoned beef." ,"Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."],
    nutrition: [["Calories", "420 kcal"], ["Protein", "26g"], ["Carbs", "32g"], ["Fat", "20g"], ["Fiber", "4g"], ["Sodium", "780mg"]],
    tips: ["Drain excess fat from beef for healthier tacos", "Warm shells in oven for better texture", "Prepare all toppings before cooking beef", "Use ground turkey for a lighter option"]
  }
];

const elements = {
  image: document.querySelector("#recipeImage"),
  name: document.querySelector("#recipeName"),
  description: document.querySelector("#description"),
  difficulty: document.querySelector("#difficulty"),
  category: document.querySelector("#category"),
  rating: document.querySelector("#rating"),
  reviews: document.querySelector("#reviews"),
  prep: document.querySelector("#prepTime"),
  cook: document.querySelector("#cookTime"),
  servings: document.querySelector("#servings"),
  panel: document.querySelector("#tabPanel"),
  notice: document.querySelector("#notice")
};

let currentRecipeIndex = 0;
let activeTab = "tips";
let savedRecipes = JSON.parse(localStorage.getItem("savedRecipes") || "[]");
let history = JSON.parse(localStorage.getItem("recipeHistory") || "[]");

function currentRecipe() {
  return recipes[currentRecipeIndex];
}

function renderRecipe() {
  const recipe = currentRecipe();
  elements.image.src = recipe.image;
  elements.name.textContent = recipe.name;
  elements.description.textContent = recipe.description;
  elements.difficulty.textContent = recipe.difficulty;
  elements.category.textContent = recipe.category;
  elements.rating.textContent = recipe.rating;
  elements.reviews.textContent = recipe.reviews;
  elements.prep.textContent = recipe.prep;
  elements.cook.textContent = recipe.cook;
  elements.servings.textContent = recipe.servings;

  if (!history.includes(recipe.name)) {
    history.unshift(recipe.name);
    history = history.slice(0, 10);
    localStorage.setItem("recipeHistory", JSON.stringify(history));
  }

  renderTab(activeTab);
}

function renderTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".tab").forEach(tab => {
    const selected = tab.dataset.tab === tabName;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });

  const recipe = currentRecipe();


  if (tabName === "ingredients") {
    elements.panel.innerHTML = `<div class="info-list">${recipe.ingredients.map(item =>
      `<div class="info-item ingredient-row"><span> ${item[0]}</span><span>${item[1]}</span></div>`
    ).join("")}</div>`;
  } else if (tabName === "instructions") {
    elements.panel.innerHTML = `<ol class="steps">${recipe.instructions.map(step =>
      `<li>${step}</li>`
    ).join("")}</ol>`;
  } else if (tabName === "nutrition") {
    elements.panel.innerHTML = `<div class="nutrition-grid">${recipe.nutrition.map(item =>
      `<div class="nutrition-box"><small>${item[0]}</small><strong>${item[1]}</strong></div>`
    ).join("")}</div>`;
  } else {
    elements.panel.innerHTML = `<div class="info-list">${recipe.tips.map(tip =>
      `<div class="info-item"><span class="check">✓</span><span>${tip}</span></div>`
    ).join("")}</div>`;
  }
}


document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => renderTab(tab.dataset.tab));
});

document.querySelector("#anotherRecipe").addEventListener("click", () => {
  let nextIndex = currentRecipeIndex;
  while (recipes.length > 1 && nextIndex === currentRecipeIndex) {
    nextIndex = Math.floor(Math.random() * recipes.length);
  }
  currentRecipeIndex = nextIndex;
  renderRecipe();
});


renderRecipe();


