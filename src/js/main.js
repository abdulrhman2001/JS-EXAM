/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

let recipesGrid = document.getElementById("recipes-grid");
let categoriesGrid = document.getElementById("categories-grid");
let areasGrid = document.getElementById("areas-grid");
let productsGrid = document.getElementById("products-grid");
let recipesCount = document.getElementById("recipes-count");
let searchIp=document.getElementById("search-input");
let searchProductIp=document.getElementById("product-search-input");
let searchProductBarCodeIp=document.getElementById("barcode-input");


/* search meals start  */
function searchMeal(givenMeal)
{
  console.log(givenMeal.value);
  getMeal("",searchIp.value);
}
function updateRecipesCount(count)
{
  recipesCount.innerHTML= "Showing " + count + " recipes" ;

}
function getAllAreas(){
  
  let ajaxAreas= new XMLHttpRequest();
  ajaxAreas.open("GET","https://nutriplan-api.vercel.app/api/meals/areas");
  ajaxAreas.send();
  ajaxAreas.responseType='json';
  ajaxAreas.addEventListener("load",function (){
    let areasList=ajaxAreas.response.results;
    console.log(areasList);
    var box=`            <button
              class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            >
              All Recipes
            </button>`;
    for(let i=0;i<areasList.length;i++){
      box+=`
      <button onclick="getMealByArea('${areasList[i].name}')"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${areasList[i].name}
            </button>
      `;

    }
    areasGrid.innerHTML=box;


  });
}
function getMealByArea(area="algerian"){
  let ajaxMeals = new XMLHttpRequest();
  ajaxMeals.open("GET", `https://nutriplan-api.vercel.app/api/meals/filter?area=${area}`);
  ajaxMeals.send();
  ajaxMeals.responseType = "json";

  ajaxMeals.addEventListener("load", function () {
    console.log(ajaxMeals.response);
    let mealsList = ajaxMeals.response.results;
    console.log("print meals list filtered bby area"+ area);
    console.log(mealsList);
    console.log(mealsList.length);

    var box = ``;
    /*how does making the length static value like 25 causes a bug */
    for (let i = 0; i < mealsList.length; i++) {
      box += `
           
            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${mealsList[i].thumbnail}
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                     ${mealsList[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${mealsList[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${mealsList[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    Chicken
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    Japanese
                  </span>
                </div>
              </div>
            </div>



`;
    }
    recipesGrid.innerHTML = box;
  });
}
function getMeal(category="",letter='') {
  // ajax for fetching all meals 
  let ajaxMeals = new XMLHttpRequest();
  ajaxMeals.open("GET", `https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&f=${letter}&limit=25`);
  ajaxMeals.send();
  ajaxMeals.responseType = "json";

  ajaxMeals.addEventListener("load", function () {
    console.log(ajaxMeals.response);
   let mealsList = ajaxMeals.response.results;
   console.log(mealsList.length)
   updateRecipesCount(mealsList.length);
    var box = ``;
    for (let i = 0; i < mealsList.length; i++) {
      box += `
            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${mealsList[i].thumbnail}
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                     ${mealsList[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${mealsList[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${mealsList[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    Chicken
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    Japanese
                  </span>
                </div>
              </div>
            </div>`;
    }
    recipesGrid.innerHTML = box;
  });
}
function getAllCategories(){
//ajax for all categories
let ajaxMealCategories = new XMLHttpRequest();
ajaxMealCategories.open("GET", "https://nutriplan-api.vercel.app/api/meals/categories");
ajaxMealCategories.send();
ajaxMealCategories.responseType = "json";

ajaxMealCategories.addEventListener("load", function () {
  console.log(ajaxMealCategories.response);
  let mealsCategoriesList = ajaxMealCategories.response.results;
  console.log(mealsCategoriesList);
  var box = "";
  for (let i = 0; i < mealsCategoriesList.length; i++) {
    box += 
    `            
    <div  onclick="getMeal('${mealsCategoriesList[i].name}','')"
            class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="Beef"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <button"> 
                  <h3 class="text-sm font-bold text-gray-900">${mealsCategoriesList[i].name}</h3>
                </button>
              </div>
            </div>
`;
  }
  categoriesGrid.innerHTML = box;
});


}
/* search meals end  */



/* <==================== search products start ========================> */
function getProducts(product=""){
  let ajaxProducts=new XMLHttpRequest();
  ajaxProducts.open("GET",`https://nutriplan-api.vercel.app/api/products/search?q=${product}&page=1&limit=24`);
  ajaxProducts.send();
  ajaxProducts.responseType='json';
  ajaxProducts.addEventListener("load",()=>{
  console.log(ajaxProducts.response.results);
  let productsList = ajaxProducts.response.results;
  console.log(productsList.length)
  updateRecipesCount(productsList.length);
  var box = ``;
  for (let i = 0; i < productsList.length; i++) {
  box += `
              <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src=${productsList[i].image}
                    alt=${productsList[i].name}
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${productsList[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${productsList[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${productsList[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    P${productsList[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${productsList[i].nutrients.calories}/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${productsList[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${productsList[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${productsList[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${productsList[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
      `;
  }
  productsGrid.innerHTML=box;

  })   
}

function searchProduct(product){
  getProducts(product.value);
}

function getProductsByBarCode(barcode)
{
  
  let ajaxProducts=new XMLHttpRequest();
  console.log(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`)
  ajaxProducts.open("GET",`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);
  ajaxProducts.send();
  ajaxProducts.responseType='json';
  ajaxProducts.addEventListener("load",()=>{
  console.log("load happened ");  
  console.log(ajaxProducts.response.result);
  let productReturned=ajaxProducts.response.result;
  console.log("rsult should be before this ");  

  productsGrid.innerHTML=`

              <div

                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"

                data-barcode="7613034626844"

              >

                <div

                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"

                >

                  <img

                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"

                    src=${productReturned.image}

                    alt=${productReturned.name}

                    loading="lazy"

                  />



                  <!-- Nutri-Score Badge -->

                  <div

                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"

                  >

                    Nutri-Score ${productReturned.nutritionGrade}

                  </div>



                  <!-- NOVA Badge -->

                  <div

                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"

                    title="NOVA 2"

                  >

                    ${productReturned.novaGroup}

                  </div>

                </div>



                <div class="p-4">

                  <p

                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"

                  >

                    ${productReturned.brand}

                  </p>

                  <h3

                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"

                  >

                    ${productReturned.name}

                  </h3>



                  <div

                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"

                  >

                    <span

                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span

                    >

                    <span

                      ><i class="fa-solid fa-fire mr-1"></i>${productReturned.nutrients.calories}/100g</span

                    >

                  </div>



                  <!-- Mini Nutrition -->

                  <div class="grid grid-cols-4 gap-1 text-center">

                    <div class="bg-emerald-50 rounded p-1.5">

                      <p class="text-xs font-bold text-emerald-700">${productReturned.nutrients.protein}</p>

                      <p class="text-[10px] text-gray-500">Protein</p>

                    </div>

                    <div class="bg-blue-50 rounded p-1.5">

                      <p class="text-xs font-bold text-blue-700">${productReturned.nutrients.carbs}</p>

                      <p class="text-[10px] text-gray-500">Carbs</p>

                    </div>

                    <div class="bg-purple-50 rounded p-1.5">

                      <p class="text-xs font-bold text-purple-700">${productReturned.nutrients.fat}</p>

                      <p class="text-[10px] text-gray-500">Fat</p>

                    </div>

                    <div class="bg-orange-50 rounded p-1.5">

                      <p class="text-xs font-bold text-orange-700">${productReturned.nutrients.sugar}</p>

                      <p class="text-[10px] text-gray-500">Sugar</p>

                    </div>

                  </div>

                </div>

              </div>

      `;

  })

}

function searchProductByBarCode(barcode){

  getProductsByBarCode(barcode.value);
}

/*function filterByNutritionGrade(button) {
  console.log(button.getAttribute("data-grade")); // "a"
}*/

function filterByNutritionGrade(grade)
{

  console.log(grade.getAttribute("data-grade"));
  let ajaxProducts=new XMLHttpRequest();
  ajaxProducts.open("GET",`https://nutriplan-api.vercel.app/api/products/search?q=""&page=1&limit=100`);
  ajaxProducts.send();
  ajaxProducts.responseType='json';
  ajaxProducts.addEventListener("load",()=>{
  console.log("Response:"+ JSON.stringify(ajaxProducts.response.results));
  let productsList = ajaxProducts.response.results;
  console.log(productsList.length)
  updateRecipesCount(productsList.length);
  var box = ``;
  for (let i = 0; i < productsList.length; i++) {
    if(productsList[i].nutritionGrade==grade.getAttribute("data-grade"))
  box += `
              <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src=${productsList[i].image}
                    alt=${productsList[i].name}
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${productsList[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${productsList[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${productsList[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${productsList[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${productsList[i].nutrients.calories}/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${productsList[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${productsList[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${productsList[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${productsList[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
      `;
  }
  productsGrid.innerHTML=box;

  })   

}

/*<==================== search products end ========================>*/



getAllCategories();
getMeal();
getAllAreas();
