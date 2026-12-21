// Lewis Ojong Asu
// CIS 148 - Capstone Milestone 3
// CyberSafe Hub website interactivity

console.log("CyberSafe Hub JavaScript is connected.");

// Contact form thank-you message

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const nameInput = document.querySelector("#name");

function showThankYou(event) {
    event.preventDefault();

    const visitorName = nameInput.value.trim();

    formMessage.textContent = `Thanks, ${visitorName}! This is a class project, so your message was not sent.`;

    contactForm.reset();
}

if (contactForm && formMessage && nameInput) {
    contactForm.addEventListener("submit", showThankYou);
}

// Interactive cybersecurity FAQ

const faqButton = document.querySelector("#faq-button");
const faqAnswer = document.querySelector("#faq-answer");

function toggleAnswer() {
    if (faqAnswer.hidden) {
        faqAnswer.hidden = false;
        faqButton.textContent = "Hide Answer";
        faqButton.setAttribute("aria-expanded", "true");
    } else {
        faqAnswer.hidden = true;
        faqButton.textContent = "Show Answer";
        faqButton.setAttribute("aria-expanded", "false");
    }
}

if (faqButton && faqAnswer) {
    faqButton.addEventListener("click", toggleAnswer);
}