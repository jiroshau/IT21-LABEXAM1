function getVal(id) {
    return document.getElementById(id).value.trim();
}

function showError(message) {
    const box = document.getElementById("error-box");
    box.textContent = message;
    box.classList.add("visible");
}

function clearError() {
    const box = document.getElementById("error-box");
    box.textContent = "";
    box.classList.remove("visible");
}

function validateInputs() {
    const fullName = getVal("fullname");
    const yearLevel = getVal("yearlevel");
    const course = getVal("course");
    const keyRaw = getVal("keynumber");

    if (!fullName) {
        showError("Full Name cannot be empty.");
        return { valid: false };
    }

    if (!yearLevel) {
        showError("Year Level cannot be empty.");
        return { valid: false };
    }

    if (!course) {
        showError("Course cannot be empty.");
        return { valid: false };
    }

    if (keyRaw === "") {
        showError("Key (N) cannot be empty.");
        return { valid: false };
    }

    const n = parseInt(keyRaw);

    if (isNaN(n) || n < 1 || n > 25) {
        showError("Key must be between 1 and 25.");
        return { valid: false };
    }

    const plaintext = `${fullName} | ${yearLevel} | ${course}`;

    return {
        valid: true,
        plaintext,
        n
    };
}

function shiftChar(code, shift) {
    return String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
}

function caesarCipher(text, n, mode) {
    const shift = mode === "encrypt" ? n : -n;

    return text.toUpperCase().split("").map(char => {
        const code = char.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            return shiftChar(code, shift);
        }

        return char;
    }).join("");
}

function doEncrypt() {
    clearError();

    const result = validateInputs();

    if (!result.valid) return;

    document.getElementById("plaintextOutput").value =
        result.plaintext.toUpperCase();

    document.getElementById("outputCipher").value =
        caesarCipher(result.plaintext, result.n, "encrypt");
}

function doDecrypt() {
    clearError();

    const result = validateInputs();

    if (!result.valid) return;

    document.getElementById("plaintextOutput").value =
        result.plaintext.toUpperCase();

    document.getElementById("outputCipher").value =
        caesarCipher(result.plaintext, result.n, "decrypt");
}

function doClear() {
    clearError();

    document.getElementById("fullname").value = "";
    document.getElementById("yearlevel").value = "";
    document.getElementById("course").value = "";
    document.getElementById("keynumber").value = "3";

    document.getElementById("plaintextOutput").value = "";
    document.getElementById("outputCipher").value = "";
}