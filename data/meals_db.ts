export interface Ingredient {
    name: string;
    weight: number; // in grams
    calPer100g?: number;
}

export interface Meal {
    id: string;
    name: string;
    calories: number;
    macros: { p: number; c: number; f: number }; // Protein, Carbs, Fats
    priceTier: 1 | 2 | 3; // 1: Cheap, 2: Moderate, 3: Expensive
    tags: string[]; // 'diabetic_safe', 'kidney_safe', 'high_protein', 'quick_prep', 'economic', 'low_sugar'
    image: string;
    frequencyScore: number; // 0-100, Habitual Priority
    standardServingGrams: number;
    hasBreadRisk: boolean;
    unitType: 'piece' | 'serving' | 'bowl' | 'plate';
    defaultCalPerUnit: number;
    ingredients?: Ingredient[];
}

export const ALGERIAN_MEALS: Meal[] = [
    {
        id: 'chorba_frik',
        name: 'Chorba Frik (No Meat)',
        calories: 180,
        macros: { p: 8, c: 25, f: 5 },
        priceTier: 1,
        tags: ['diabetic_safe', 'economic', 'low_sugar'],
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2070&auto=format&fit=crop',
        frequencyScore: 85,
        standardServingGrams: 250,
        hasBreadRisk: true,
        unitType: 'serving',
        defaultCalPerUnit: 300
    },
    {
        id: 'omelette_fromage',
        name: 'Omelette w/ Cheese',
        calories: 340,
        macros: { p: 18, c: 2, f: 28 },
        priceTier: 1,
        tags: ['quick_prep', 'economic', 'low_sugar', 'high_protein', 'diabetic_safe'],
        image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?q=80&w=1996&auto=format&fit=crop',
        frequencyScore: 90,
        standardServingGrams: 150,
        hasBreadRisk: true,
        unitType: 'serving',
        defaultCalPerUnit: 340
    },
    {
        id: 'grilled_sardines',
        name: 'Grilled Sardines (Plate)',
        calories: 320,
        macros: { p: 35, c: 0, f: 18 },
        priceTier: 1,
        tags: ['high_protein', 'diabetic_safe', 'economic', 'kidney_safe', 'low_sugar'],
        image: 'https://images.unsplash.com/photo-1534768393847-8a6027a050f2?q=80&w=1964&auto=format&fit=crop',
        frequencyScore: 88,
        standardServingGrams: 200,
        hasBreadRisk: true, // Often eaten with bread
        unitType: 'serving',
        defaultCalPerUnit: 320
    },
    {
        id: 'loubia',
        name: 'Loubia (White Beans)',
        calories: 290,
        macros: { p: 18, c: 45, f: 6 },
        priceTier: 1,
        tags: ['high_protein', 'economic', 'diabetic_safe'], // Beans are good for diabetes usually, high fiber
        image: 'https://images.unsplash.com/photo-1629853335503-4c5409156627?q=80&w=1974&auto=format&fit=crop',
        frequencyScore: 60,
        standardServingGrams: 300,
        hasBreadRisk: true,
        unitType: 'serving',
        defaultCalPerUnit: 290
    },
    {
        id: 'bourak_meat',
        name: 'Bourak (Fried - Meat)',
        calories: 450,
        macros: { p: 15, c: 30, f: 32 },
        priceTier: 2,
        tags: ['quick_prep'], // Not diabetic safe (fried)
        image: 'https://images.unsplash.com/photo-1560155016-bd4879ae8f21?q=80&w=1964&auto=format&fit=crop',
        frequencyScore: 40,
        standardServingGrams: 100, // Usually 2-3 pieces
        hasBreadRisk: false,
        unitType: 'piece',
        defaultCalPerUnit: 180
    },
    {
        id: 'escalope_grille',
        name: 'Escalope Grillé (Chicken)',
        calories: 220,
        macros: { p: 40, c: 0, f: 5 },
        priceTier: 2,
        tags: ['high_protein', 'kidney_safe', 'diabetic_safe', 'quick_prep', 'low_sugar'],
        image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=1889&auto=format&fit=crop',
        frequencyScore: 70,
        standardServingGrams: 150,
        hasBreadRisk: true, // Usually sandwich or with plate
        unitType: 'serving',
        defaultCalPerUnit: 220
    },
    {
        id: 'masfouf',
        name: 'Masfouf (Peas & Couscous)',
        calories: 380,
        macros: { p: 10, c: 75, f: 5 },
        priceTier: 1,
        tags: ['quick_prep', 'economic'],
        image: 'https://images.unsplash.com/photo-1590741609384-ad0c71a39d43?q=80&w=2070&auto=format&fit=crop',
        frequencyScore: 75,
        standardServingGrams: 250,
        hasBreadRisk: false, // Already couscous
        unitType: 'serving',
        defaultCalPerUnit: 380
    },
    {
        id: 'homemade_pizza',
        name: 'Homemade Pizza (Carré)',
        calories: 300,
        macros: { p: 12, c: 40, f: 10 },
        priceTier: 1,
        tags: ['economic'],
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop',
        frequencyScore: 50,
        standardServingGrams: 200,
        hasBreadRisk: false,
        unitType: 'piece',
        defaultCalPerUnit: 250
    }
];
