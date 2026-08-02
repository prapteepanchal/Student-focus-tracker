// =========================================
// FocusAI Router
// =========================================

const routes = {
    dashboard: "pages/dashboard.html",
    tracker: "pages/tracker.html",
    planner: "pages/planner.html",
    learningHub: "pages/learningHub.html",
    analytics: "pages/analytics.html",
    achievements: "pages/achievements.html",
    settings: "pages/settings.html"
};

async function loadPage(pageName) {

    const content = document.getElementById("content");

    try {

        const response = await fetch(routes[pageName]);

        if (!response.ok) {
            throw new Error("Page not found");
        }

        const html = await response.text();

        content.innerHTML = html;

        initializePage(pageName);

    } catch (error) {

        content.innerHTML = `
            <div style="padding:40px;text-align:center;">
                <h2>⚠ Unable to Load Page</h2>
                <p>${error.message}</p>
            </div>
        `;

    }

}

function initializePage(page){

    switch(page){

        case "dashboard":

            if(typeof loadDashboard==="function")
                loadDashboard();

            if(typeof createChart==="function")
                createChart();

        break;

        case "planner":

            if(typeof loadPlanner==="function")
                loadPlanner();

        break;

        case "tracker":

            if(typeof loadTracker==="function")
                loadTracker();

        break;

        case "analytics":

            if(typeof loadAnalytics==="function")
                loadAnalytics();

        break;

        case "learningHub":

            if(typeof loadLearningHub==="function")
                loadLearningHub();

        break;

        case "achievements":

            if(typeof loadAchievements==="function")
                loadAchievements();

        break;

        case "settings":

            if(typeof loadSettings==="function")
                loadSettings();

        break;

    }

}

document.addEventListener("DOMContentLoaded",()=>{

    loadPage("dashboard");

});