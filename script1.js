document.addEventListener("DOMContentLoaded", function () {
    

    // Newsletter Subscription
    window.subscribeNewsletter = function () {
        let email = document.getElementById("newsletterEmail").value;
        let message = document.getElementById("subscriptionMessage");

        if (email === "") {
            message.innerHTML = "❌ Please enter a valid email.";
            message.style.color = "red";
        } else {
            message.innerHTML = "✅ Thank you for subscribing!";
            message.style.color = "green";
            document.getElementById("newsletterEmail").value = ""; // Clear input field
        }
    };

    // Smooth Scroll to Top
    window.scrollToTop = function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Navbar Auto Hide on Scroll Down & Show on Scroll Up
    let lastScrollTop = 0;
    let navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
        let currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        if (currentScroll > lastScrollTop) {
            navbar.style.top = "-70px"; // Hide navbar
        } else {
            navbar.style.top = "0"; // Show navbar
        }
        lastScrollTop = currentScroll;
    });

    // Carousel Button Click Event
    let carouselButtons = document.querySelectorAll(".carousel-caption button");
    carouselButtons.forEach((button) => {
        button.addEventListener("click", function () {
            let link = this.getAttribute("onclick").match(/'([^']+)'/)[1]; // Extract href
            window.location.href = link;
        });
    });

});
