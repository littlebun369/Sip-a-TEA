// SIP A TEA
// Simple Yo-yo Card Selection

let selectedTopic = "";

const topicButtons = document.querySelectorAll(".topic-choice");
const continueBtn = document.getElementById("continueBtn");
const selectionMessage = document.getElementById("selectionMessage");

topicButtons.forEach(button => {
  button.addEventListener("click", () => {

    topicButtons.forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedTopic = button.dataset.topic;

    selectionMessage.textContent =
      "Your little moment is almost ready.";
  });
});

continueBtn.addEventListener("click", () => {

  if (!selectedTopic) {
    selectionMessage.textContent =
      "Please choose a card theme first.";
    return;
  }

  selectionMessage.textContent =
    "Your little Yo-yo Card is coming soon.";
});

