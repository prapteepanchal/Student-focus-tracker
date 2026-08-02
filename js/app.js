// =====================================
// FocusAI Main App
// =====================================

window.addEventListener("DOMContentLoaded", () => {

    updateClock();

    setInterval(updateClock, 1000);

});

function updateClock() {

    const now = new Date();

    const options = {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    };

    const date = now.toLocaleDateString("en-IN", options);

    const time = now.toLocaleTimeString();

    const clock = document.getElementById("liveClock");

    if (clock) {

        clock.innerHTML = `
            <strong>${time}</strong><br>
            <small>${date}</small>
        `;

    }

}