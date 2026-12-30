
/* =====================================
   GEOQUEST
   QUIZ ENGINE
===================================== */


/* =====================================
   QUESTION BANK
   Format:
   [category, question, correct answer,
   wrong 1, wrong 2, wrong 3, explanation]
===================================== */

const questions = [

    // WORLD FLAGS (25)

    ["flags", "Which country has a maple leaf on its flag?", "Canada", "USA", "Australia", "Germany", "The maple leaf is Canada's national symbol."],
    ["flags", "Which country has a red circle on a white background?", "Japan", "China", "South Korea", "Indonesia", "Japan's flag is known as the Hinomaru."],
    ["flags", "Which country has a cedar tree on its flag?", "Lebanon", "France", "Italy", "Egypt", "The cedar tree is a symbol of Lebanon."],
    ["flags", "Which country has a Union Jack in its flag?", "Australia", "Brazil", "Mexico", "India", "Australia's flag includes the Union Jack."],
    ["flags", "Which country has a white cross on a red background?", "Switzerland", "Spain", "Portugal", "Greece", "The Swiss flag has a white cross."],
    ["flags", "Which country has a large yellow star on its flag?", "Vietnam", "Japan", "Canada", "Norway", "Vietnam's flag has one yellow star."],
    ["flags", "Which country has a dragon on its national flag?", "Bhutan", "Nepal", "India", "Thailand", "Bhutan's flag features the Thunder Dragon."],
    ["flags", "Which country has a blue and yellow flag?", "Ukraine", "Japan", "Canada", "Pakistan", "Ukraine's flag has blue and yellow horizontal bands."],
    ["flags", "Which country has a green, white and orange vertical tricolour?", "Ireland", "Italy", "France", "Belgium", "Ireland's flag has green, white and orange."],
    ["flags", "Which country has a black, red and yellow horizontal tricolour?", "Germany", "Belgium", "Austria", "Netherlands", "Germany's flag has black, red and gold."],
    ["flags", "Which country has a red flag with five yellow stars?", "China", "Vietnam", "Turkey", "Morocco", "China's flag has five yellow stars."],
    ["flags", "Which country has a white crescent and star on a red flag?", "Turkey", "Japan", "Canada", "Brazil", "Turkey's flag features a white crescent and star."],
    ["flags", "Which country has a blue flag with the Union Jack and stars?", "New Zealand", "India", "France", "Italy", "New Zealand's flag features the Southern Cross."],
    ["flags", "Which country has a red and white flag with a maple leaf?", "Canada", "Denmark", "Austria", "Poland", "Canada's flag has a red maple leaf."],
    ["flags", "Which country has a flag with a white star and crescent on green?", "Pakistan", "Iran", "Saudi Arabia", "Turkey", "Pakistan's flag is green and white."],
    ["flags", "Which country has a flag featuring a blue Star of David?", "Israel", "Greece", "Finland", "Argentina", "Israel's flag has a blue Star of David."],
    ["flags", "Which country has a flag with a red circle and blue background?", "North Korea", "Japan", "China", "Thailand", "North Korea's flag includes a red star inside a white circle."],
    ["flags", "Which country has a flag with a black two-headed eagle?", "Albania", "Serbia", "Croatia", "Greece", "Albania's flag features a black double-headed eagle."],
    ["flags", "Which country has a flag with a sun and eagle?", "Kazakhstan", "Canada", "Japan", "Nepal", "Kazakhstan's flag features a golden sun and eagle."],
    ["flags", "Which country has a flag with a white cross on blue?", "Finland", "Sweden", "Norway", "Denmark", "Finland's flag has a blue Nordic cross."],
    ["flags", "Which country has a flag with a yellow diamond?", "Brazil", "Argentina", "Chile", "Peru", "Brazil's flag features a yellow diamond."],
    ["flags", "Which country has a flag with a red maple leaf?", "Canada", "USA", "Mexico", "Cuba", "The maple leaf is central to Canada's flag."],
    ["flags", "Which country has a flag with a white and red horizontal design?", "Poland", "Germany", "Italy", "France", "Poland's flag has white above red."],
    ["flags", "Which country has a flag with a red circle and a green background?", "Bangladesh", "Pakistan", "India", "Sri Lanka", "Bangladesh's flag has a red circle on green."],
    ["flags", "Which country has a flag with a sun with a face?", "Argentina", "Japan", "China", "Vietnam", "Argentina's flag features the Sun of May."],


    // CAPITAL CITIES (25)

    ["capitals", "What is the capital of Australia?", "Canberra", "Sydney", "Melbourne", "Perth", "Canberra is Australia's capital."],
    ["capitals", "What is the capital of Japan?", "Tokyo", "Kyoto", "Osaka", "Hiroshima", "Tokyo is Japan's capital."],
    ["capitals", "What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Montreal", "Ottawa is Canada's capital."],
    ["capitals", "What is the capital of Brazil?", "Brasília", "Rio de Janeiro", "São Paulo", "Salvador", "Brasília is Brazil's capital."],
    ["capitals", "What is the capital of Egypt?", "Cairo", "Alexandria", "Giza", "Luxor", "Cairo is Egypt's capital."],
    ["capitals", "What is the capital of France?", "Paris", "Lyon", "Nice", "Marseille", "Paris is France's capital."],
    ["capitals", "What is the capital of Germany?", "Berlin", "Munich", "Hamburg", "Frankfurt", "Berlin is Germany's capital."],
    ["capitals", "What is the capital of Italy?", "Rome", "Venice", "Milan", "Naples", "Rome is Italy's capital."],
    ["capitals", "What is the capital of South Korea?", "Seoul", "Busan", "Incheon", "Daegu", "Seoul is South Korea's capital."],
    ["capitals", "What is the capital of Thailand?", "Bangkok", "Phuket", "Pattaya", "Chiang Mai", "Bangkok is Thailand's capital."],
    ["capitals", "What is the capital of Nepal?", "Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Kathmandu is Nepal's capital."],
    ["capitals", "What is the capital of Argentina?", "Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Buenos Aires is Argentina's capital."],
    ["capitals", "What is the capital of Kenya?", "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Nairobi is Kenya's capital."],
    ["capitals", "What is the capital of Russia?", "Moscow", "Saint Petersburg", "Kazan", "Sochi", "Moscow is Russia's capital."],
    ["capitals", "What is the capital of Spain?", "Madrid", "Barcelona", "Seville", "Valencia", "Madrid is Spain's capital."],
    ["capitals", "What is the capital of New Zealand?", "Wellington", "Auckland", "Christchurch", "Hamilton", "Wellington is New Zealand's capital."],
    ["capitals", "What is the capital of Turkey?", "Ankara", "Istanbul", "Izmir", "Antalya", "Ankara is Turkey's capital."],
    ["capitals", "What is the capital of Portugal?", "Lisbon", "Porto", "Braga", "Faro", "Lisbon is Portugal's capital."],
    ["capitals", "What is the capital of Greece?", "Athens", "Thessaloniki", "Patras", "Heraklion", "Athens is Greece's capital."],
    ["capitals", "What is the capital of Norway?", "Oslo", "Bergen", "Trondheim", "Stavanger", "Oslo is Norway's capital."],
    ["capitals", "What is the capital of Sweden?", "Stockholm", "Gothenburg", "Malmö", "Uppsala", "Stockholm is Sweden's capital."],
    ["capitals", "What is the capital of Mexico?", "Mexico City", "Cancún", "Guadalajara", "Monterrey", "Mexico City is Mexico's capital."],
    ["capitals", "What is the capital of Saudi Arabia?", "Riyadh", "Jeddah", "Mecca", "Medina", "Riyadh is Saudi Arabia's capital."],
    ["capitals", "What is the capital of Bangladesh?", "Dhaka", "Chittagong", "Khulna", "Sylhet", "Dhaka is Bangladesh's capital."],
    ["capitals", "What is the capital of Switzerland?", "Bern", "Zurich", "Geneva", "Basel", "Bern is Switzerland's federal city."],


    // COUNTRY FACTS (25)

    ["specialities", "Which country is famous for the Eiffel Tower?", "France", "Italy", "Germany", "Spain", "The Eiffel Tower is in Paris, France."],
    ["specialities", "Which country is famous for the Great Wall?", "China", "Japan", "India", "Mongolia", "The Great Wall is a famous Chinese landmark."],
    ["specialities", "Which country is associated with the kangaroo?", "Australia", "Canada", "Brazil", "South Africa", "Kangaroos are native to Australia."],
    ["specialities", "Which country is famous for the pyramids of Giza?", "Egypt", "Mexico", "Peru", "Greece", "The pyramids of Giza are in Egypt."],
    ["specialities", "Which country is known for the Taj Mahal?", "India", "Pakistan", "Nepal", "Bangladesh", "The Taj Mahal is in Agra, India."],
    ["specialities", "Which country is famous for sushi?", "Japan", "Thailand", "China", "Vietnam", "Sushi is a well-known Japanese dish."],
    ["specialities", "Which country is famous for the Amazon rainforest?", "Brazil", "France", "Egypt", "Canada", "Most of the Amazon rainforest lies in Brazil."],
    ["specialities", "Which country is famous for tulips and windmills?", "Netherlands", "Norway", "Greece", "Portugal", "The Netherlands is famous for tulips and windmills."],
    ["specialities", "Which country is associated with the ancient city of Petra?", "Jordan", "Egypt", "Turkey", "Iran", "Petra is an ancient city in Jordan."],
    ["specialities", "Which country is famous for the Maasai Mara reserve?", "Kenya", "India", "Australia", "Argentina", "The Maasai Mara is in Kenya."],
    ["specialities", "Which country is famous for the northern lights in Tromsø?", "Norway", "Brazil", "Egypt", "South Africa", "Tromsø is a city in northern Norway."],
    ["specialities", "Which country is famous for the Colosseum?", "Italy", "France", "Spain", "Greece", "The Colosseum is in Rome, Italy."],
    ["specialities", "Which country is famous for the ancient city of Machu Picchu?", "Peru", "Chile", "Mexico", "Brazil", "Machu Picchu is in Peru."],
    ["specialities", "Which country is famous for Mount Fuji?", "Japan", "China", "Nepal", "South Korea", "Mount Fuji is Japan's highest mountain."],
    ["specialities", "Which country is famous for the Serengeti?", "Tanzania", "Kenya", "Morocco", "Egypt", "The Serengeti is in Tanzania."],
    ["specialities", "Which country is known for its fjords and Viking history?", "Norway", "India", "Mexico", "Thailand", "Norway is known for its fjords and Viking heritage."],
    ["specialities", "Which country is famous for the ancient city of Angkor?", "Cambodia", "Laos", "Vietnam", "Malaysia", "Angkor is a historic site in Cambodia."],
    ["specialities", "Which country is famous for the Galápagos Islands?", "Ecuador", "Brazil", "Cuba", "Argentina", "The Galápagos Islands belong to Ecuador."],
    ["specialities", "Which country is known for the kiwi bird?", "New Zealand", "Australia", "Canada", "Iceland", "The kiwi is a native bird of New Zealand."],
    ["specialities", "Which country is famous for the Blue Mosque?", "Turkey", "Greece", "Italy", "Egypt", "The Blue Mosque is in Istanbul, Turkey."],
    ["specialities", "Which country is famous for the ancient city of Babylon?", "Iraq", "Iran", "Jordan", "Syria", "The ancient city of Babylon was in modern-day Iraq."],
    ["specialities", "Which country is known for the Dead Sea?", "Jordan", "Japan", "Canada", "Portugal", "The Dead Sea borders Jordan and Israel and the West Bank."],
    ["specialities", "Which country is famous for the city of Dubai?", "United Arab Emirates", "Qatar", "Oman", "Bahrain", "Dubai is a city in the United Arab Emirates."],
    ["specialities", "Which country is famous for the ancient city of Athens?", "Greece", "Italy", "Egypt", "Turkey", "Athens is the capital of Greece."],
    ["specialities", "Which country is famous for the Statue of Liberty?", "United States", "Canada", "United Kingdom", "France", "The Statue of Liberty is in New York Harbor."],


    // LANDMARKS (25)

    ["landmarks", "Where is the Eiffel Tower located?", "Paris", "London", "Rome", "Berlin", "The Eiffel Tower stands in Paris."],
    ["landmarks", "Where is the Taj Mahal located?", "Agra", "Delhi", "Jaipur", "Mumbai", "The Taj Mahal is in Agra, India."],
    ["landmarks", "Where is the Great Wall located?", "China", "Japan", "South Korea", "Thailand", "The Great Wall is in China."],
    ["landmarks", "Where is the Statue of Liberty located?", "New York", "London", "Paris", "Toronto", "The Statue of Liberty is in New York Harbor."],
    ["landmarks", "Where is the Colosseum located?", "Rome", "Athens", "Madrid", "Lisbon", "The Colosseum is in Rome."],
    ["landmarks", "Where is Machu Picchu located?", "Peru", "Brazil", "Chile", "Mexico", "Machu Picchu is in Peru."],
    ["landmarks", "Where is Christ the Redeemer located?", "Rio de Janeiro", "São Paulo", "Lima", "Buenos Aires", "The statue overlooks Rio de Janeiro."],
    ["landmarks", "Where is the Burj Khalifa located?", "Dubai", "Doha", "Riyadh", "Abu Dhabi", "The Burj Khalifa is in Dubai."],
    ["landmarks", "Where is the Acropolis located?", "Athens", "Rome", "Istanbul", "Cairo", "The Acropolis is in Athens, Greece."],
    ["landmarks", "Where is the Sydney Opera House located?", "Sydney", "Melbourne", "Perth", "Canberra", "The Sydney Opera House is in Australia."],
    ["landmarks", "Where are the Pyramids of Giza located?", "Egypt", "Mexico", "Peru", "Sudan", "The Pyramids of Giza are in Egypt."],
    ["landmarks", "Where is Big Ben located?", "London", "Paris", "Dublin", "Edinburgh", "Big Ben is the bell at the Palace of Westminster in London."],
    ["landmarks", "Where is the Leaning Tower located?", "Pisa", "Venice", "Florence", "Milan", "The Leaning Tower is in Pisa, Italy."],
    ["landmarks", "Where is the Sagrada Família located?", "Barcelona", "Madrid", "Seville", "Valencia", "The Sagrada Família is in Barcelona."],
    ["landmarks", "Where is Mount Rushmore located?", "United States", "Canada", "Australia", "New Zealand", "Mount Rushmore is in South Dakota, USA."],
    ["landmarks", "Where is the ancient city of Petra located?", "Jordan", "Egypt", "Greece", "Turkey", "Petra is in Jordan."],
    ["landmarks", "Where is the Golden Gate Bridge located?", "San Francisco", "New York", "Los Angeles", "Chicago", "The Golden Gate Bridge is in San Francisco."],
    ["landmarks", "Where is the CN Tower located?", "Toronto", "Vancouver", "Ottawa", "Montreal", "The CN Tower is in Toronto, Canada."],
    ["landmarks", "Where is the Kremlin located?", "Moscow", "Kyiv", "Warsaw", "Helsinki", "The Kremlin is in Moscow, Russia."],
    ["landmarks", "Where is the Lotus Temple located?", "New Delhi", "Mumbai", "Kolkata", "Chennai", "The Lotus Temple is in New Delhi."],
    ["landmarks", "Where is the Moai statue site of Rapa Nui?", "Chile", "Peru", "Mexico", "Brazil", "Rapa Nui, also known as Easter Island, belongs to Chile."],
    ["landmarks", "Where is the Forbidden City located?", "Beijing", "Shanghai", "Tokyo", "Seoul", "The Forbidden City is in Beijing, China."],
    ["landmarks", "Where is the Tower Bridge located?", "London", "Paris", "Rome", "Berlin", "Tower Bridge crosses the River Thames in London."],
    ["landmarks", "Where is the Mount Everest located?", "Nepal-China border", "India-Pakistan border", "Japan", "Sri Lanka", "Mount Everest lies on the Nepal-China border."],
    ["landmarks", "Where is the Blue Mosque located?", "Istanbul", "Ankara", "Cairo", "Athens", "The Blue Mosque is in Istanbul, Turkey."]
];


/* =====================================
   GAME SETTINGS
===================================== */

let selectedCategory = "all";
let selectedDifficulty = "easy";

let gameQuestions = [];
let currentQuestion = 0;

let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let answered = false;


/* =====================================
   ELEMENTS
===================================== */

const startBtn = document.getElementById("start-btn");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const playSection = document.getElementById("play");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionText = document.getElementById("question-text");
const answerGrid = document.getElementById("answer-grid");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progressFill = document.getElementById("progress-fill");


/* =====================================
   HELPER: SHUFFLE ARRAY
===================================== */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


/* =====================================
   CATEGORY SELECTION
===================================== */

document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-card")
            .forEach(card => card.classList.remove("selected"));

        button.classList.add("selected");

        selectedCategory = button.dataset.category;

    });

});


/* =====================================
   DIFFICULTY SELECTION
===================================== */

document.querySelectorAll(".difficulty-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".difficulty-btn")
            .forEach(card => card.classList.remove("selected"));

        button.classList.add("selected");

        selectedDifficulty = button.dataset.difficulty;

    });

});


/* =====================================
   START QUIZ
===================================== */

function startQuiz() {

    let availableQuestions;

    if (selectedCategory === "all") {

        availableQuestions = [...questions];

    } else {

        availableQuestions = questions.filter(
            question => question[0] === selectedCategory
        );

    }

    gameQuestions = shuffleArray(availableQuestions).slice(0, 25);

    if (gameQuestions.length < 25) {
        alert("Not enough questions available!");
        return;
    }

    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;

    playSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    resultSection.classList.add("hidden");

    document.getElementById("quiz-level").textContent =
        selectedDifficulty.toUpperCase() + " MODE";

    displayQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   DISPLAY QUESTION
===================================== */

function displayQuestion() {

    answered = false;

    const question = gameQuestions[currentQuestion];

    const categoryNames = {
        flags: "World Flags",
        capitals: "Capital Cities",
        specialities: "Country Facts",
        landmarks: "Landmarks"
    };

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / 25`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionText.textContent = question[1];

    progressFill.style.width =
        `${(currentQuestion / 25) * 100}%`;

    feedback.textContent = "";

    nextBtn.classList.add("hidden");

    answerGrid.innerHTML = "";

    const answers = shuffleArray([
        question[2],
        question[3],
        question[4],
        question[5]
    ]);

    answers.forEach(answer => {

        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(button, answer, question);
        });

        answerGrid.appendChild(button);

    });

}


/* =====================================
   CHECK ANSWER
===================================== */

function checkAnswer(button, answer, question) {

    if (answered) return;

    answered = true;

    const correctAnswer = question[2];

    const allButtons =
        answerGrid.querySelectorAll(".answer-btn");

    allButtons.forEach(btn => {

        btn.disabled = true;

        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }

    });


    if (answer === correctAnswer) {

        correctAnswers++;

        const points = {
            easy: 10,
            medium: 20,
            hard: 30
        };

        score += points[selectedDifficulty];

        feedback.textContent =
            `✓ Correct! +${points[selectedDifficulty]} points. ${question[6]}`;

    } else {

        wrongAnswers++;

        button.classList.add("wrong");

        feedback.textContent =
            `✗ Not quite! Correct answer: ${correctAnswer}. ${question[6]}`;

    }

    scoreDisplay.textContent = `Score: ${score}`;

    nextBtn.classList.remove("hidden");

}


/* =====================================
   NEXT QUESTION
===================================== */

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < gameQuestions.length) {

        displayQuestion();

    } else {

        showResults();

    }

});


/* =====================================
   PERFORMANCE RATING
===================================== */

function getRating(accuracy) {

    if (accuracy >= 90) {
        return {
            title: "Master Explorer 🏆",
            message: "Outstanding work! You have excellent world knowledge."
        };
    }

    if (accuracy >= 75) {
        return {
            title: "Geography Expert 🌍",
            message: "Fantastic performance! You know your world well."
        };
    }

    if (accuracy >= 60) {
        return {
            title: "World Learner 🧭",
            message: "Good progress! Keep exploring and learning."
        };
    }

    if (accuracy >= 40) {
        return {
            title: "Curious Traveller ✈️",
            message: "You're getting there. Every quiz teaches you something."
        };
    }

    return {
        title: "Beginner Explorer 🌱",
        message: "Every expert starts somewhere. Keep learning!"
    };

}


/* =====================================
   CATEGORY PERFORMANCE REPORT
===================================== */

function showCategoryPerformance() {

    const container =
        document.getElementById("category-performance");

    const categoryNames = {
        flags: "🏳️ World Flags",
        capitals: "🏙️ Capital Cities",
        specialities: "✨ Country Facts",
        landmarks: "🏛️ Landmarks"
    };

    const performance = {};

    gameQuestions.forEach(question => {

        const category = question[0];

        if (!performance[category]) {
            performance[category] = {
                total: 0,
                correct: 0
            };
        }

        performance[category].total++;

    });


    // Count correct answers by category.
    // The question list is in quiz order, so we store
    // each answer result separately during the quiz.

    gameQuestions.forEach((question, index) => {

        if (answerHistory[index] === true) {
            performance[question[0]].correct++;
        }

    });


    let html = "<h3>📊 Your Category Report</h3>";

    Object.keys(performance).forEach(category => {

        const data = performance[category];

        const percentage = Math.round(
            (data.correct / data.total) * 100
        );

        let comment;

        if (percentage >= 80) {
            comment = "Excellent knowledge!";
        } else if (percentage >= 50) {
            comment = "Good effort. Keep improving!";
        } else {
            comment = "A good topic to practise more.";
        }

        html += `
            <div class="performance-row">

                <div class="performance-heading">
                    <span>${categoryNames[category]}</span>
                    <span>${data.correct}/${data.total} correct · ${percentage}%</span>
                </div>

                <div class="performance-track">
                    <div class="performance-fill"
                        style="width: ${percentage}%">
                    </div>
                </div>

                <p class="performance-comment">
                    ${comment}
                </p>

            </div>
        `;

    });

    container.innerHTML = html;

}


/* =====================================
   ANSWER HISTORY
===================================== */

let answerHistory = [];


/* =====================================
   SHOW RESULTS
===================================== */

function showResults() {

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    const accuracy = Math.round(
        (correctAnswers / gameQuestions.length) * 100
    );

    const rating = getRating(accuracy);

    document.getElementById("result-title").textContent =
        rating.title;

    document.getElementById("result-message").textContent =
        rating.message;

    document.getElementById("final-score").textContent =
        score;

    document.getElementById("correct-count").textContent =
        correctAnswers;

    document.getElementById("wrong-count").textContent =
        wrongAnswers;

    document.getElementById("accuracy").textContent =
        accuracy + "%";


    showCategoryPerformance();


    // PERSONAL BEST

    const bestKey =
        `geoquest_best_${selectedCategory}_${selectedDifficulty}`;

    let personalBest =
        Number(localStorage.getItem(bestKey)) || 0;

    if (score > personalBest) {

        personalBest = score;

        localStorage.setItem(bestKey, personalBest);

    }

    document.getElementById("personal-best").textContent =
        personalBest;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   EXIT QUIZ
===================================== */

document.getElementById("exit-btn")
    .addEventListener("click", () => {

        const confirmExit =
            confirm("Are you sure you want to leave this quiz?");

        if (confirmExit) {

            quizSection.classList.add("hidden");
            playSection.classList.remove("hidden");

            window.scrollTo({
                top: playSection.offsetTop,
                behavior: "smooth"
            });

        }

    });


/* =====================================
   PLAY AGAIN
===================================== */

document.getElementById("play-again-btn")
    .addEventListener("click", () => {

        answerHistory = [];

        startQuiz();

    });


/* =====================================
   BACK TO HOME
===================================== */

document.getElementById("home-btn")
    .addEventListener("click", () => {

        resultSection.classList.add("hidden");
        playSection.classList.remove("hidden");

        window.scrollTo({
            top: playSection.offsetTop,
            behavior: "smooth"
        });

    });


/* =====================================
   START BUTTON
===================================== */

startBtn.addEventListener("click", () => {

    answerHistory = [];

    startQuiz();

});


/* =====================================
   RECORD ANSWERS
===================================== */

// Keep the answer history in quiz order.
const originalCheckAnswer = checkAnswer;

checkAnswer = function(button, answer, question) {

    if (answered) return;

    const isCorrect = answer === question[2];

    originalCheckAnswer(button, answer, question);

    answerHistory[currentQuestion] = isCorrect;

};
