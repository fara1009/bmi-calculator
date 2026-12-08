# BMI Calculator

A simple BMI calculator built with Node.js and Express.

## Features
- GET `/` — form for entering weight (kg) and height (cm)
- POST `/calculate-bmi` — calculates BMI and shows the category
- Server-side validation of input
- Color-coded result (underweight, normal, overweight, obese)

## Run
1. `npm install`
2. `npm start`
3. Open http://localhost:3000

## Project structure
- `server.js` — Express server and routes
- `bmi.js` — BMI calculation and validation logic
- `views.js` — HTML rendering
- `public/` — static files (form page and CSS)