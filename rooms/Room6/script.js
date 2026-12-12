const form = document.querySelector("#lock");
const feedback = document.querySelector("#feedback");

// Замініть відповідь разом із загадкою в index.html.
const correctAnswer = "12";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = form.elements.answer.value.trim().toLowerCase();
  feedback.textContent = answer === correctAnswer
    ? "Правильно! Двері відчинено."
    : "Спробуйте ще раз. Запитання про 28-й день місяця.";
});
