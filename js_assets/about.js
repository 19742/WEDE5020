document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // 1. Terminate active state from all tab buttons
            tabButtons.forEach(btn => btn.classList.remove("active"));
            
            // 2. Terminate active state from all display content panels
            tabPanels.forEach(panel => panel.classList.remove("active"));

            // 3. Assign active styling to the currently clicked button
            button.classList.add("active");

            // 4. Extract data attribute target name string
            const targetPanelId = button.getAttribute("data-tab");
            
            // 5. Connect matching display target element block
            const matchingPanel = document.getElementById(targetPanelId);
            if (matchingPanel) {
                matchingPanel.classList.add("active");
            }
        });
    });
});