
// SIP A TEA
// Tea, Dessert & Yo-yo Cards

const selections = {
  tea: "",
  dessert: "",
  topic: ""
};

// Find all choice buttons
const teaButtons = document.querySelectorAll(".tea-choice");
const dessertButtons = document.querySelectorAll(".dessert-choice");
const topicButtons = document.querySelectorAll(".topic-choice");

const continueBtn = document.getElementById("continueBtn");
const selectionMessage = document.getElementById("selectionMessage");

// Select one item from a group
function selectItem(buttons, key, button) {

  buttons.forEach(item => {
    item.classList.remove("selected");
  });

  button.classList.add("selected");

  selections[key] = button.dataset.choice || button.dataset.topic;

  updateMessage();
}

// Tea selection
teaButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectItem(teaButtons, "tea", button);
  });
});

// Dessert selection
dessertButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectItem(dessertButtons, "dessert", button);
  });
});

// Topic selection
topicButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectItem(topicButtons, "topic", button);
  });
});

// Update selection message
function updateMessage() {

  const { tea, dessert, topic } = selections;

  if (!tea || !dessert || !topic) {

    const missing = [];

    if (!tea) missing.push("tea");
    if (!dessert) missing.push("dessert");
    if (!topic) missing.push("card theme");

    selectionMessage.textContent =
      "Please choose your " + missing.join(", ") + ".";

    return;
  }

  selectionMessage.textContent =
    "Your choice: " + tea + " · " + dessert +
    " · " + topic + ".";
}

// Continue button
continueBtn.addEventListener("click", () => {

  if (!selections.tea ||
      !selections.dessert ||
      !selections.topic) {

    selectionMessage.textContent =
      "A little more choosing before your card.";

    return;
  }

  // Temporary message until card section is added
  selectionMessage.textContent =
    "Your little moment is ready. Yo-yo cards are coming soon.";

});

