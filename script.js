const calculatorDisplay = document.getElementById("calculatorDisplay");

function appendValue(value) {
    calculatorDisplay.value += value;
}

function clearDisplay() {
    calculatorDisplay.value = "";
}

function calculateResult() {
    try {
        calculatorDisplay.value = eval(calculatorDisplay.value);
    } catch {
        calculatorDisplay.value = "Error";
    }
}

// Optional: Change page background color every 5 seconds
function changeBackgroundColor() {
    const colors = [
        "#EEF2FF",
        "#ECFDF5",
        "#FEF3C7",
        "#FDF2F8",
        "#E0F2FE"
    ];

    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
}

setInterval(changeBackgroundColor, 5000);