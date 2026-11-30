// Function to Show Doctor Availability
function checkAvailability(doctorName) {
    let availability = {
        "Dr. Indira Pavan": "Monday - Friday: 10 AM - 5 PM",
        "Dr. Vinod Raina": "Tuesday, Thursday, Saturday: 9 AM - 4 PM",
        "Dr. Pooja Aggarwal": "Monday - Wednesday: 11 AM - 6 PM",
        "Dr. Naresh Trehan": "Monday - Saturday: 9 AM - 2 PM"
    };

    document.getElementById("availability").innerText =
        availability[doctorName] || "No availability information found.";
}

// Function to Simulate Appointment Booking
function bookAppointment() {
    let patientName = document.getElementById("patientName").value;
    let appointmentDate = document.getElementById("appointmentDate").value;
    let confirmationMessage = document.getElementById("confirmationMessage");

    if (patientName === "" || appointmentDate === "") {
        confirmationMessage.innerText = "⚠️ Please enter all details!";
        confirmationMessage.style.color = "red";
    } else {
        confirmationMessage.innerText =
            `✅ Appointment confirmed for ${patientName} on ${appointmentDate}.`;
        confirmationMessage.style.color = "green";
    }
}

// Function to Submit a Review
function submitReview() {
    let userReview = document.getElementById("userReview").value;
    let reviewsList = document.getElementById("reviewsList");

    if (userReview.trim() !== "") {
        let newReview = document.createElement("p");
        newReview.innerText = `🗣️ ${userReview}`;
        reviewsList.appendChild(newReview);

        // Clear input
        document.getElementById("userReview").value = "";
    }
}
