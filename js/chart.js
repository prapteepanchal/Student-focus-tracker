const ctx = document.getElementById("focusChart");

new Chart(ctx, {

    type: 'line',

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

            label: "Focus Score",

            data: [

                82,

                88,

                91,

                86,

                94,

                90,

                92

            ],

            tension:0.4,

            borderColor:"#4F46E5",

            backgroundColor:"rgba(79,70,229,.15)",

            fill:true

        }]

    },

    options:{

        responsive:true,

        plugins:{

            legend:{

                display:false

            }

        }

    }

});