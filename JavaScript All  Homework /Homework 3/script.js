function calculate(operator) {
    let first = document.getElementById("first").value;
    let second = document.getElementById("second").value;
    let result;
    if (first === "" || second === "") {
        document.getElementById("result").textContent = "Enter both numbers.";
        return;
    }
    first = Number(first);
    second = Number(second);
    if (operator === "+") { result = first + second; }
    else if (operator === "-") { result = first - second; }
    else if (operator === "*") { result = first * second; }
    else if (operator === "/") {
        if (second === 0) { result = "Cannot divide by zero"; }
        else { result = first / second; }
    }
    document.getElementById("result").textContent = "Result: " + result;
}
