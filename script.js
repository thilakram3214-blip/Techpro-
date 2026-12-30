<script src="script.js"></script>
function showCode() {
    const code = document.getElementById("code").value;
    const output = document.getElementById("output");

    output.textContent = "Code received successfully!\n\n" + code;
}

function clearCode() {
    document.getElementById("code").value = "";
    document.getElementById("output").textContent =
        "Your output will appear here.";
}
