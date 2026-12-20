function reverseString(sentence) {
    let words = sentence.split(" ");
    words.reverse();
    return words.join(" ");
}

function reverseSentence() {
    let sentence = document.getElementById("sentence").value.trim();
    let result = document.getElementById("result");
    if (sentence === "") {
        result.textContent = "Enter a sentence.";
        return;
    }
    result.textContent = "Result: " + reverseString(sentence);
}
