let recipes = [
  { name: "Vegetable Curry", description: "Hearty vegetarian curry with coconut milk", image: "images/recipe-1.avif", rating: 4.6, reviews: 289, difficulty: "Easy", category: "Asian", prepTime: 20, cookTime: 30, servings: 4, ingredients: ["1 onion, diced", "3 cloves garlic, minced", "2 tbsp curry powder", "400ml coconut milk", "2 cups mixed vegetables", "1 can chickpeas"], instructions: ["Soften the onion in a large pot for 5 minutes.", "Add the garlic and curry powder and stir for 1 minute.", "Pour in the coconut milk and bring to a gentle simmer.", "Add the vegetables and chickpeas and cook for 20 minutes."], nutrition: { calories: "430 kcal", protein: "11g", carbs: "48g", fat: "22g", fiber: "9g", sodium: "520mg" }, tips: ["Toast the curry powder in the oil first for more flavor.", "Cut the vegetables to a similar size so they cook evenly.", "A squeeze of lime at the end brightens the dish."] },
  { name: "Mediterranean Quinoa Bowl", description: "A fresh, colorful bowl with feta and tahini dressing", image: "images/recipe-2.avif", rating: 4.5, reviews: 176, difficulty: "Easy", category: "Mediterranean", prepTime: 20, cookTime: 15, servings: 2, ingredients: ["1 cup quinoa", "Cherry tomatoes, halved", "Cucumber, diced", "Kalamata olives", "Feta cheese, crumbled", "Tahini dressing"], instructions: ["Rinse the quinoa and cook it for about 15 minutes.", "Chop the vegetables while the quinoa cooks.", "Let the quinoa cool slightly, then fluff it with a fork.", "Top with the vegetables, feta and tahini dressing."], nutrition: { calories: "480 kcal", protein: "18g", carbs: "58g", fat: "20g", fiber: "10g", sodium: "540mg" }, tips: ["Rinse quinoa well to remove the bitter coating.", "Let the quinoa cool before adding fresh ingredients.", "Add grilled chicken or chickpeas for extra protein."] },
  { name: "Chicken Fajitas", description: "Sizzling spiced chicken with peppers and onions", image: "images/recipe-3.avif", rating: 4.6, reviews: 189, difficulty: "Easy", category: "Mexican", prepTime: 15, cookTime: 15, servings: 4, ingredients: ["500g chicken breast, sliced", "2 bell peppers, sliced", "1 large onion, sliced", "2 tbsp fajita seasoning", "8 small tortillas"], instructions: ["Toss the chicken with the seasoning.", "Cook the chicken in a hot pan for 7 minutes, then set aside.", "Fry the peppers and onion for 5 minutes.", "Add the chicken back and serve with warm tortillas."], nutrition: { calories: "480 kcal", protein: "36g", carbs: "42g", fat: "17g", fiber: "5g", sodium: "690mg" }, tips: ["Get the pan very hot before adding the vegetables.", "Slice the chicken thin so it cooks quickly.", "Squeeze fresh lime over everything before serving."] },
];

let image = document.querySelector(".image-wrapper img");
let ratingAverage = document.getElementById("rating-average");
let ratingQuantity = document.getElementById("rating-quantity");
let prepTime = document.getElementById("prep-time-display");
let cookTime = document.getElementById("cook-time-display");
let servings = document.getElementById("servings-display");
let difficulty = document.getElementById("difficulty-badge");
let category = document.getElementById("category-badge");
let recipeName = document.getElementById("recipe-name");
let recipeDescription = document.getElementById("recipe-description");
let timeWarning = document.getElementById("time-warning");
let ingredientsList = document.getElementById("ingredients-list");
let instructionsList = document.getElementById("instructions-list");
let tipsList = document.getElementById("tips-list");
let button = document.getElementById("try-another-btn");

let currentIndex = -1;

function showRecipe(recipe) {
  image.src = recipe.image;
  ratingAverage.textContent = recipe.rating;
  ratingQuantity.textContent = `(${recipe.reviews} reviews)`;
  prepTime.textContent = `${recipe.prepTime} min`;
  cookTime.textContent = `${recipe.cookTime} min`;
  servings.textContent = `${recipe.servings} people`;
  difficulty.textContent = recipe.difficulty;
  category.textContent = recipe.category;
  recipeName.textContent = recipe.name;
  recipeDescription.textContent = recipe.description;

  let totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime > 45) {
    timeWarning.classList.add("d-flex");
    timeWarning.classList.remove("d-none");
  } else {
    timeWarning.classList.add("d-none");
    timeWarning.classList.remove("d-flex");
  }

  let ingredientsHTML = "";
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHTML += `
      <li class="ingredients-list-content d-flex align-items-start mb-3">
        <div class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0">${i + 1}</div>
        <span>${recipe.ingredients[i]}</span>
      </li>
    `;
  }
  ingredientsList.innerHTML = ingredientsHTML;

  let instructionsHTML = "";
  for (let i = 0; i < recipe.instructions.length; i++) {
    instructionsHTML += `
      <div class="instructions-list-content d-flex align-items-start mb-4">
        <div class="rounded-4 d-flex align-items-center justify-content-center text-white fw-bold me-3 flex-shrink-0">${i + 1}</div>
        <p>${recipe.instructions[i]}</p>
      </div>
    `;
  }
  instructionsList.innerHTML = instructionsHTML;

  let tipsHTML = "";
  for (let i = 0; i < recipe.tips.length; i++) {
    tipsHTML += `
      <div class="tips-container d-flex align-items-start p-4 rounded-4 mb-3">
        <i class="fa-solid fa-circle-check"></i>
        <p>${recipe.tips[i]}</p>
      </div>
    `;
  }
  tipsList.innerHTML = tipsHTML;

  document.getElementById("calories-value").textContent = recipe.nutrition.calories;
  document.getElementById("protein-value").textContent = recipe.nutrition.protein;
  document.getElementById("carbs-value").textContent = recipe.nutrition.carbs;
  document.getElementById("fat-value").textContent = recipe.nutrition.fat;
  document.getElementById("fiber-value").textContent = recipe.nutrition.fiber;
  document.getElementById("sodium-value").textContent = recipe.nutrition.sodium;
}

function pickRandomRecipe() {
  let newIndex = Math.floor(Math.random() * recipes.length);
  while (newIndex === currentIndex) {
    newIndex = Math.floor(Math.random() * recipes.length);
  }

  currentIndex = newIndex;
  showRecipe(recipes[currentIndex]);
}

button.addEventListener("click", pickRandomRecipe);
pickRandomRecipe();
