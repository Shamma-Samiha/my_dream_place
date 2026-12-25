// Hamburger Menu

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("navbarNav");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", function() {

        const isOpen = menu.classList.toggle("show");

        menuBtn.setAttribute("aria-expanded", isOpen);

    });
}



// Search bar
const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", function() {

        const destination = document.getElementById("destination").value;
        const checkin = document.getElementById("checkin").value;
        const checkout = document.getElementById("checkout").value;
        const guests = document.getElementById("guests").value;

        if (destination.trim() === "" || checkin === "" || checkout === "" || guests === "") {
            alert("Please fill in all the fields");
        } else {
        window.location.href = "search-page.html";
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


// Registration Page

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;

        if (email.trim() === "") {
            alert("Please enter your email address");
        } 
        
        else {
            window.location.href = "create_password.html";
        }
    });
}



// Create Password Page

const createPasswordForm = document.getElementById("createPasswordForm");

if (createPasswordForm) {
    createPasswordForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (newPassword === "" || confirmPassword === "") {
            alert("Please fill in all the fields");
        } 
        
        else if (newPassword !== confirmPassword) {
            alert("Passwords do not match");
        } 
        
        else {
            alert("Validation successful");
        }
    });
}

const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

const toggleNewPassword = document.getElementById("toggleNewPassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

if (toggleNewPassword) {
    toggleNewPassword.addEventListener("click", function() {
        if (newPassword.type === "password") {
            newPassword.type = "text";
        } else {
            newPassword.type = "password";
        }
    });
}

if (toggleConfirmPassword) {
    toggleConfirmPassword.addEventListener("click", function() {
        if (confirmPassword.type === "password") {
            confirmPassword.type = "text";
        } else {
            confirmPassword.type = "password";
        }
    });
}








// Forgot Password Page

const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;

        if (email.trim() === "") {
            alert("Please enter your email address");
        } 
        else {
            sessionStorage.setItem("resetEmail", email);
            window.location.href = "check-inbox.html";
        }
    });
}





// Check Inbox Page

const resetEmail = document.getElementById("resetEmail");

if (resetEmail) {
    const email = sessionStorage.getItem("resetEmail");

    if (email) {
        resetEmail.textContent = email;
    }
}






// Mobile Filter

const searchResults = document.querySelector(".search-results-section");

const openFilters = document.getElementById("openFilters");
const closeFilters = document.getElementById("closeFilters");
const applyFilters = document.getElementById("applyFilters");

if (searchResults) {

    openFilters.addEventListener("click", function() {
        searchResults.classList.add("filters-open");
    });

    closeFilters.addEventListener("click", function() {
        searchResults.classList.remove("filters-open");
    });

    applyFilters.addEventListener("click", function() {
        searchResults.classList.remove("filters-open");
        openFilters.focus();
    });

}