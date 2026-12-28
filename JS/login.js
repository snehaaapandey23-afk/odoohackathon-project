document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.querySelector("form");
    const roleSelect = document.getElementById("role");

    // Show/Hide Password
    const passwordInput = document.querySelector('input[type="password"]');
    const toggleButton = document.querySelector(".toggle-password");

    if (toggleButton && passwordInput) {
        toggleButton.addEventListener("click", function () {
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                toggleButton.textContent = "Hide";
            } else {
                passwordInput.type = "password";
                toggleButton.textContent = "Show";
            }
        });
    }

    // Login Form
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const role = roleSelect.value;

        if (!role) {
            alert("Please select your role!");
            return;
        }

        if (role === "employee") {
            window.location.href = "employee/dashboard.html";
        }

        else if (role === "admin") {
            window.location.href = "admin/dashboard.html";
        }

    });

});