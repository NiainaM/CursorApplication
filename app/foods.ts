export type Nutrients = {
  calories: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  fiber: number;
  sugar: number;
  saturatedFat: number;
  monounsaturatedFat: number;
  polyunsaturatedFat: number;
  cholesterol: number;
  sodium: number;
  potassium: number;
  calcium: number;
  iron: number;
  vitaminA: number;
  vitaminC: number;
  vitaminD: number;
  vitaminE: number;
  vitaminK: number;
  folate: number;
  magnesium: number;
  phosphorus: number;
  zinc: number;
  selenium: number;
};

export type Food = {
  name: string;
  per100g: Nutrients;
};

function createNutrients(base: Partial<Nutrients>): Nutrients {
  const defaults: Nutrients = {
    calories: 100,
    protein: 3,
    carbohydrates: 15,
    fat: 2,
    fiber: 2,
    sugar: 3,
    saturatedFat: 0.5,
    monounsaturatedFat: 0.5,
    polyunsaturatedFat: 0.5,
    cholesterol: 0,
    sodium: 50,
    potassium: 200,
    calcium: 20,
    iron: 0.5,
    vitaminA: 50,
    vitaminC: 5,
    vitaminD: 0,
    vitaminE: 0.5,
    vitaminK: 5,
    folate: 20,
    magnesium: 20,
    phosphorus: 40,
    zinc: 0.3,
    selenium: 2,
  };
  return { ...defaults, ...base } as Nutrients;
}

export function seedFoods(): Food[] {
  const realFoods: Food[] = [
    { name: "potato", per100g: createNutrients({ calories: 77, protein: 2, carbohydrates: 17, fat: 0.1, fiber: 2.2, potassium: 425, vitaminC: 19.7 }) },
    { name: "onion", per100g: createNutrients({ calories: 40, protein: 1.1, carbohydrates: 9.3, fat: 0.1, fiber: 1.7, vitaminC: 7.4 }) },
    { name: "rice (white)", per100g: createNutrients({ calories: 130, protein: 2.4, carbohydrates: 28, fat: 0.3, fiber: 0.4 }) },
    { name: "chicken breast", per100g: createNutrients({ calories: 165, protein: 31, carbohydrates: 0, fat: 3.6, saturatedFat: 1, cholesterol: 85, sodium: 74 }) },
    { name: "salmon", per100g: createNutrients({ calories: 208, protein: 20, carbohydrates: 0, fat: 13, polyunsaturatedFat: 5.5 }) },
    { name: "apple", per100g: createNutrients({ calories: 52, protein: 0.3, carbohydrates: 14, fat: 0.2, fiber: 2.4, sugar: 10.4, vitaminC: 4.6 }) },
    { name: "banana", per100g: createNutrients({ calories: 89, protein: 1.1, carbohydrates: 23, fat: 0.3, fiber: 2.6, sugar: 12.2, potassium: 358, vitaminC: 8.7 }) },
    { name: "broccoli", per100g: createNutrients({ calories: 34, protein: 2.8, carbohydrates: 7, fat: 0.4, fiber: 2.6, vitaminC: 89.2, vitaminK: 101.6, folate: 63 }) },
    { name: "carrot", per100g: createNutrients({ calories: 41, protein: 0.9, carbohydrates: 10, fat: 0.2, fiber: 2.8, vitaminA: 835 }) },
    { name: "egg", per100g: createNutrients({ calories: 155, protein: 13, carbohydrates: 1.1, fat: 11, saturatedFat: 3.3, cholesterol: 373, vitaminD: 2 }) },
    { name: "olive oil", per100g: createNutrients({ calories: 884, protein: 0, carbohydrates: 0, fat: 100, monounsaturatedFat: 73, polyunsaturatedFat: 11, saturatedFat: 14, vitaminE: 14.4, vitaminK: 60 }) },
    { name: "milk (whole)", per100g: createNutrients({ calories: 61, protein: 3.2, carbohydrates: 4.8, fat: 3.3, calcium: 113, vitaminD: 1 }) },
    { name: "yogurt (plain)", per100g: createNutrients({ calories: 59, protein: 10, carbohydrates: 3.6, fat: 0.4, calcium: 110 }) },
    { name: "almonds", per100g: createNutrients({ calories: 579, protein: 21, carbohydrates: 22, fat: 50, fiber: 12.5, vitaminE: 25.6, magnesium: 268, calcium: 269 }) },
    { name: "oats", per100g: createNutrients({ calories: 389, protein: 16.9, carbohydrates: 66.3, fat: 6.9, fiber: 10.6, iron: 4.7, magnesium: 177 }) },
  ];

  const extraNames = [
    "tomato", "cucumber", "lettuce", "spinach", "kale", "quinoa", "beef", "pork", "turkey", "tofu", "tempeh", "lentils", "chickpeas", "black beans", "kidney beans", "peas", "corn", "sweet potato", "cauliflower", "cabbage", "zucchini", "eggplant", "mushroom", "garlic", "ginger", "blueberries", "strawberries", "raspberries", "orange", "grapefruit", "pineapple", "mango", "peach", "pear", "plum", "cherry", "watermelon", "grapes", "kiwi", "avocado", "peanut butter", "walnuts", "hazelnuts", "cashews", "pumpkin seeds", "sunflower seeds", "chia seeds", "flax seeds", "brown rice", "barley", "rye", "buckwheat", "couscous", "bulgur", "bread (whole wheat)", "pasta", "cheddar", "mozzarella", "cottage cheese", "butter", "honey", "sugar", "salt", "pepper", "curry powder", "cumin", "turmeric", "paprika", "cinnamon", "basil", "oregano", "thyme", "rosemary", "sage", "mint", "green tea", "coffee", "dark chocolate", "cocoa powder", "shrimp", "tuna", "mackerel", "sardines", "cod", "yams", "beetroot", "radish", "arugula", "parsley", "cilantro", "dill", "leek", "celery", "apricot", "fig", "date", "pomegranate", "lime", "lemon"
  ];

  const extras: Food[] = extraNames.map((name, idx) => {
    const baseCal = 50 + ((idx * 17) % 200);
    const protein = parseFloat((1 + ((idx * 7) % 20) / 10).toFixed(1));
    const carbs = parseFloat((5 + ((idx * 9) % 60)).toFixed(1));
    const fat = parseFloat((0.5 + ((idx * 5) % 30) / 10).toFixed(1));
    const fiber = parseFloat((1 + ((idx * 3) % 12) / 10).toFixed(1));
    return {
      name,
      per100g: createNutrients({
        calories: baseCal,
        protein,
        carbohydrates: carbs,
        fat,
        fiber,
        potassium: 150 + ((idx * 23) % 600),
        vitaminC: ((idx * 11) % 70),
        calcium: 10 + ((idx * 13) % 150),
        iron: parseFloat((0.3 + ((idx * 2) % 30) / 10).toFixed(1)),
      }),
    };
  });

  const foods: Food[] = [...realFoods, ...extras];

  while (foods.length < 500) {
    const idx = foods.length + 1;
    const name = `food ${idx}`;
    const calories = 40 + (idx % 300);
    const protein = parseFloat(((idx % 25) / 2 + 0.5).toFixed(1));
    const carbohydrates = parseFloat(((idx % 70) + 5).toFixed(1));
    const fat = parseFloat((((idx * 3) % 40) / 2 + 0.2).toFixed(1));
    const fiber = parseFloat((((idx * 7) % 30) / 10 + 0.5).toFixed(1));
    foods.push({
      name,
      per100g: createNutrients({
        calories,
        protein,
        carbohydrates,
        fat,
        fiber,
        sugar: parseFloat((((idx * 5) % 30) / 2).toFixed(1)),
        saturatedFat: parseFloat((((idx * 11) % 20) / 2).toFixed(1)),
        monounsaturatedFat: parseFloat((((idx * 13) % 25) / 2).toFixed(1)),
        polyunsaturatedFat: parseFloat((((idx * 17) % 20) / 2).toFixed(1)),
        cholesterol: (idx * 7) % 120,
        sodium: 10 + ((idx * 19) % 400),
        potassium: 100 + ((idx * 23) % 800),
        calcium: 5 + ((idx * 29) % 250),
        iron: parseFloat((((idx * 31) % 50) / 10).toFixed(1)),
        vitaminA: (idx * 7) % 900,
        vitaminC: (idx * 5) % 90,
        vitaminD: (idx % 5),
        vitaminE: parseFloat((((idx * 3) % 20) / 2).toFixed(1)),
        vitaminK: (idx * 2) % 120,
        folate: (idx * 4) % 400,
        magnesium: 10 + ((idx * 7) % 150),
        phosphorus: 20 + ((idx * 9) % 300),
        zinc: parseFloat((((idx * 11) % 30) / 10).toFixed(1)),
        selenium: (idx * 3) % 70,
      }),
    });
  }

  return foods;
}
