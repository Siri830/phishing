function answer(correct) {
    const result = document.getElementById("result");

    if (correct) {
        result.innerHTML = "✅ Correct! Never share passwords through email.";
    } else {
        result.innerHTML = "❌ Wrong! Passwords should never be shared.";
    }
}