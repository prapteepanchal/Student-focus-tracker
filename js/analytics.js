function loadAnalytics() {

    console.log("Analytics Loaded");

    const ctx = document.getElementById("analyticsChart");

    if (!ctx) return;

    new Chart(ctx, {

        type: "bar",

        data: {

            labels: [

                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"

            ],

            datasets: [{

                label: "Study Hours",

                data: [

                    2,
                    3,
                    4,
                    2,
                    5,
                    6,
                    4

                ],

                backgroundColor: [

                    "#4F46E5",
                    "#4F46E5",
                    "#4F46E5",
                    "#4F46E5",
                    "#4F46E5",
                    "#4F46E5",
                    "#4F46E5"

                ],

                borderRadius: 10

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                }

            }

        }

    });

}