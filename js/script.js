
function initializeMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-navigation");

    if (!menuToggle || !navigation) {
        console.error("Mobile menu elements not found.");
    } else {
        menuToggle.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });
    }
}

// Initialize the mobile menu
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeMobileMenu);
} else {
    initializeMobileMenu();
}

// Contact form handling with EmailJS
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');

        if (!submitButton) return;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        emailjs.sendForm(
            "service_hdhq0u8",
            "template_4q347tk",
            contactForm,
            {
                publicKey: "WHsZAQpoRY6F0aYHW"
            }
        )
        .then(function () {
            contactForm.reset();

            const successMessage = document.getElementById("form-success");

            if (successMessage) {
                successMessage.textContent =
                    "Thank you! Your enquiry has been sent successfully. Justice Chambers will get back to you.";

                successMessage.style.display = "block";
            }
        })
        .catch(function (error) {
            console.error("EmailJS Error:", error);

            alert(
                "Sorry, your enquiry could not be sent. Please try again or contact Justice Chambers directly."
            );
        })
        .finally(function () {
            submitButton.disabled = false;
            submitButton.textContent = "Submit Enquiry";
        });
    });
}

// Practice Areas Accordion
document.querySelectorAll(".practice-detail").forEach((area) => {
    const heading = area.querySelector("h3");
    const description = area.querySelector("p");

    if (!heading || !description) return;

    const button = document.createElement("button");

    button.type = "button";
    button.className = "practice-toggle";
    button.textContent = heading.textContent;
    button.setAttribute("aria-expanded", "false");

    description.hidden = true;
    heading.replaceWith(button);

    button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));
        description.hidden = isOpen;
        area.classList.toggle("active", !isOpen);
    });
});
