function checkAnswer(answer) {
  const result = document.getElementById("quiz-result");
  if (answer === "correct") {
    result.textContent = "✅ Correct! Allah commanded Prophet Nūh (AS).";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Try again!";
    result.style.color = "red";
  }
}