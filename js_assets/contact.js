// ==========================================
// 5. CONTACT FORM VALIDATION & MAILTO ACTION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const contactGeneralForm = document.getElementById("contactGeneralForm");

    if (contactGeneralForm) {
        contactGeneralForm.addEventListener("submit", (event) => {
            // Prevent browser form redirect
            event.preventDefault();
            
            let isContactValid = true;

            // Target Fields
            const cName = document.getElementById("contactName");
            const cEmail = document.getElementById("contactEmail");
            const cType = document.getElementById("messageType");
            const cMessage = document.getElementById("generalMessage");

            // Target Error Span Containers
            const cNameError = document.getElementById("contactNameError");
            const cEmailError = document.getElementById("contactEmailError");
            const cTypeError = document.getElementById("contactTypeError");
            const cMessageError = document.getElementById("contactMessageError");

            // Reset error messages from previous submits
            [cNameError, cEmailError, cTypeError, cMessageError].forEach(span => {
                if (span) span.textContent = "";
            });

            // Name Field Validation Checks
            if (!cName || cName.value.trim().length < 2) {
                cNameError.textContent = "❌ Please enter your name (minimum 2 characters).";
                isContactValid = false;
            }

            // Email Field Validation Checks using standard layout pattern match
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!cEmail || !emailPattern.test(cEmail.value.trim())) {
                cEmailError.textContent = "❌ Please enter a valid email format (e.g. name@domain.com).";
                isContactValid = false;
            }

            // Selector Box Verification
            if (!cType || cType.value === "") {
                cTypeError.textContent = "❌ Please choose a message classification category.";
                isContactValid = false;
            }

            // Textarea Character Range Checks
            if (!cMessage || cMessage.value.trim().length < 10) {
                cMessageError.textContent = "❌ Message description must be at least 10 characters long.";
                isContactValid = false;
            }

            // Form data execution once validation passes
            if (isContactValid) {
                const recipientEmail = "tmokowenya@gmail.com"; 
                const emailSubject = encodeURIComponent(`FreshSip Feed: ${cType.value}`);
                
                // Compile the email body neatly with custom line spaces
                const emailBody = encodeURIComponent(
                    `Hi FreshSip Team,\n\n` +
                    `${cMessage.value.trim()}\n\n` +
                    `Best regards,\n` +
                    `${cName.value.trim()}\n` +
                    `Contact Email: ${cEmail.value.trim()}`
                );

                // Open default messaging client with form configuration variables as requested
                window.location.href = `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;
                
                // Reset form fields
                contactGeneralForm.reset();
            }
        });
    }
});

// ==========================================
// 6. INTERACTIVE LEAFLET.JS LOCATIONS MAPS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    
    // --- BRANCH 1: Thabo Sehume Building, Pretoria Central ---
    const mapContainer1 = document.getElementById("map-branch-1");
    if (mapContainer1) {
        // Center the view on Pretoria Central coordinates [-25.750, 28.188]
        const branch1Map = L.map('map-branch-1').setView([-25.7483, 28.1878], 15);

        // Inject the free OpenStreetMap visual map tiles layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(branch1Map);

        // Add a premium interactive gold map pinpoint pin flag
        L.marker([-25.7483, 28.1878]).addTo(branch1Map)
            .bindPopup('<strong>FreshSip HQ</strong><br>📍 407 Thabo Sehume Building<br>Pop in for daily student specials!')
            .openPopup();
    }

    // --- BRANCH 2: Newlands, Pretoria East ---
    const mapContainer2 = document.getElementById("map-branch-2");
    if (mapContainer2) {
        // Center the view on Newlands Pretoria area coordinates
        const branch2Map = L.map('map-branch-2').setView([-25.7831, 28.2612], 14);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(branch2Map);

        L.marker([-25.7831, 28.2612]).addTo(branch2Map)
            .bindPopup('<strong>FreshSip Recreational Club Hub</strong><br>📍 Sibanye Stillwater Club, Newlands<br>Your post-workout refresh stop.');
    }
});