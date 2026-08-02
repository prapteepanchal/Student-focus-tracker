// =========================================
// Dashboard Controller
// =========================================

function loadDashboard() {

    // Profile
    document.getElementById("studentName").textContent =
        studentData.profile.name;

    // Greeting

    const hour = new Date().getHours();

    let greet = "";

    if (hour < 12)
        greet = "🌅 Good Morning";

    else if (hour < 17)
        greet = "☀️ Good Afternoon";

    else
        greet = "🌙 Good Evening";

    document.getElementById("greeting").textContent =
        `${greet}, ${studentData.profile.name}!`;

    // Random Quote

    const quote =
        studentData.quotes[
        Math.floor(Math.random() * studentData.quotes.length)
        ];

    document.getElementById("quote").textContent = quote;

    // Statistics

    document.getElementById("studyTime").textContent =
        studentData.dashboard.studyTime;

    document.getElementById("focusScore").textContent =
        studentData.dashboard.focusScore + "%";

    document.getElementById("taskCount").textContent =
        studentData.dashboard.tasks;

    document.getElementById("streak").textContent =
        studentData.profile.streak + " Days";

    // Goals

    const goalList =
        document.getElementById("goalList");

    goalList.innerHTML = "";

    studentData.planner.goals.forEach(goal => {

        goalList.innerHTML +=

            `<li>✅ ${goal}</li>`;

    });

    // Recent Activity

    const activity =
        document.getElementById("recentActivity");

    activity.innerHTML = "";

    studentData.activity.forEach(item => {

        activity.innerHTML +=

            `<li>📌 ${item}</li>`;

    });

    // Suggestion

    const suggestion =
        studentData.suggestions[
        Math.floor(Math.random() * studentData.suggestions.length)
        ];

    document.getElementById("aiSuggestion").innerHTML =

        `<p>${suggestion}</p>`;

    // Challenge

    const challenge =
        studentData.challenges[
        Math.floor(Math.random() * studentData.challenges.length)
        ];

    document.getElementById("dailyChallenge").textContent =
        challenge;

    // XP

    document.getElementById("level").textContent =
        "Level " + studentData.profile.level;

    document.getElementById("xp").textContent =
        studentData.profile.xp + " XP";

}