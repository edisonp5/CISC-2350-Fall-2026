function reverseString(sentence) {
    let words = sentence.split(" ");
    words.reverse();
    return words.join(" ");
}

console.log(reverseString("I love New York"));
document.getElementById("result").textContent = reverseString("I love New York");
