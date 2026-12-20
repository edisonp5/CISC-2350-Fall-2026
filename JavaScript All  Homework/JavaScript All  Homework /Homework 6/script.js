function capsToFront(word) {
    let capitals = "";
    let other = "";
    for (let i = 0; i < word.length; i++) {
        if (/[A-Z]/.test(word[i])) {
            capitals += word[i];
        } else {
            other += word[i];
        }
    }
    return capitals + other;
}

function moveCapitals() {
    let word = document.getElementById("word").value;
    let result = document.getElementById("result");
    if (word === "") {
        result.textContent = "Enter a word.";
        return;
    }
    result.textContent = "Result: " + capsToFront(word);
}
