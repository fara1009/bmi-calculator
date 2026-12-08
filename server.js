const express = require('express');
const path = require('path');
const { isPositiveNumber, calculateBmi, getCategory } = require('./bmi');
const { renderResult, renderError } = require('./views');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// GET / — страница с формой
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /calculate-bmi — валидация, расчёт и вывод результата
app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
    return res
      .status(400)
      .send(renderError('Вес и рост должны быть положительными числами.'));
  }

  const bmi = calculateBmi(weight, height);
  const category = getCategory(bmi);

  res.send(renderResult(bmi, category));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});