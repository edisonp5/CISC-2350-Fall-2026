function numOfDigits(number) {
    return Math.abs(number).toString().length;
}

console.log(numOfDigits(10000));
document.getElementById("result").textContent = numOfDigits(10000);
