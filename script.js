// Get Relevant Elements
const buttons = document.querySelectorAll("button");
const bottomResultElement = document.querySelector("#calculator_result_bottom");
const topResultElement = document.querySelector("#calculator_result_top");

const operation = {
  leftOperand: undefined,
  operator: undefined,
  rightOperand: undefined,
  result: undefined,
};

// Button click effect
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener(
    "mousedown",
    () => (buttons[i].style.opacity = 0.6),
  );
  buttons[i].addEventListener("mouseup", () => (buttons[i].style.opacity = 1));
  buttons[i].addEventListener("click", (event) => handleEvents(event));
}

document.addEventListener("keydown", (event) => handleEvents(event));

function handleEvents(event) {
  const allowedKeys = [
    "Backspace",
    "Escape",
    "Clear",
    "Enter",
    ".",
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "/",
    "=",
    "*",
    "-",
    "+",
  ];
  let eventKey = "";

  if (event.type === "click") {
    if (event.target.textContent.toUpperCase() === "CLEAR") {
      handleClearButton();
      return;
    } else if (event.target.textContent.toUpperCase() === "DELETE") {
      handleDeleteButton();
      return;
    } else {
      eventKey = event.target.textContent;
    }
  } else if (event.type === "keydown") {
    if (event.key === "Escape" || event.key === "Clear") {
      handleClearButton();
      return;
    }
    if (event.key === "Backspace") {
      handleDeleteButton();
      return;
    } else if (allowedKeys.includes(event.key)) {
      eventKey = event.key;
      if (eventKey === "*") {
        eventKey = "×";
      } else if (eventKey === "/") {
        eventKey = "÷";
      } else if (eventKey === "Enter") {
        eventKey = "=";
      }
    }
  }

  if (
    eventKey === "÷" ||
    eventKey === "-" ||
    eventKey === "×" ||
    eventKey === "+" ||
    eventKey === "="
  ) {
    handleOperatorButton(eventKey);
  } else {
    handleNumButton(eventKey);
  }
}

function handleClearButton() {
  topResultElement.textContent = "";
  bottomResultElement.textContent = "";
  resetOperation();
}

function handleDeleteButton() {
  if (bottomResultElement.textContent) {
    bottomResultElement.textContent = bottomResultElement.textContent.substring(
      0,
      bottomResultElement.textContent.length - 1,
    );
    // Update operation object
    if (operation.operator === undefined) {
      operation.leftOperand = Number(
        bottomResultElement.textContent.replace(/\s+/g, ""),
      );
    } else {
      operation.rightOperand = Number(
        bottomResultElement.textContent.replace(/\s+/g, ""),
      );
    }
  }
}

function handleOperatorButton(eventKey) {
  if (eventKey === "=") {
    if (
      operation.leftOperand != undefined &&
      operation.operator != undefined &&
      operation.rightOperand != undefined
    ) {
      topResultElement.textContent =
        topResultElement.textContent +
        "\u00A0" +
        bottomResultElement.textContent +
        "\u00A0" +
        "=";
      bottomResultElement.textContent = calculate();
      resetOperation();
      return;
    }
  } else {
    if (
      operation.operator === undefined &&
      operation.leftOperand != undefined
    ) {
      topResultElement.textContent =
        bottomResultElement.textContent + "\u00A0" + eventKey;
      operation.operator = eventKey;
    } else if (operation.result != undefined) {
      topResultElement.textContent = operation.result + "\u00A0" + eventKey;
      operation.leftOperand = operation.result;
      operation.operator = eventKey;
    }
  }
}
function handleNumButton(eventKey) {
  // Handle decimal button
  if (eventKey == ".") {
    if (bottomResultElement.textContent.replace(/\s+/g, "").indexOf(".") >= 0) {
      // Ignore event
      return;
    } else if (
      bottomResultElement.textContent.replace(/\s+/g, "").length === 0
    ) {
      bottomResultElement.textContent = bottomResultElement.textContent + "0";
    }
  }

  if (operation.operator === undefined) {
    bottomResultElement.textContent =
      bottomResultElement.textContent + eventKey;
    operation.leftOperand = Number(
      bottomResultElement.textContent.replace(/\s+/g, ""),
    );
  } else if (
    operation.operator != undefined &&
    operation.rightOperand === undefined
  ) {
    bottomResultElement.textContent =  eventKey;
    operation.rightOperand = Number(
      bottomResultElement.textContent.replace(/\s+/g, ""),
    );
  } else if (
    operation.operator != undefined &&
    operation.rightOperand != undefined
  ) {
    bottomResultElement.textContent =
      bottomResultElement.textContent +  eventKey;
    operation.rightOperand = Number(
      bottomResultElement.textContent.replace(/\s+/g, ""),
    );
  }
}

function calculate() {
  let result = undefined;
  if (operation.operator === "÷") {
    result = operation.result =
      Math.ceil((operation.leftOperand / operation.rightOperand) * 100) / 100;
  } else if (operation.operator === "-") {
    result = operation.result =
      Math.ceil((operation.leftOperand - operation.rightOperand) * 100) / 100;
  } else if (operation.operator === "×") {
    result = operation.result =
      Math.ceil(operation.leftOperand * operation.rightOperand * 100) / 100;
  } else if (operation.operator === "+") {
    result = operation.result =
      Math.ceil((operation.leftOperand + operation.rightOperand) * 100) / 100;
  }

  return result;
}

function resetOperation() {
  operation.leftOperand = undefined;
  operation.operator = undefined;
  operation.rightOperand = undefined;
}
