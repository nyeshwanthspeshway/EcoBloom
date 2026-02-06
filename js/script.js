// SIGN UP
document.getElementById("signupForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let msg = document.getElementById("passwordMsg");

    // PASSWORD MISMATCH CHECK
    if (password !== confirmPassword) {
        msg.style.color = "red";
        msg.textContent = " Passwords do not match";
        return;
    }

    // SUCCESS
    msg.style.color = "green";
    msg.textContent = "Signup successful! Redirecting to login...";

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    // REDIRECT AFTER 2 SECONDS
    setTimeout(function() {
        window.location.href = "login.html";
    }, 2000);

    this.reset();
});

// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email === storedEmail && password === storedPassword) {
        alert("Login Successful!");
        this.reset();
    } else {
        alert("Invalid Login Details");
    }
});

// CONTACT
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let msg = document.getElementById("contactMsg");
    msg.style.color = "green";
    msg.textContent = "✅ Thank you for contacting EcoBloom! We will get back to you soon.";

    this.reset();
});

