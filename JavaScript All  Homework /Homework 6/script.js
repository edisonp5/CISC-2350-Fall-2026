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

console.log(capsToFront("NewYork"));
document.getElementById("result").textContent = capsToFront("NewYork");
