// TECHPRO AI CODER

function showCode() {
    const code = document.getElementById("code").value;
    const output = document.getElementById("output");

    if (code.trim() === "") {
        output.textContent = "Please enter your code first!";
        return;
    }

    output.textContent =
        "TECHPRO AI CODER\n\n" +
        "Code received successfully!\n\n" +
        "Your submitted code:\n\n" + code;
}

function clearCode() {
    document.getElementById("code").value = "";

    document.getElementById("output").textContent =
        "Welcome to TechPro AI!\nYour output will appear here.";
}

function explainCode() {
    const code = document.getElementById("code").value;
    const output = document.getElementById("output");

    if (code.trim() === "") {
        output.textContent = "Please enter code to explain.";
        return;
    }

    output.textContent =
        "TechPro AI: Code explanation feature\n\n" +
        "AI connection is coming soon!\n\n" +
        "Your code:\n" + code;
}
