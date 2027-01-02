const codeInput = document.getElementById("code");
const output = document.getElementById("output");

const API_URL = "https://techpro-ai-backend.thilakram3214.workers.dev/";

async function askAI(task) {
    const code = codeInput.value.trim();

    if (!code) {
        output.textContent = "Please enter your code or question first.";
        return;
    }

    output.textContent = "TechPro AI is thinking...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: task + "\n\n" + code
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        output.textContent = data.answer || "No answer received.";

    } catch (error) {
        output.textContent =
            "Connection error: " + error.message;
    }
}

function generateCode() {
    askAI("Generate code for this request:");
}

function explainCode() {
    askAI("Explain this code clearly, step by step:");
}

function findBugs() {
    askAI("Find bugs in this code and suggest corrections:");
}

function clearCode() {
function fixCode() {
    askAI(
        "Fix the errors in this code. Return the complete corrected code and explain what you fixed:"
    );
}   
    codeInput.value = "";
    output.textContent = "Welcome to TechPro AI!";
}
