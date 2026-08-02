function loadLearningHub(){

    console.log("Learning Hub Loaded");

    const output=document.getElementById("aiOutput");

    document.getElementById("quizBtn").onclick=()=>{

        output.innerHTML=`

        <h3>Sample Quiz</h3>

        <p><b>Q.</b> What is Machine Learning?</p>

        <ul>

        <li>A. Database</li>

        <li>B. AI Technique ✅</li>

        <li>C. Network</li>

        <li>D. Compiler</li>

        </ul>

        `;

    };

    document.getElementById("summaryBtn").onclick=()=>{

        output.innerHTML=`

        <h3>Summary</h3>

        <p>

        Machine Learning enables computers to learn patterns from data without explicit programming.

        </p>

        `;

    };

    document.getElementById("flashBtn").onclick=()=>{

        output.innerHTML=`

        <h3>Flashcard</h3>

        <p>

        <b>Front:</b> What is CNN?

        </p>

        <p>

        <b>Back:</b> Convolutional Neural Network used for image processing.

        </p>

        `;

    };

    document.getElementById("keywordBtn").onclick=()=>{

        output.innerHTML=`

        <h3>Keywords</h3>

        <p>

        Machine Learning

        • CNN

        • Deep Learning

        • TensorFlow

        • Neural Network

        </p>

        `;

    };

}