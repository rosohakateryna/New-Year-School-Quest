const form = document.querySelector("#lock");
const feedback = document.querySelector("#feedback");
const nextRoom = document.querySelector("#next-room");

// Замініть відповідь разом із загадкою в index.html.
const correctAnswer = "12";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = form.elements.answer.value.trim().toLowerCase();
  const isCorrect = answer === correctAnswer;
  nextRoom.hidden = !isCorrect;
  feedback.textContent = isCorrect
    ? "Правильно! Двері відчинено."
    : "Спробуйте ще раз. Запитання про 28-й день місяця.";
});
