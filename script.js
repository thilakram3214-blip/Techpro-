"use strict";

// TechPro AI Backend
const API_URL =
   "https://techpro-ai-backend.thilakram3214.workers.dev/"; 

// Page elements
const codeInput = document.getElementById("code");
const output = document.getElementById("output");
const statusText = document.getElementById("status");
const targetLanguage = document.getElementById("targetLanguage");

const taskButtons = document.querySelectorAll("[data-task]");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");

let isProcessing = false;


// Instructions for the 12 AI features
const tasks = {

    chat:
        "Act as TechPro AI, a helpful and knowledgeable AI coding assistant. Answer the user's question clearly. If code is requested, provide complete working code.",

    generate:
        "Generate complete, correct, readable code for the user's request. Include necessary imports and instructions. Do not provide incomplete snippets.",

    explain:
        "Explain the supplied code step by step in simple language. Describe what each important section does.",

    bugs:
        "Carefully inspect the supplied code. Find bugs, errors, security problems and logical mistakes. Explain each problem and show how to correct it.",

    fix:
        "Find and fix errors in the supplied code. Return the complete corrected code, not just a small snippet. Explain the important changes.",

    refactor:
        "Refactor the supplied code to improve its structure, readability and maintainability without changing its intended functionality. Return the complete refactored code.",

    tests:
        "Create useful unit tests for the supplied code. Include normal cases, edge cases and error cases. Explain how to run the tests.",

    comments:
        "Add clear and useful comments to the supplied code. Preserve its functionality and return the complete commented code.",

    convert:
        "Convert the supplied code into the selected programming language. Preserve its intended functionality and return complete code.",

    bigO:
        "Analyze the time complexity and space complexity of the supplied code. Explain the Big-O notation step by step and identify possible improvements.",

    review:
        "Perform a professional code review. Check readability, correctness, maintainability, performance and security. List problems and recommendations.",

    optimize:
        "Optimize the supplied code for performance, memory usage and readability while preserving its intended behavior. Return the complete optimized code."
};


// Send a request to TechPro AI
async function askAI(taskName) {

    if (isProcessing) {
        return;
    }

    const userInput = codeInput.value.trim();

    if (!userInput) {
        statusText.textContent =
            "Please enter your question or code first.";

        codeInput.focus();
        return;
    }

    const instruction = tasks[taskName];

    if (!instruction) {
        statusText.textContent = "Unknown AI feature.";
        return;
    }

    let finalMessage = instruction;

    if (taskName === "convert") {
        finalMessage +=
            "\n\nTarget programming language: " +
            targetLanguage.value;
    }

    finalMessage +=
        "\n\nUser's question or code:\n" + userInput;

    isProcessing = true;

    taskButtons.forEach(button => {
        button.disabled = true;
    });

    statusText.textContent = "TechPro AI is thinking...";

    output.textContent =
        "Please wait. TechPro AI is processing your request...";

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: finalMessage
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "The AI request failed."
            );
        }

        if (!data.answer) {
            throw new Error(
                "The backend did not return an AI answer."
            );
        }

        output.textContent = data.answer;
       // Send bug reports and code reviews to Zapier
if (["bugs", "fix", "review"].includes(taskName)) {
    fetch("https://hooks.zapier.com/hooks/catch/29972093/4izlags/", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            task: taskName,
            user_input: userInput,
            ai_response: data.answer,
            page_url: window.location.href
        })
    }).catch(error => {
        console.error("Zapier notification failed:", error);
    });
}

        statusText.textContent =
            "TechPro AI completed your request.";

    } catch (error) {

        console.error("TechPro AI Error:", error);

        output.textContent =
            "Sorry, TechPro AI could not complete your request.\n\n" +
            "Error: " + error.message +
            "\n\nPlease check your internet connection and backend configuration.";

        statusText.textContent =
            "Request failed.";

    } finally {

        isProcessing = false;

        taskButtons.forEach(button => {
            button.disabled = false;
        });

    }
}


// Connect all 12 buttons
taskButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedTask = this.dataset.task;

        askAI(selectedTask);

    });

});


// Clear the workspace
clearButton.addEventListener("click", function () {

    if (isProcessing) {
        return;
    }

    codeInput.value = "";

    output.textContent =
        "Welcome to TechPro AI Coder!\n\nEnter a coding question or paste your code.";

    statusText.textContent =
        "Workspace cleared.";

});


// Copy AI response
copyButton.addEventListener("click", async function () {

    const answer = output.textContent;

    try {

        await navigator.clipboard.writeText(answer);

        statusText.textContent =
            "AI response copied successfully.";

    } catch (error) {

        statusText.textContent =
            "Unable to copy. Please select and copy the response manually.";

    }

});
