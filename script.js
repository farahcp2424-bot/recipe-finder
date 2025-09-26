const recipes = {
  Italian: [
    {
      name: "Pizza",
      time: 30,
      ingredients: "Dough, Tomato sauce, Cheese, Olive oil, Basil",
      image: "https://images.unsplash.com/photo-1603074440514-b74c1b51f0e0?auto=format&fit=crop&w=800&q=80",
      recipe: "Pizza is one of the most beloved Italian dishes worldwide. It originated in Naples and has become a global favorite. The dough is prepared with yeast, flour, water, and salt, then topped with tomato sauce, mozzarella cheese, and fresh basil leaves. The pizza is baked at a high temperature to achieve a crispy crust and melted cheese. Variations include adding toppings like pepperoni, mushrooms, or olives. The key to a great pizza lies in the quality of ingredients and the baking technique. For best results, use fresh mozzarella, homemade tomato sauce, and a pizza stone or baking steel. Let the dough rest for a few hours to develop flavor and elasticity."
    },
    {
      name: "Pasta",
      time: 25,
      ingredients: "Pasta, Olive oil, Garlic, Parmesan, Tomato sauce",
      image: "https://images.unsplash.com/photo-1604908177527-058440d4a918?auto=format&fit=crop&w=800&q=80",
      recipe: "Pasta is a quintessential Italian comfort food. It comes in various shapes and sizes, each suited to different sauces. For a simple yet flavorful dish, spaghetti is sautéed in olive oil with minced garlic, then tossed with tomato sauce and topped with grated Parmesan cheese. The dish is seasoned with salt, pepper, and fresh herbs like basil or oregano. Pasta can be paired with a variety of sauces, including pesto, Alfredo, or marinara, depending on personal preference. Cooking the pasta al dente ensures a pleasant texture and allows the sauce to coat it evenly."
    }
  ],
  Indian: [
    {
      name: "Biryani",
      time: 60,
      ingredients: "Rice, Chicken, Spices, Onions, Yogurt",
      image: "https://images.unsplash.com/photo-1617196034853-1c17a0b1f2a2?auto=format&fit=crop&w=800&q=80",
      recipe: "Biryani is a fragrant, layered Indian dish made with basmati rice, marinated chicken, and a blend of aromatic spices like saffron, cardamom, and cinnamon. The chicken is cooked with yogurt and spices, then layered with partially cooked rice and slow-cooked to allow the flavors to meld. The dish is garnished with fried onions, boiled eggs, and fresh coriander leaves. Biryani is often served with raita (yogurt sauce) or a boiled egg on the side. Preparing biryani requires careful timing of rice and meat cooking to ensure perfect texture and flavor balance."
    },
    {
      name: "Butter Chicken",
      time: 50,
      ingredients: "Chicken, Butter, Cream, Tomato puree, Spices",
      image: "https://images.unsplash.com/photo-1604908177527-058440d4a918?auto=format&fit=crop&w=800&q=80",
      recipe: "Butter chicken, also known as Murgh Makhani, is a rich and creamy North Indian curry. The chicken is marinated in yogurt and spices, then cooked in a tomato-based gravy enriched with butter and cream. The dish is flavored with garam masala, cumin, and coriander, and is typically served with naan bread or steamed rice. The creamy texture and mildly spiced flavor make butter chicken a popular choice among curry enthusiasts. Slow cooking allows the flavors to meld together, creating a smooth and aromatic sauce."
    }
  ],
  Chinese: [
    {
      name: "Fried Rice",
      time: 20,
      ingredients: "Rice, Vegetables, Soy sauce, Egg, Spring onions",
      image: "https://images.unsplash.com/photo-1608036645833-9f9a7b6091a0?auto=format&fit=crop&w=800&q=80",
      recipe: "Chinese fried rice is a quick and flavorful dish made with leftover rice, mixed vegetables, and scrambled eggs. The rice is stir-fried in a hot wok with oil, then seasoned with soy sauce and garnished with chopped spring onions. Additional ingredients like cooked chicken, shrimp, or pork can be added for extra protein. The key to great fried rice is using cold, day-old rice to prevent it from becoming mushy during cooking. The technique of tossing ingredients quickly over high heat ensures even flavor distribution."
    },
    {
      name: "Noodles",
      time: 15,
      ingredients: "Noodles, Vegetables, Soy sauce, Chicken or Tofu",
      image: "https://images.unsplash.com/photo-1608036645833-9f9a7b6091a0?auto=format&fit=crop&w=800&q=80",
      recipe: "Chinese noodles are a versatile dish that can be customized with various vegetables and proteins. The noodles are boiled until tender, then stir-fried with sliced vegetables like bell peppers, carrots, and mushrooms. Soy sauce, garlic, and ginger are added for flavor, and the dish is topped with cooked chicken or tofu. Noodles can be served hot or cold, and are often enjoyed with a side of chili sauce for added heat. The secret is high heat and fast stir-frying to keep vegetables crisp and noodles firm."
    }
  ],
  Arabic: [
    {
      name: "Shawarma",
      time: 40,
      ingredients: "Chicken, Pita bread, Garlic sauce, Vegetables, Spices",
      image: "https://images.unsplash.com/photo-1598133894001-129a6ed4b0e2?auto=format&fit=crop&w=800&q=80",
      recipe: "Shawarma is a popular Middle Eastern street food made with marinated meat, typically chicken, that is cooked on a vertical rotisserie. The meat is seasoned with a blend of spices like cumin, paprika, and turmeric, then shaved off and served in pita bread with garlic sauce, pickled vegetables, and fresh herbs. Shawarma is often enjoyed as a quick and flavorful meal, and can be customized with various toppings and sauces. Proper marination ensures juicy, tender meat."
    },
    {
      name: "Hummus",
      time: 15,
      ingredients: "Chickpeas, Tahini, Lemon, Olive oil, Garlic",
      image: "https://images.unsplash.com/photo-1606788075763-0aa9c245ad68?auto=format&fit=crop&w=800&q=80",
      recipe: "Hummus is a creamy dip made from blended chickpeas, tahini (sesame paste), lemon juice, olive oil, and garlic. The ingredients are pureed until smooth, then seasoned with salt and garnished with olive oil and paprika. Hummus is commonly served with pita bread, fresh vegetables, or as part of a mezze platter. It's a nutritious and versatile dish that can be enjoyed as a snack or appetizer."
    }
  ]
};

// Functions
function showCuisines() {
  const container = document.getElementById("cuisineList");
  container.innerHTML = "<h2>Available Cuisines</h2>";
  Object.keys(recipes).forEach(cuisine => {
    const btn = document.createElement("button");
    btn.innerText = cuisine;
    btn.onclick = () => showDishes(cuisine);
    container.appendChild(btn);
  });
}

function showDishes(cuisine) {
  const container = document.getElementById("dishList");
  container.innerHTML = "<h2>" + cuisine + " Dishes</h2>";
  recipes[cuisine].forEach((dish, i) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<img src="${dish.image}" alt="${dish.name}">
                     <div><b>${dish.name}</b> (⏱ ${dish.time} mins)<br>
                     <button onclick="showRecipe('${cuisine}', ${i})">View Recipe</button></div>`;
    container.appendChild(div);
  });
}

function showRecipe(cuisine, i) {
  const dish = recipes[cuisine][i];
  const container = document.getElementById("recipeDetail");
  container.innerHTML = `<h2>${dish.name}</h2>
                         <img src="${dish.image}" alt="${dish.name}">
                         <p><b>Time:</b> ${dish.time} mins</p>
                         <p><b>Ingredients:</b> ${dish.ingredients}</p>
                         <p><b>Recipe:</b> ${dish.recipe}</p>`;
}
