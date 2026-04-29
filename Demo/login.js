// ================= FIX LOGIN PAGE JS =================
// Add ONLY this login section at the BOTTOM of Script.js
// Your current code breaks because login elements may not exist on every page

document.addEventListener("DOMContentLoaded", function () {

    // LOGIN PAGE ELEMENTS
    const loginForm = document.getElementById("loginForm");
    const emailField = document.getElementById("email");
    const passwordField = document.getElementById("password");
    const msg = document.getElementById("msg");
    const togglePassword = document.getElementById("togglePassword");

    // STOP if not on login page
    if (!loginForm || !emailField || !passwordField || !msg) {
        return;
    }

    // ================= LOGIN SUBMIT =================
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let email = emailField.value.trim();
        let password = passwordField.value.trim();

        // EMPTY CHECK
        if (email === "" || password === "") {
            msg.innerText = "Please fill all fields";
            msg.style.color = "red";
            alert("Please fill all fields");
            return;
        }

        // SUCCESS
        msg.innerText = "Login Successful!";
        msg.style.color = "green";
        alert("Login Successful!");

        // OPTIONAL RESET
        // loginForm.reset();
    });

    // ================= PASSWORD TOGGLE =================
    if (togglePassword) {
        togglePassword.addEventListener("click", function () {

            if (passwordField.type === "password") {
                passwordField.type = "text";
                this.innerHTML = '<i class="fa fa-eye-slash"></i>';
            } else {
                passwordField.type = "password";
                this.innerHTML = '<i class="fa fa-eye"></i>';
            }

        });
    }

});