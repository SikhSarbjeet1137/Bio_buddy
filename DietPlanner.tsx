import React, { useState } from 'react';
import { Calculator, Apple, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface DietPlannerProps {
  darkMode: boolean;
}

interface DietPlan {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  meals: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    snacks: string[];
  };
}

const DietPlanner: React.FC<DietPlannerProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: 'male',
    goal: 'maintenance',
    activityLevel: 'moderate',
  });
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null);
  const [showPlan, setShowPlan] = useState(false);

  const calculateDietPlan = (e: React.FormEvent) => {
    e.preventDefault();
    
    const height = parseFloat(formData.height);
    const weight = parseFloat(formData.weight);
    const age = parseInt(formData.age);
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (formData.gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Activity level multipliers
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };
    
    const maintenanceCalories = bmr * activityMultipliers[formData.activityLevel as keyof typeof activityMultipliers];
    
    // Adjust calories based on goal
    let targetCalories;
    switch (formData.goal) {
      case 'weight_loss':
        targetCalories = maintenanceCalories - 500; // 500 calorie deficit
        break;
      case 'weight_gain':
        targetCalories = maintenanceCalories + 500; // 500 calorie surplus
        break;
      default:
        targetCalories = maintenanceCalories;
    }
    
    // Calculate macronutrients (40% carbs, 30% protein, 30% fat)
    const protein = Math.round((targetCalories * 0.3) / 4); // 4 calories per gram
    const carbs = Math.round((targetCalories * 0.4) / 4); // 4 calories per gram
    const fats = Math.round((targetCalories * 0.3) / 9); // 9 calories per gram
    
    // Generate meal plan based on goal
    const mealPlans = {
      weight_loss: {
        breakfast: [
          'Oatmeal with berries and almonds',
          'Greek yogurt with honey',
          'Green tea',
        ],
        lunch: [
          'Grilled chicken salad with olive oil dressing',
          'Quinoa with vegetables',
          'Lemon water',
        ],
        dinner: [
          'Baked fish with steamed broccoli',
          'Brown rice (1/2 cup)',
          'Mixed green salad',
        ],
        snacks: [
          'Apple with almond butter',
          'Carrot sticks with hummus',
          'Herbal tea',
        ],
      },
      weight_gain: {
        breakfast: [
          'Banana protein smoothie with oats',
          'Whole grain toast with avocado',
          'Whole milk',
        ],
        lunch: [
          'Chicken and rice bowl with vegetables',
          'Sweet potato',
          'Fruit juice',
        ],
        dinner: [
          'Grilled salmon with quinoa',
          'Roasted vegetables with olive oil',
          'Whole grain bread',
        ],
        snacks: [
          'Nuts and dried fruits',
          'Protein shake',
          'Whole grain crackers with cheese',
        ],
      },
      maintenance: {
        breakfast: [
          'Scrambled eggs with whole grain toast',
          'Fresh fruit salad',
          'Green tea or coffee',
        ],
        lunch: [
          'Grilled chicken with brown rice',
          'Steamed vegetables',
          'Water or herbal tea',
        ],
        dinner: [
          'Baked fish with sweet potato',
          'Mixed vegetables',
          'Quinoa',
        ],
        snacks: [
          'Greek yogurt with berries',
          'Handful of nuts',
          'Herbal tea',
        ],
      },
    };
    
    const plan: DietPlan = {
      calories: Math.round(targetCalories),
      protein,
      carbs,
      fats,
      meals: mealPlans[formData.goal as keyof typeof mealPlans],
    };
    
    setDietPlan(plan);
    setShowPlan(true);
  };

  const getGoalIcon = (goal: string) => {
    switch (goal) {
      case 'weight_loss':
        return <TrendingDown className="h-5 w-5 text-red-500" />;
      case 'weight_gain':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      default:
        return <Minus className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <section id="diet" className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Personalized Diet Planner
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Get a customized meal plan based on your goals and preferences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className={`rounded-2xl p-6 ${
            darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-xl">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Your Information
              </h3>
            </div>

            <form onSubmit={calculateDietPlan} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="170"
                    required
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="70"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Age
                  </label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="25"
                    required
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Gender
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Goal
                </label>
                <select
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                >
                  <option value="weight_loss">Weight Loss</option>
                  <option value="weight_gain">Weight Gain</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Activity Level
                </label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                >
                  <option value="sedentary">Sedentary (little/no exercise)</option>
                  <option value="light">Light (light exercise 1-3 days/week)</option>
                  <option value="moderate">Moderate (moderate exercise 3-5 days/week)</option>
                  <option value="active">Active (hard exercise 6-7 days/week)</option>
                  <option value="very_active">Very Active (very hard exercise, physical job)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Apple className="h-5 w-5" />
                <span>Generate Diet Plan</span>
              </button>
            </form>
          </div>

          {/* Diet Plan Display */}
          {showPlan && dietPlan && (
            <div className={`rounded-2xl p-6 ${
              darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'
            } shadow-xl`}>
              <div className="flex items-center space-x-3 mb-6">
                {getGoalIcon(formData.goal)}
                <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Your Personalized Diet Plan
                </h3>
              </div>

              {/* Macronutrients */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="text-2xl font-bold text-blue-500">{dietPlan.calories}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Calories/day</div>
                </div>
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="text-2xl font-bold text-green-500">{dietPlan.protein}g</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Protein</div>
                </div>
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="text-2xl font-bold text-orange-500">{dietPlan.carbs}g</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Carbs</div>
                </div>
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="text-2xl font-bold text-purple-500">{dietPlan.fats}g</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Fats</div>
                </div>
              </div>

              {/* Meal Plan */}
              <div className="space-y-4">
                {Object.entries(dietPlan.meals).map(([mealType, foods]) => (
                  <div key={mealType} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                    <h4 className={`font-semibold mb-2 capitalize ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {mealType}
                    </h4>
                    <ul className={`space-y-1 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {foods.map((food, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-500 mt-1">•</span>
                          <span>{food}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className={`mt-6 p-4 rounded-lg ${darkMode ? 'bg-blue-900/30' : 'bg-blue-50'} border border-blue-200`}>
                <p className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                  <strong>Note:</strong> This is a general guideline. Please consult with a nutritionist or healthcare provider for personalized advice.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DietPlanner;