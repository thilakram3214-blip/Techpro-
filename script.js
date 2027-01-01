// TECHPRO AI CODER
// ==================================
// TECHPRO AI CODER
// ==================================

const codeInput = document.getElementById("code");
const output = document.getElementById("output");

// RUN / PREVIEW CODE
function showCode() {
    const code = codeInput.value;

    if (!code.trim()) {
        output.textContent = "Please enter your code first!";
        return;
    }

    output.textContent =
        "TECHPRO AI CODER\n\n" +
        "Code received successfully!\n\n" +
        code;
}

// CLEAR CODE
function clearCode() {
    codeInput.value = "";
    output.textContent = "Welcome to TechPro AI!\nYour output will appear here.";
}

// EXPLAIN CODE
function explainCode() {
    const code = codeInput.value;

    if (!code.trim()) {
        output.textContent = "Please enter code to explain.";
        return;
    }

    output.textContent =
        "TECHPRO AI CODE EXPLANATION\n\n" +
        "Your code:\n\n" + code +
        "\n\nAI explanation service will be connected soon.";
}

// FIND BUGS
function findBugs() {
    const code = codeInput.value;

    if (!code.trim()) {
        output.textContent = "Please enter code first.";
        return;
    }

    output.textContent =
        "TECHPRO AI BUG DETECTOR\n\n" +
        "Code submitted for analysis.\n\n" +
        "Real AI bug detection will be connected soon.";
}

// GENERATE CODE
function generateCode() {
    const code = codeInput.value;

    if (!code.trim()) {
        output.textContent = "Please describe what code you want to generate.";
        return;
    }

    output.textContent =
        "TECHPRO AI CODE GENERATOR\n\n" +
        "Your request:\n" + code +
        "\n\nAI code generation service will be connected soon.";
}

// WELCOME MESSAGE
console.log("Welcome to TechPro AI Coder!");
console.log("Developed by TechPro AI Technologies");
