document.getElementById("registerBtn").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent form submission

    // Get the values from the inputs
    const formData = {
        email: document.getElementById("emailInput").value.trim(),
        password: document.getElementById("passwordInput").value.trim(),
        confirmPassword: document.getElementById("confirmPasswordInput").value.trim(),
        dob: document.getElementById("dobInput").value.trim(),
        username: document.getElementById("usernameInput").value.trim(),
        country: document.getElementById("countryInput").value.trim(),
        city: document.getElementById("cityInput").value.trim(),
        phone: document.getElementById("phoneInput").value.trim(),
    };

    // Clear previous error messages
    document.querySelectorAll(".error-message").forEach((span) => {
        span.textContent = "";
    });

    // Validation rules
    const validations = {
        email: {
            isValid: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email),
            errorMessage: "გთხოვთ შეიყვანოთ სწორი ელ.ფოსტა.",
            errorId: "emailError",
        },
        password: {
            isValid: formData.password.length >= 8,
            errorMessage: "პაროლი უნდა იყოს მინიმუმ 8 სიმბოლო.",
            errorId: "passwordError",
        },
        confirmPassword: {
            isValid: formData.password === formData.confirmPassword,
            errorMessage: "პაროლები არ ემთხვევა.",
            errorId: "confirmPasswordError",
        },
        dob: {
            isValid: formData.dob !== "",
            errorMessage: "დაბადების თარიღი სავალდებულოა.",
            errorId: "dobError",
        },
        username: {
            isValid: formData.username.length >= 3,
            errorMessage: "მომხმარებლის სახელი უნდა იყოს მინიმუმ 3 სიმბოლო.",
            errorId: "usernameError",
        },
        country: {
            isValid: formData.country !== "",
            errorMessage: "ქვეყანა სავალდებულოა.",
            errorId: "countryError",
        },
        city: {
            isValid: formData.city !== "",
            errorMessage: "ქალაქი სავალდებულოა.",
            errorId: "cityError",
        },
        phone: {
            isValid: /^[0-9]{9,15}$/.test(formData.phone),
            errorMessage: "ტელეფონის ნომერი უნდა შეიცავდეს მხოლოდ ციფრებს (9-15 ციფრი).",
            errorId: "phoneError",
        },
    };

    // Perform validation and display error messages
    let isFormValid = true;

    for (const key in validations) {
        const { isValid, errorMessage, errorId } = validations[key];
        if (!isValid) {
            document.getElementById(errorId).textContent = errorMessage;
            isFormValid = false;
        }
    }

    // If all validations pass
    if (isFormValid) {
        alert("რეგისტრაცია წარმატებით დასრულდა!");
        console.log("Form Data Submitted:", formData);
    }
});

// Password strength checker
document.getElementById("passwordInput").addEventListener("input", function () {
    const password = this.value;
    const strengthText = document.getElementById("passwordStrength");

    // Define strength criteria
    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    // Determine password strength
    let strength = "Weak";
    let color = "red";

    if (password.length >= 8 && hasLowercase && hasUppercase && hasNumbers && hasSpecialChars) {
        strength = "Very Strong";
        color = "green";
    } else if (password.length >= 8 && hasLowercase && hasUppercase && hasNumbers) {
        strength = "Strong";
        color = "limegreen";
    } else if (password.length >= 6 && hasLowercase && (hasUppercase || hasNumbers)) {
        strength = "Moderate";
        color = "orange";
    }

    // Update password strength display
    strengthText.textContent = `Strength: ${strength}`;
    strengthText.style.color = color;
});
