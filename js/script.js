const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", function() {

        const destination = document.getElementById("destination").value;
        const checkin = document.getElementById("checkin").value;
        const checkout = document.getElementById("checkout").value;
        const guests = document.getElementById("guests").value;

        if (destination.trim() === "" || checkin === "" || checkout === "" || guests === "") {
            alert("Please fill in all the fields");
        }

    });
}

// Download App Button

const downloadBtn = document.getElementById("downloadBtn");

if (downloadBtn) {
    downloadBtn.addEventListener("click", function() {
        alert("Mobile app is not available yet!");
    });
}


// ........................ SIGN-IN PAGE ......................

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword && password) {
    togglePassword.addEventListener("click", function() {
        if (password.type === "password") {
            password.type = "text";
        } else {
            password.type = "password";
        }
    });
}

// Checking Empty field

const signInForm = document.getElementById("signInForm");

if (signInForm) {
    signInForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;

        if (email.trim() === "" || password.value === "") {
            alert("Please enter your email and password");
        }

        else {
             alert("Sign-in service is not available yet");
        }
        
    });
}