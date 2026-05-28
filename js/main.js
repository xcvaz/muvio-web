document.addEventListener("DOMContentLoaded", () => {
    
    // -------------------------------------------------------------
    // Telemetry Engine (Simple Client-Side Metric Tracker)
    // -------------------------------------------------------------
    const targetActionButtons = document.querySelectorAll(".download-click");

    targetActionButtons.forEach(buttonElement => {
        buttonElement.addEventListener("click", () => {
            const selectedPackage = buttonElement.getAttribute("data-variant");
            
            // Extract existing profile data or setup blank canvas tracking object
            let statisticsArchive = JSON.parse(localStorage.getItem("muvio_local_metrics") || "{}");
            statisticsArchive[selectedPackage] = (statisticsArchive[selectedPackage] || 0) + 1;
            
            // Write payload trace back to local client state
            localStorage.setItem("muvio_local_metrics", JSON.stringify(statisticsArchive));
            
            // Output local analytics trace confirmation clearly inside internal log streams
            console.log(`[Interaction Tracked] Download target registration update: '${selectedPackage}'. Current profile dataset:`, statisticsArchive);
        });
    });

    // -------------------------------------------------------------
    // Element Viewport Interaction Observer (Fade Animations)
    // -------------------------------------------------------------
    const visibleElements = document.querySelectorAll(".reveal");

    const observationRules = {
        root: null, // Watch browser viewport window transitions directly
        threshold: 0.05, // Trigger sequence slightly earlier for fluid loading cadence
        rootMargin: "0px 0px -40px 0px"
    };

    const componentObserver = new IntersectionObserver((monitoredEntries, animationObserver) => {
        monitoredEntries.forEach(elementEntry => {
            if (elementEntry.isIntersecting) {
                elementEntry.target.classList.add("active");
                // Stop monitoring element target loop once transitional step state registers complete
                animationObserver.unobserve(elementEntry.target);
            }
        });
    }, observationRules);

    visibleElements.forEach(itemFrame => {
        componentObserver.observe(itemFrame);
    });

    // -------------------------------------------------------------
    // Reading Depth Progression Tracking Module
    // -------------------------------------------------------------
    const topProgressBar = document.getElementById("scroll-progress");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        if (scrollHeight > 0) {
            const progressPercentage = (scrollTop / scrollHeight) * 100;
            topProgressBar.style.width = `${progressPercentage}%`;
        } else {
            topProgressBar.style.width = "0%";
        }
    });

    // -------------------------------------------------------------
    // Mouse-tracking Dynamic Card Glow Matrix Implementation
    // -------------------------------------------------------------
    const featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate within the element
            const y = e.clientY - rect.top;  // y coordinate within the element

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
});