document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("sponsorshipForm");

    form.addEventListener("submit", (event) => {
        // Stop default form submission/page reload
        event.preventDefault();

        // Target Form Elements
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const enquiryType = document.getElementById("enquiryType").value;
        const message = document.getElementById("message").value.trim();

        // Target Error DOM Spans
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const typeError = document.getElementById("typeError");
        const messageError = document.getElementById("messageError");

        // Reset previous error messages
        nameError.textContent = "";
        emailError.textContent = "";
        typeError.textContent = "";
        messageError.textContent = "";

        let isValid = true;

        // 1. Name Validation
        if (fullName === "") {
            nameError.textContent = "Please provide your name or organization name.";
            isValid = false;
        }

        // 2. Email Validation (Using regex rule)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            emailError.textContent = "Please provide an email address.";
            isValid = false;
        } else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid format email address.";
            isValid = false;
        }

        // 3. Selection Dropdown Validation
        if (enquiryType === "") {
            typeError.textContent = "Please select a sponsorship category.";
            isValid = false;
        }

        // 4. Message Validation
        if (message === "") {
            messageError.textContent = "Please specify details about your activation/proposal.";
            isValid = false;
        } else if (message.length < 20) {
            messageError.textContent = "Please explain your event in a bit more detail (min 20 characters).";
            isValid = false;
        }

        // Final verification check
        if (isValid) {
            alert("Thank you! Your proposal has been submitted successfully. The FreshSip team will review it shortly.");
            form.reset(); // Wipe all data inputs clear upon success
        }
    });
});
// ==========================================
// 3. ENQUIRY FORM CLIENT-SIDE VALIDATION
// ==========================================
const sponsorshipForm = document.getElementById("sponsorshipForm");

if (sponsorshipForm) {
    sponsorshipForm.addEventListener("submit", (event) => {
        // Prevent immediate submission to allow validation to run
        event.preventDefault();
        
        let isFormValid = true;

        // Extract DOM form values
        const fullName = document.getElementById("fullName");
        const email = document.getElementById("email");
        const enquiryType = document.getElementById("enquiryType");
        const message = document.getElementById("message");

        // Extract error feedback notification placeholders
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const typeError = document.getElementById("typeError");
        const messageError = document.getElementById("messageError");

        // Clear any previous error messages
        [nameError, emailError, typeError, messageError].forEach(span => {
            if(span) span.textContent = "";
        });

        // 1. Full Name Validation (Must be at least 3 characters long)
        if (!fullName || fullName.value.trim().length < 3) {
            nameError.textContent = "❌ Name or organization must be at least 3 characters long.";
            isFormValid = false;
        }

        // 2. Email Address Validation (Regex Pattern Match)
        const emailRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegexPattern.test(email.value.trim())) {
            emailError.textContent = "❌ Please provide a valid email address structure (name@example.com).";
            isFormValid = false;
        }

        // 3. Sponsorship Dropdown Selector Check
        if (!enquiryType || enquiryType.value === "") {
            typeError.textContent = "❌ Please pick an activation option category from our list.";
            isFormValid = false;
        }

        // 4. Message/Proposal Form Textarea Character Length Check
        if (!message || message.value.trim().length < 15) {
            messageError.textContent = "❌ Please provide a brief message description (minimum 15 characters).";
            isFormValid = false;
        }

        // If all checks pass, handle the validated submission data
        if (isFormValid) {
            alert(`🎉 Thank you, ${fullName.value.trim()}! Your FreshSip proposal inquiry has been successfully validated and logged.`);
            sponsorshipForm.reset(); // Clear form fields
        }
    });
}