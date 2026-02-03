// GetElementById
const result = document.getElementById("result");

// Function 1 - Calculator/Calculation
function calculate(value) {
  const calculatedValue = eval(value || null);
  if (isNaN(calculatedValue)) {
    result.value = "Can't divide 0 with 0";
    setTimeout(() => {
        result.value = "";
    }, 1300);
  } else {
    result.value = calculatedValue;
  }
}

// Function 2 - Value Input Receiver
function liveScreen(enteredValue) {
  if (!result.value) {
    result.value = "";
  }
  result.value += enteredValue;
}

document.addEventListener("keydown", keyboardInputHandler);

// Function 3 - Keyboard Input Handler
function keyboardInputHandler(e) {
  e.preventDefault();

  if (e.key === "0") {
    result.value += "0";
  } else if (e.key === "1") {
    result.value += "1";
  } else if (e.key === "2") {
    result.value += "2";
  } else if (e.key === "3") {
    result.value += "3";
  } else if (e.key === "4") {
    result.value += "4";
  } else if (e.key === "5") {
    result.value += "5";
  } else if (e.key === "6") {
    result.value += "6";
  } else if (e.key === "7") {
    result.value += "7";
  } else if (e.key === "7") {
    result.value += "7";
  } else if (e.key === "8") {
    result.value += "8";
  } else if (e.key === "9") {
    result.value += "9";
  }
  

  if (e.key === "+") {
    result.value += "+";
  } else if (e.key === "-") {
    result.value += "-";
  } else if (e.key === "*") {
    result.value += "*";
  } else if (e.key === "/") {
    result.value += "/";
  }

  if (e.key === ".") {
    result.value += ".";
  }

  if (e.key === "Enter") {
    calculate(result.value);
  }

  if (e.key === "Backspace") {
    const resultInput = result.value;
    result.value = resultInput.substring(0, result.value.length - 1);
  }
}