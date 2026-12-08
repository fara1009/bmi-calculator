// Логика расчёта BMI (не зависит от Express)

// Проверяет, что значение это конечное положительное число
function isPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

// Считает BMI: вес в кг, рост в см
function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

// Определяет категорию по значению BMI
function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', cssClass: 'underweight' };
  if (bmi < 25)   return { name: 'Normal weight', cssClass: 'normal' };
  if (bmi < 30)   return { name: 'Overweight', cssClass: 'overweight' };
  return { name: 'Obese', cssClass: 'obese' };
}

module.exports = { isPositiveNumber, calculateBmi, getCategory };