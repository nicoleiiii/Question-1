/**
 * Function to calculate the user's current age based on their birth year.
 * @param {number} birthYear - The year the user was born (e.g., 2001).
 * @returns {number} The calculated age.
 */
function calculateAge(birthYear) {
    // Get the current year
    const currentYear = new Date().getFullYear();
    
    // Ensure the year is valid (not in the future, and is a positive number)
    if (birthYear > currentYear || birthYear <= 0 || isNaN(birthYear)) {
        return -1; // Indicate an invalid age
    }

    return currentYear - birthYear;
}

/**
 * Function to reverse the user's full name, handling edge cases like
 * non-alphabetic characters and multiple spaces by cleaning the input first.
 * @param {string} fullName - The user's full name (e.g., "Jericho Diaz").
 * @returns {string} The reversed name (e.g., "zaiD ohcireJ").
 */
function reverseName(fullName) {
    // 1. Convert to string and trim leading/trailing spaces
    let cleanName = String(fullName).trim();

    // 2. Handle non-alphabetic and non-space characters:
    // This regex replaces any character that is NOT (a-z, A-Z, or a space) with an empty string.
    cleanName = cleanName.replace(/[^a-zA-Z\s]/g, '');

    // 3. Handle multiple spaces: 
    // This regex replaces one or more spaces with a single space, then trims again.
    cleanName = cleanName.replace(/\s+/g, ' ').trim();

    // 4. Reverse the entire string: split into characters, reverse the array, and join back.
    const reversedName = cleanName.split('').reverse().join('');

    return reversedName;
}

/**
 * The main function called by the button click in index.html.
 * It reads the input, performs calculations, and displays the formatted result.
 */
function processInput() {
    // 1. Get the raw input values from the HTML document
    const fullNameInput = document.getElementById('fullName').value;
    const birthYearInput = document.getElementById('birthYear').value;
    const outputElement = document.getElementById('resultOutput');

    // 2. Validate essential input
    if (!fullNameInput || !birthYearInput) {
        outputElement.textContent = 'Please enter both your full name and your birth year.';
        return;
    }

    // 3. Calculate Age and check for invalid age
    const age = calculateAge(Number(birthYearInput));
    if (age === -1) {
        outputElement.textContent = 'Error: Please enter a valid birth year (a positive year, not in the future).';
        return;
    }

    // 4. Get the reversed name
    const reversed = reverseName(fullNameInput);

    // 5. Create the formatted output string
    // Note: We use the original, untrimmed input (fullNameInput) to match the expected output format.
    const resultString = `Your name is ${fullNameInput.trim()} and its reversed version is ${reversed}. Your age is ${age} years old.`;

    // 6. Display the result
    outputElement.innerHTML = resultString;
}