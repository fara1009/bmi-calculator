const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

function renderPage(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <main class="container">
        ${content}
        <a href="/">&larr; Back to calculator</a>
      </main>
    </body>
    </html>
  `;
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight); // kg
  const height = parseFloat(req.body.height); // cm

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(
      renderPage('Error', `
        <h1>Invalid input</h1>
        <div class="result error">
          <p>Weight and height must be positive numbers.</p>
        </div>
      `)
    );
  }

  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);

  let category;
  let cssClass;

  if (bmi < 18.5) {
    category = 'Underweight';
    cssClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    cssClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    cssClass = 'overweight';
  } else {
    category = 'Obese';
    cssClass = 'obese';
  }

  res.send(
    renderPage('BMI Result', `
      <h1>Your Result</h1>
      <div class="result ${cssClass}">
        <p class="bmi-value">BMI: ${bmi.toFixed(1)}</p>
        <p class="bmi-category">${category}</p>
      </div>
    `)
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});