document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. SIGN IN MODAL DIALOG CONTROLLER
    // ==========================================
    const authDialog = document.getElementById("authDialog");
    const openSignInBtn = document.getElementById("openSignInBtn");
    const closeSignInBtn = document.getElementById("closeSignInBtn");

    if (openSignInBtn && authDialog) {
        openSignInBtn.addEventListener("click", () => {
            authDialog.showModal(); // Opens native dialog modal overlay
        });
    }

    if (closeSignInBtn && authDialog) {
        closeSignInBtn.addEventListener("click", () => {
            authDialog.close(); // Closes native dialog
        });
    }

    // ==========================================
    // 2. DYNAMIC INTERACTIVE BEVERAGE QUIZ
    // ==========================================
    const quizQuestion = document.getElementById("quiz-question");
    const quizOptionsContainer = document.getElementById("quiz-options");
    const quizResult = document.getElementById("quiz-result");

    // Click handler utilizing event delegation for buttons
    if (quizOptionsContainer) {
        quizOptionsContainer.addEventListener("click", (e) => {
            if (!e.target.classList.contains("quiz-btn")) return;

            const nextStep = e.target.getAttribute("data-next");

            if (nextStep === "energy") {
                quizQuestion.textContent = "What flavor profile do you prefer?";
                quizOptionsContainer.innerHTML = `
                    <button class="quiz-btn" data-next="citrus">🍋 Tangy & Sour Citrus</button>
                    <button class="quiz-btn" data-next="berry">🍓 Sweet & Rich Berry</button>
                `;
            } else if (nextStep === "chill") {
                quizQuestion.textContent = "Choose your dynamic base texture:";
                quizOptionsContainer.innerHTML = `
                    <button class="quiz-btn" data-next="smoothie">🥛 Creamy & Smooth</button>
                    <button class="quiz-btn" data-next="icedtea">🍃 Clean & Botanical</button>
                `;
            } 
            // Final matching results paths
            else {
                showQuizResult(nextStep);
            }
        });
    }

    function showQuizResult(choice) {
        quizQuestion.style.display = "none";
        quizOptionsContainer.style.display = "none";
        quizResult.classList.remove("hidden");

        let recommendation = "";
        
        switch(choice) {
            case "citrus":
                recommendation = "<strong>⚡ Classic Lemonade!</strong> High energy, refreshing, and crisp to power your day.";
                break;
            case "berry":
                recommendation = "<strong>🍓 Strawberry Fusion!</strong> Sweet, vibrant, and packed with clean sugars.";
                break;
            case "smoothie":
                recommendation = "<strong>🥛 Mango/Banana Cream Smoothie!</strong> Creamy, luxurious, and filling.";
                break;
            case "icedtea":
                recommendation = "<strong>🍃 Botanical Iced Tea!</strong> Light, calm, and perfectly balanced.";
                break;
            default:
                recommendation = "Explore our <strong>Products</strong> tab to choose your ideal sip!";
        }

        quizResult.innerHTML = `
            <p>${recommendation}</p>
            <button id="resetQuizBtn" class="reset-quiz-btn">Try Again</button>
        `;
        
        // Reset button event handler
        document.getElementById("resetQuizBtn").addEventListener("click", () => {
            quizQuestion.style.display = "block";
            quizOptionsContainer.style.display = "flex";
            quizResult.classList.add("hidden");
            
            quizQuestion.textContent = "What is your vibe right now?";
            quizOptionsContainer.innerHTML = `
                <button class="quiz-btn" data-next="energy">⚡ I need an Energy Boost</button>
                <button class="quiz-btn" data-next="chill">🌴 I want to Relax & Chill</button>
            `;
        });
    }
});