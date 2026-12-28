document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    const password = document.getElementById("password");

    const confirmPassword = document.getElementById("confirmPassword");

    const togglePassword = document.getElementById("togglePassword");

    const message = document.getElementById("signupMessage");


    // SHOW / HIDE PASSWORD

    togglePassword.addEventListener("click", function () {

        if (password.type === "password") {

            password.type = "text";

            confirmPassword.type = "text";

            togglePassword.textContent = "Hide";

        } else {

            password.type = "password";

            confirmPassword.type = "password";

            togglePassword.textContent = "Show";

        }

    });


    // SIGNUP FORM

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const employeeId = document.getElementById("employeeId").value.trim();

        const role = document.getElementById("role").value;

        const terms = document.getElementById("terms").checked;


        // PASSWORD MATCH VALIDATION

        if (password.value !== confirmPassword.value) {

            message.style.color = "red";

            message.textContent = "Passwords do not match!";

            return;

        }


        // TERMS VALIDATION

        if (!terms) {

            message.style.color = "red";

            message.textContent = "Please accept the Terms and Conditions.";

            return;

        }


        // SUCCESS MESSAGE

        message.style.color = "#2563eb";

        message.textContent =
            "Registration form submitted! Backend integration is pending.";

        console.log({

            fullname,
            email,
            phone,
            employeeId,
            role

        });

    });

});