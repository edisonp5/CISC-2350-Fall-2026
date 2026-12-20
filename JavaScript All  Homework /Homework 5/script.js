function numOfDigits(number) {
    return Math.abs(number).toString().length;
}

function countDigits() {
    let number = document.getElementById("number").value;
    let result = document.getElementById("result");
    if (number === "" || !Number.isSafeInteger(Number(number))) {
        result.textContent = "Enter a valid whole number.";
        return;
    }
    result.textContent = "Number of digits: " + numOfDigits(Number(number));
}
