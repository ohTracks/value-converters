
// Variables
const timeInput1 = document.getElementById("timeInput1");
const timeMeasure1 = document.getElementById("timeMeasure1");
const timeMeasure2 = document.getElementById("timeMeasure2");
const timeResult = document.getElementById("timeInput2");

// Event listeners
timeInput1.addEventListener("input", convertTime);
timeMeasure1.addEventListener("change", convertTime);
timeMeasure2.addEventListener("change", convertTime);

// Convert to seconds
function convertToSeconds(firstValue, from) {
    let secondsResult;

    if (from === "Milliseconds") {
        secondsResult = firstValue / 1000;
    } else if (from === "Minutes") {
        secondsResult = firstValue * 60;
    } else if (from === "Hours") {
        secondsResult = firstValue * 3600;
    } else if (from === "Days") {
        secondsResult = firstValue * 86400;
    } else if (from === "Weeks") {
        secondsResult = firstValue * 604800;
    } else {
        secondsResult = firstValue;
    }

    return secondsResult;
}

// main time conversion (base unity = seconds)
function convertTime() {
    const firstValue = Number(timeInput1.value);
    const from = timeMeasure1.value;
    const to = timeMeasure2.value;

    // reseta result caso valor nulo
    if (timeInput1.value.trim() === "") {
        timeResult.textContent = "Result: ";
        return;
    }


     

    timeResult.textContent = `Result: ${result}`;

    console.log(firstValue, from, to);
    console.log(result);
}

