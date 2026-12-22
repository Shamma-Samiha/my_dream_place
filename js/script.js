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