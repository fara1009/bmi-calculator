// Сборка HTML-страниц

function renderPage(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <main class="container">
        ${content}
        <a href="/">← Назад к форме</a>
      </main>
    </body>
    </html>
  `;
}

function renderResult(bmi, category) {
  return renderPage('BMI Result', `
    <h1>Ваш результат</h1>
    <div class="result ${category.cssClass}">
      <p class="bmi-value">BMI: ${bmi.toFixed(1)}</p>
      <p class="bmi-category">${category.name}</p>
    </div>
  `);
}

function renderError(message) {
  return renderPage('Ошибка', `
    <h1>Ошибка ввода</h1>
    <div class="result error">
      <p>${message}</p>
    </div>
  `);
}

module.exports = { renderResult, renderError };