// Login function
function login(username, password) {

    // Check username: exactly 6 letters
    const usernameCheck = /^[A-Za-z]{6}$/;

    if (!usernameCheck.test(username)) {
        console.log("Invalid username. It must contain exactly 6 letters.");
        return false;
    }

    // Check password contains SWUSTCST
    if (!password.includes("SWUSTCST")) {
        console.log("Invalid password. It must contain 'SWUSTCST'.");
        return false;
    }

    console.log("Login successful!");
    return true;
}


// Function to check Pythagorean numbers
function checkPythagorean(a, b, c) {

    if (a*a + b*b === c*c || 
        a*a + c*c === b*b || 
        b*b + c*c === a*a) {

        console.log("The numbers are Pythagorean.");
    } else {
        console.log("The numbers are NOT Pythagorean.");
    }
}


// Example usage
let username = prompt("Enter username (6 letters):");
let password = prompt("Enter password:");

if (login(username, password)) {

    let num1 = parseInt(prompt("Enter first number:"));
    let num2 = parseInt(prompt("Enter second number:"));
    let num3 = parseInt(prompt("Enter third number:"));

    checkPythagorean(num1, num2, num3);
}