let firstSection = document.querySelector("#firstSection");
let mealRete = document.querySelector("#mealRete");
let mealReview = document.querySelector("#mealReview");
let mealUrl = document.querySelector("#mealUrl");
let prepTime = document.querySelector("#prepTime");
let cookTime = document.querySelector("#cookTime");
let Servings = document.querySelector("#Servings");
let mealTitle = document.querySelector("#mealTitle");
let mealDesc = document.querySelector("#mealDesc");
let mealIcons = document.querySelector("#mealIcons");
let mealWarning = document.querySelector("#mealWarning");
let mealIngredients = document.querySelector("#mealIngredients");
let mealInstructions = document.querySelector("#mealInstructions");
let mealNutrition = document.querySelector("#mealNutrition");
let mealChefsTips = document.querySelector("#mealChefsTips");

let mealMenu = [];

function createMeal(
  urMealRete,
  urMealReview,
  urMealUrl,
  urPrepTime,
  urCookTime,
  urServings,
  urMealTitle,
  urMealDesc,
  urMealIcons,
  urIngredients,
  urInstructions,
  urNutrition,
  urChefsTips
) {
  let meal = {
    rate: urMealRete,
    mealReview: urMealReview,
    mealUrl: urMealUrl,
    prepTime: urPrepTime,
    cookTime: urCookTime,
    Servings: urServings,
    mealTitle: urMealTitle,
    mealDesc: urMealDesc,
    mealIcons: urMealIcons,
    ingredients: urIngredients,
    instructions: urInstructions,
    nutrition: urNutrition,
    chefsTips: urChefsTips,
  };
  mealMenu.push(meal);
}

createMeal(
  "4.7",
  "(320 reviews)",
  "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
  10,
  25,
  3,
  "Spaghetti Bolognese",
  "Classic Italian pasta with meat sauce",
  ["Italian", "Easy"],
  [
    "200g spaghetti",
    "300g minced beef",
    "1 onion, chopped",
    "2 garlic cloves, minced",
    "400g canned tomatoes",
    "2 tbsp olive oil",
    "Salt and pepper to taste",
    "Fresh basil",
  ],
  [
    "Boil spaghetti according to package instructions.",
    "Heat olive oil in a pan.",
    "Add onion and garlic, sauté until soft.",
    "Add minced beef and cook until browned.",
    "Stir in canned tomatoes and simmer for 15 min.",
    "Season with salt, pepper, and fresh basil.",
    "Serve sauce over spaghetti.",
  ],
  {
    calories: 550,
    protein: 32,
    carbs: 62,
    fat: 18,
    fiber: 4,
    sodium: 680,
  },
  "Use fresh basil for better flavor; serve with grated Parmesan."
);

createMeal(
  "4.8",
  "(412 reviews)",
  "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg",
  20,
  15,
  4,
  "Margherita Pizza",
  "Fresh mozzarella and basil",
  ["Italian", "Medium"],
  [
    "Pizza dough",
    "200g mozzarella",
    "3 tomatoes, sliced",
    "Fresh basil leaves",
    "2 tbsp olive oil",
    "Salt to taste",
  ],
  [
    "Preheat oven to 220°C.",
    "Roll out pizza dough.",
    "Spread sliced tomatoes over dough.",
    "Add mozzarella and basil leaves.",
    "Drizzle with olive oil and sprinkle salt.",
    "Bake for 12-15 min until crust is golden.",
  ],
  {
    calories: 480,
    protein: 22,
    carbs: 54,
    fat: 18,
    fiber: 3,
    sodium: 620,
  },
  "Use fresh mozzarella for best flavor; bake on a pizza stone if possible."
);

createMeal(
  "4.6",
  "(210 reviews)",
  "https://media-cdn.tripadvisor.com/media/photo-s/17/32/f6/be/beef-burgur.jpg",
  10,
  12,
  2,
  "Chicken Burger",
  "Juicy grilled chicken burger",
  ["American", "Easy"],
  [
    "2 burger buns",
    "2 chicken breasts",
    "Lettuce leaves",
    "Tomato slices",
    "Mayonnaise",
    "Salt and pepper",
  ],
  [
    "Season chicken breasts with salt and pepper.",
    "Grill chicken for 5-6 min each side.",
    "Toast buns lightly.",
    "Assemble burger with lettuce, tomato, and grilled chicken.",
    "Spread mayonnaise on buns.",
    "Serve hot.",
  ],
  {
    calories: 500,
    protein: 36,
    carbs: 40,
    fat: 22,
    fiber: 2,
    sodium: 780,
  },
  "Use toasted buns for extra crunch; add pickles if desired."
);

createMeal(
  "4.9",
  "(610 reviews)",
  "https://www.allrecipes.com/thmb/8NccFzsaq0_OZPDKmf7Yee-aG78=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AvocadoToastwithEggFranceC4x3-bb87e3bbf1944657b7db35f1383fabdb.jpg",
  8,
  7,
  1,
  "Avocado Toast",
  "Crunchy toast with fresh avocado",
  ["Healthy", "Easy"],
  [
    "2 slices whole grain bread",
    "1 ripe avocado",
    "Salt and pepper",
    "1/2 lemon",
    "Chili flakes (optional)",
  ],
  [
    "Toast bread slices.",
    "Mash avocado with salt, pepper, and lemon juice.",
    "Spread avocado on toast.",
    "Sprinkle chili flakes if desired.",
    "Serve immediately.",
  ],
  {
    calories: 250,
    protein: 6,
    carbs: 26,
    fat: 14,
    fiber: 7,
    sodium: 240,
  },
  "Use ripe avocado; add poached egg for extra protein."
);

createMeal(
  "4.5",
  "(180 reviews)",
  "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
  15,
  47,
  5,
  "Beef Stew",
  "Tender beef with vegetables",
  ["American", "Hard"],
  [
    "500g beef chunks",
    "2 carrots, chopped",
    "2 potatoes, chopped",
    "1 onion, chopped",
    "2 garlic cloves, minced",
    "2 cups beef broth",
    "Salt, pepper, thyme",
  ],
  [
    "Brown beef in a pot with some oil.",
    "Add onion and garlic, sauté for 2-3 min.",
    "Add carrots, potatoes, and broth.",
    "Season with salt, pepper, and thyme.",
    "Simmer for 30-40 min until beef is tender.",
    "Serve hot.",
  ],
  {
    calories: 600,
    protein: 48,
    carbs: 32,
    fat: 30,
    fiber: 4,
    sodium: 890,
  },
  "Cook slowly on low heat for extra tenderness."
);

createMeal(
  "4.7",
  "(290 reviews)",
  "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
  12,
  50,
  3,
  "Caesar Salad",
  "Fresh lettuce with Caesar dressing",
  ["Healthy", "Easy"],
  [
    "1 head romaine lettuce",
    "50g Parmesan cheese",
    "1 cup croutons",
    "2 tbsp Caesar dressing",
    "1 grilled chicken breast (optional)",
  ],
  [
    "Chop lettuce and place in a bowl.",
    "Add croutons and grated Parmesan.",
    "Slice grilled chicken and add on top.",
    "Drizzle with Caesar dressing.",
    "Toss lightly and serve.",
  ],
  {
    calories: 200,
    protein: 10,
    carbs: 12,
    fat: 12,
    fiber: 2,
    sodium: 340,
  },
  "Add grilled chicken for extra protein; use fresh Parmesan."
);

createMeal(
  "4.9",
  "(510 reviews)",
  "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg",
  20,
  60,
  6,
  "Roasted Chicken",
  "Golden roasted whole chicken",
  ["American", "Medium"],
  [
    "1 whole chicken",
    "3 garlic cloves",
    "1 lemon",
    "2 tbsp olive oil",
    "Salt, pepper, paprika",
    "Fresh herbs (rosemary, thyme)",
  ],
  [
    "Preheat oven to 200°C.",
    "Stuff chicken with garlic and lemon.",
    "Rub olive oil and spices on the chicken.",
    "Place in roasting pan and roast for 40 min.",
    "Baste every 10 min.",
    "Let rest 10 min before serving.",
  ],
  {
    calories: 650,
    protein: 38,
    carbs: 42,
    fat: 35,
    fiber: 2,
    sodium: 920,
  },
  "Baste with juices for extra flavor; use fresh herbs."
);

createMeal(
  "4.5",
  "(270 reviews)",
  "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
  7,
  10,
  2,
  "Tacos",
  "Soft tacos with beef",
  ["Mexican", "Easy"],
  [
    "4 small tortillas",
    "200g beef strips",
    "Cheese, shredded",
    "Lettuce, chopped",
    "Salsa or hot sauce",
  ],
  [
    "Cook beef in a pan with spices.",
    "Warm tortillas in a skillet.",
    "Assemble tacos with beef, cheese, lettuce, and salsa.",
    "Serve immediately.",
  ],
  {
    calories: 350,
    protein: 22,
    carbs: 28,
    fat: 16,
    fiber: 3,
    sodium: 680,
  },
  "Add lime juice for extra flavor; top with avocado if desired."
);

createMeal(
  "4.8",
  "(380 reviews)",
  "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
  12,
  22,
  3,
  "Chicken Alfredo",
  "Creamy pasta with chicken",
  ["Italian", "Medium"],
  [
    "250g fettuccine pasta",
    "200g chicken breast",
    "1 cup heavy cream",
    "50g Parmesan cheese",
    "2 tbsp butter",
    "Salt and pepper",
  ],
  [
    "Cook pasta according to package instructions.",
    "Cook chicken in butter until golden.",
    "Add cream and Parmesan to make sauce.",
    "Combine pasta and sauce.",
    "Serve hot.",
  ],
  {
    calories: 520,
    protein: 28,
    carbs: 48,
    fat: 24,
    fiber: 2,
    sodium: 740,
  },
  "Add extra Parmesan for a richer flavor; garnish with parsley."
);

createMeal(
  "4.8",
  "(450 reviews)",
  "https://images.pexels.com/photos/3296274/pexels-photo-3296274.jpeg",
  10,
  15,
  2,
  "Juicy grilled salmon fillet",
  ["Seafood", "Easy"],
  "Contains fish",
  [
    "2 salmon fillets",
    "1 tbsp olive oil",
    "1 tbsp lemon juice",
    "Salt and pepper",
    "Fresh dill (optional)",
  ],
  [
    "Season salmon with salt, pepper, and lemon.",
    "Heat grill or pan.",
    "Cook salmon 4–5 minutes per side.",
    "Serve with dill or lemon slices.",
  ],
  {
    calories: 420,
    protein: 40,
    carbs: 2,
    fat: 28,
    fiber: 0,
    sodium: 310,
  },
  "Do not overcook; salmon should stay juicy inside."
);

let box = "";

let tempVar = 0;
displayMeal(0);
function displayMeal(randIndex) {
  box = `<div class="card rounded-5 overflow-hidden mb-3">
   <div class="row g-0">
      <div class="col-12 col-md-12 col-lg-4 position-relative">
         <div class="ratting position-absolute bg-white p-2 rounded-pill">
            <span>
            <i class="fa-solid fa-star star-col me-2"></i>
            <span class="fw-bold me-2">${mealMenu[randIndex].rate}</span>
            <span class="text-secondary me-2">${
              mealMenu[randIndex].mealReview
            }</span>
            </span>
         </div>
         <img src="${
           mealMenu[randIndex].mealUrl
         }" class="img-fluid rounded-start object-fit-cover h-100" alt="Meal Image" />
         <div class="position-absolute bottom-10 bg-white rounded-4 box-sizing px-4 z-1 w-75 mx-auto start-50 translate-middle">
            <div class="img-icons d-flex gap-2 justify-content-evenly py-2">
               <div class="d-flex flex-column text-center">
                  <span><i class="fa-solid main-color fa-clock"></i></span>
                  <span class="fs-res1 text-secondary">Prep Time</span>
                  <span class="fs-res fw-bold">${
                    mealMenu[randIndex].prepTime + " min"
                  }</span>
               </div>
               <div class="d-flex flex-column text-center">
                  <span><i class="fa-solid main-color fa-fire-burner"></i></span>
                  <span class="fs-res1 text-secondary">Cook Time</span>
                  <span class="fs-res fw-bold">${
                    mealMenu[randIndex].cookTime + " min"
                  }</span>
               </div>
               <div class="d-flex flex-column text-center">
                  <span><i class="fa-solid main-color fa-users"></i></span>
                  <span class="fs-res1 text-secondary">Servings</span>
                  <span class="fs-res fw-bold">${
                    mealMenu[randIndex].Servings + " people"
                  }</span>
               </div>
            </div>
         </div>
      </div>
      <div class="col-12 col-md-12 col-lg-8">
         <div class="card-body ms-0 ms-md-4 ">
            <div class="body-icons mb-3 fw-bold text-danger">
               <span class="bg-danger-subtle py-1 px-2 fs-12px me-2 rounded-pill">${
                 mealMenu[randIndex].mealIcons[0]
               }</span>
               <span class="bg-danger-subtle py-1 px-2 fs-12px me-2 rounded-pill">${
                 mealMenu[randIndex].mealIcons[1]
               }</span>
            </div>
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-4">
               <div>
                  <h5 class="card-title fw-bold h1">${
                    mealMenu[randIndex].mealTitle
                  }
                  </h5>
                  <p class="card-text h6 text-secondary">${
                    mealMenu[randIndex].mealDesc
                  }
                  </p>
               </div>
               <div class="mb-4">
                  <span class="fs-res p-2 bg-danger-subtle text-danger me-1 rounded-2"><i class="fa-solid fa-bookmark"></i></span>
                  <span class="fs-res p-2 bg-danger-subtle text-danger rounded-2 me-5"><i class="fa-solid fa-share-nodes"></i></span>
               </div>
            </div>
            <div id="mealWarning" class="warning border-start border-5 border-danger bg-danger-subtle rounded-3 d-flex flex-wrap align-items-center my-5 py-2 ">
               <div class="ms-2">
                  <i class="fa-solid text-danger fa-triangle-exclamation"></i>
               </div>
               <div class="ms-3">
                  <p class="text-danger m-0">Extended Preparation Time</p>
                  <p class="text-danger m-0">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
               </div>
            </div>
            <div class="my-nav-tab">
               <ul class="my-nav nav nav-tabs w-100 justify-content-center text-nowrap" id="myTab" role="tablist">
                  <li class="nav-item col-3">
                     <button class="fs-res-btn my-border nav-link active w-100" data-bs-toggle="tab" data-bs-target="#Ingredients" role="tab">
                     <i class="fa-solid fa-list-check"></i> Ingredients
                     </button>
                  </li>
                  <li class="nav-item col-3">
                     <button class="fs-res-btn my-border nav-link w-100" data-bs-toggle="tab" data-bs-target="#Instructions" role="tab">
                     <i class="fa-solid fa-book-open"></i> Instructions
                     </button>
                  </li>
                  <li class="nav-item col-3">
                     <button class="fs-res-btn my-border nav-link w-100" data-bs-toggle="tab" data-bs-target="#Nutrition" role="tab">
                     <i class="fa-solid fa-chart-pie"></i> Nutrition
                     </button>
                  </li>
                  <li class="nav-item col-3">
                     <button class="fs-res-btn my-border nav-link w-100" data-bs-toggle="tab" data-bs-target="#ChefsTips" role="tab">
                     <i class="fa-solid fa-lightbulb"></i> Chef's Tips
                     </button>
                  </li>
               </ul>
               <hr />
               <div class="tab-content my-heigh-card ">
                  <div class="tab-pane fade show active bg-danger-subtle p-4 rounded-4" id="Ingredients">
                     ${mealMenu[randIndex].ingredients
                       .map(
                         (element) =>
                           `<div class="d-flex gap-2  align-items-center"><p class="text-white fw-bold bg-danger px-2 rounded-circle">${
                             mealMenu[randIndex].ingredients.indexOf(element) +
                             1
                           }</p><p>${element}</p><br></div>`
                       )
                       .join(" ")}
                  </div>
                  <div class="tab-pane fade" id="Instructions">${mealMenu[
                    randIndex
                  ].instructions
                    .map(
                      (element) =>
                        `<div class="d-flex gap-2  align-items-center"><p class="text-white fw-bold bg-danger px-3 py-2 rounded-4">${
                          mealMenu[randIndex].instructions.indexOf(element) + 1
                        }</p><p>${element}</p><br></div>`
                    )
                    .join(" ")}
                  </div>
                  <div class="tab-pane fade" id="Nutrition">${`  <div class="container">
    <div class="row  gap-3 justify-content-evenly">
      <div class="col-12 col-md-5 d-flex justify-content-between p-3 text-danger bg-danger-subtle rounded-3"><div class="d-flex align-items-center"><i class="fa-solid fa-fire me-2"></i><p class="m-0">calories</p></div><p class="m-0">${mealMenu[randIndex].nutrition.calories}  kcal</p></div>
      <div class="col-12 col-md-5 d-flex justify-content-between p-3 text-danger bg-danger-subtle rounded-3"><div class="d-flex align-items-center"><i class="fa-solid fa-elevator me-2"></i><p class="m-0"></p>protein</div><p class="m-0">${mealMenu[randIndex].nutrition.protein} g</p></div>
      <div class="col-12 col-md-5 d-flex justify-content-between p-3 text-danger bg-danger-subtle rounded-3"><div class="d-flex align-items-center"><i class="fa-solid fa-sun me-2"></i><p class="m-0">carbs</p></div><p class="m-0">${mealMenu[randIndex].nutrition.carbs} g</p></div>
      <div class="col-12 col-md-5 d-flex justify-content-between p-3 text-danger bg-danger-subtle rounded-3"><div class="d-flex align-items-center"><i class="fa-solid fa-camera me-2"></i><p class="m-0">fat</p></div><p class="m-0">${mealMenu[randIndex].nutrition.fat} g</p></div>
      <div class="col-12 col-md-5 d-flex justify-content-between p-3 text-danger bg-danger-subtle rounded-3"><div class="d-flex align-items-center"><i class="fa-solid fa-users me-2"></i><p class="m-0">fiber</p></div><p class="m-0">${mealMenu[randIndex].nutrition.fiber} g</p></div>
      <div class="col-12 col-md-5 d-flex justify-content-between p-3 text-danger bg-danger-subtle rounded-3"><div class="d-flex align-items-center"><i class="fa-solid fa-moon me-2"></i><p class="m-0">sodium</p></div><p class="m-0">${mealMenu[randIndex].nutrition.sodium} mg</p></div>
    </div>
  </div>
`}
                  </div>
                  <div class="tab-pane fade" id="ChefsTips">${
                    mealMenu[randIndex].chefsTips
                  }
                  </div>
               </div>
               <hr>
               <div class="rand-btn"><button class="btn btn-danger text-danger border-0 bg-danger-subtle position-relative " onclick="randMeal()">Show menu</button></div>
            </div>
         </div>
      </div>
   </div>
</div>
`;
  firstSection.innerHTML = box;

  const warningElement = document.querySelector("#mealWarning");
  if (mealMenu[randIndex].cookTime > 45) {
    warningElement.classList.remove("d-none");
  } else {
    warningElement.classList.add("d-none");
  }
}

function randMeal() {
  tempVar = Math.floor(Math.random() * 9);
  displayMeal(tempVar);
}
