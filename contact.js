document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload on submit

    let formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    fetch("http://127.0.0.1:5000/submit-form", { // Ensure Flask is running on port 5000
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("responseMessage").innerText = data.message;
        document.getElementById("responseMessage").style.color = "green";
        document.getElementById("contactForm").reset(); // Reset form after successful submission
    })
    .catch(error => {
        document.getElementById("responseMessage").innerText = "Error submitting form!";
        document.getElementById("responseMessage").style.color = "red";
    });
});
