// QUESTIONS ARRAY

var questions = [

{
chapter: "Chapter 21 - Changing Case",
question: 'What is the output of "HELLO".toLowerCase()?',
options: ["HELLO", "hello", "Hello", "Error"],
answer: "hello"
},

{
chapter: "Chapter 22 - String Length",
question: 'What is the output of "JavaScript".length?',
options: ["9", "10", "11", "12"],
answer: "10"
},

{
chapter: "Chapter 23 - Finding Segments",
question: 'What does "Hello World".indexOf("World") return?',
options: ["0", "5", "6", "-1"],
answer: "6"
},

{
chapter: "Chapter 24 - Finding a Character",
question: 'What is "JavaScript".charAt(2)?',
options: ["J", "a", "v", "S"],
answer: "v"
},

{
chapter: "Chapter 25 - Replacing Characters",
question: '"Hello".replace("H", "Y") gives:',
options: ["Hello", "Yello", "Hyello", "Error"],
answer: "Yello"
},

{
chapter: "Chapter 26 - Rounding Numbers",
question: "What is Math.round(4.7)?",
options: ["4", "5", "4.7", "6"],
answer: "5"
},

{
chapter: "Chapter 27 - Random Numbers",
question: "What does Math.random() generate?",
options: [
"Only 1",
"A random number from 0 up to but not including 1",
"Only 100",
"A negative number"
],
answer: "A random number from 0 up to but not including 1"
},

{
chapter: "Chapter 28 - Converting Strings",
question: 'What is parseInt("25.8")?',
options: ["25.8", "26", "25", "Error"],
answer: "25"
},

{
chapter: "Chapter 29 - Strings and Numbers",
question: 'What is Number("50")?',
options: ['"50"', "50", "5", "Error"],
answer: "50"
},

{
chapter: "Chapter 30 - Decimal Length",
question: "What is (5.678).toFixed(2)?",
options: ["5.678", "5.67", "5.68", "6"],
answer: "5.68"
},

{
chapter: "Chapter 31 - Current Date and Time",
question: "Which code creates the current date and time?",
options: [
"new Date()",
"Date.nowDate()",
"getDate()",
"new Time()"
],
answer: "new Date()"
},

{
chapter: "Chapter 32 - Extracting Date Parts",
question: "Which method returns the current year?",
options: [
"getDate()",
"getMonth()",
"getFullYear()",
"getDay()"
],
answer: "getFullYear()"
},

{
chapter: "Chapter 33 - Specifying a Date",
question: "Which code creates a date for January 1, 2025?",
options: [
'new Date("2025-01-01")',
"new Date(1)",
"Date(2025)",
"new Date()"
],
answer: 'new Date("2025-01-01")'
},

{
chapter: "Chapter 34 - Changing Date Elements",
question: "Which method changes the year of a date?",
options: [
"getFullYear()",
"setFullYear()",
"getMonth()",
"setDate()"
],
answer: "setFullYear()"
},

{
chapter: "Chapter 35 - Functions",
question: "Which keyword is used to create a function?",
options: [
"loop",
"var",
"function",
"return"
],
answer: "function"
}

];

// GAME VARIABLES

var currentQuestion = 0;
var totalScore = 0;
var selectedQuestions = [];

// START GAME FUNCTION

function startGame() {

    currentQuestion = 0;
    totalScore = 0;

    // Random questions order
    selectedQuestions = [...questions];

    selectedQuestions.sort(function() {
        return Math.random() - 0.5;
    });

    document.getElementById("startScreen").classList.add("hidden");

    document.getElementById("resultScreen").classList.add("hidden");

    document.getElementById("gameScreen").classList.remove("hidden");

    showQuestion();
}

// SHOW QUESTION FUNCTION

function showQuestion() {

    var q = selectedQuestions[currentQuestion];

    document.getElementById("questionNumber").innerText =
    "Question: " + (currentQuestion + 1) + "/15";

    document.getElementById("score").innerText =
    "Score: " + totalScore;

    document.getElementById("chapter").innerText =
    q.chapter;

    document.getElementById("question").innerText =
    q.question;

    document.getElementById("feedback").innerText = "";

    document.getElementById("nextBtn").classList.add("hidden");

    var optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    // Display options

    q.options.forEach(function(option) {

        var btn = document.createElement("button");

        btn.innerText = option;

        btn.className = "option";

        btn.onclick = function() {
            checkAnswer(option, btn);
        };

        optionsDiv.appendChild(btn);

    });

}

// CHECK ANSWER FUNCTION

function checkAnswer(selected, button) {

    var correctAnswer = selectedQuestions[currentQuestion].answer;

    var allButtons = document.querySelectorAll(".option");

    allButtons.forEach(function(btn) {
        btn.disabled = true;
    });

    if (selected === correctAnswer) {

        totalScore = totalScore + 10;

        document.getElementById("feedback").innerText =
        "✅ Correct Answer! +10 Points";

        document.getElementById("feedback").style.color = "green";

    } else {

        document.getElementById("feedback").innerText =
        "❌ Wrong Answer! Correct answer: " + correctAnswer;

        document.getElementById("feedback").style.color = "red";

    }

    document.getElementById("score").innerText =
    "Score: " + totalScore;

    document.getElementById("nextBtn").classList.remove("hidden");

}

// NEXT QUESTION FUNCTION

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < selectedQuestions.length) {

        showQuestion();

    } else {

        showResult();

    }

}

// FINAL RESULT FUNCTION

function showResult() {

    document.getElementById("gameScreen").classList.add("hidden");

    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("result").innerText =
    "Your Score: " + totalScore + " / 150";

    if (totalScore >= 120) {

        document.getElementById("message").innerText =
        "🏆 Excellent! You are a JavaScript Champion!";

    } else if (totalScore >= 80) {

        document.getElementById("message").innerText =
        "👏 Good Job! Keep Practicing!";

    } else {

        document.getElementById("message").innerText =
        "📚 Keep Learning! You Can Do Better!";

    }

}
