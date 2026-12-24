console.log("Nasa mala prica je ucitana♡");

const pocetak=new Date(2026, 7, 25, 0, 0, 0);

function Brojac(){
    const sad=new Date();
    let razlika= sad-pocetak;

    razlika=Math.max(0, razlika);

    const dani=Math.floor(razlika/(1000*60*60*24));

    const sati=Math.floor((razlika/(1000*60*60))%24);

    const minuti=Math.floor((razlika/(1000*60)%60));

    const sekunde=Math.floor((razlika/1000)%60);

    document.getElementById("days").textContent=dani;
    document.getElementById("hours").textContent=sati;
    document.getElementById("minutes").textContent=minuti;
    document.getElementById("seconds").textContent=sekunde;
}
    Brojac();

   setInterval(Brojac, 1000);


   const unlockButton = document.getElementById("unlockQuiz");
const dateInput = document.getElementById("firstKissDate");
const dateError = document.getElementById("dateError");

const quizLock = document.getElementById("quizLock");
const quizContainer = document.getElementById("quizContainer");
const quizResult = document.getElementById("quizResult");

unlockButton.addEventListener("click", function () {

    if (dateInput.value === "2026-08-25") {

        quizLock.style.display = "none";
        quizContainer.style.display = "block";

        showQuestion();

    } else {

        dateError.textContent =
            "Hmm... izgleda da moraš još malo da razmisliš. 🤭";

    }

});


// =====================================
// 2. PITANJA I ODGOVORI
// =====================================

const questions = [

    {
        question: "Gde smo se prvi put upoznali?",
        answers: [
            "Na koncertu",
            "Na svadbi",
            "U kafiću"
        ],
        correct: 1
    },

    {
        question: "Šta sam radila kada si mi prvi put prišao?",
        answers: [
            "Igrala",
            "Kačila cveće gostima",
            "Sedela za stolom"
        ],
        correct: 0
    },

    {
        question: "Koliko smo se dopisivali pre prvog dejta?",
        answers: [
            "Nedelju dana",
            "Mesec dana",
            "Tri meseca"
        ],
        correct: 1
    },

    {
        question: "Gde smo otišli na prvi dejt?",
        answers: [
            "U bioskop",
            "Na limunadu u poslastičarnicu, pa na kafu u Gelato",
            "Na večeru"
        ],
        correct: 1
    },

    {
        question: "Šta si mi dao kada mi je bilo hladno?",
        answers: [
            "Duks",
            "Jaknu",
            "Ćebe"
        ],
        correct: 1
    },

    {
        question: "Na čijem koncertu smo bili u decembru?",
        answers: [
            "Vlado Georgiev",
            "Željko Joksimović",
            "Saša Kovačević"
        ],
        correct: 0
    },

    {
        question: "Koji dres si mi poklonio?",
        answers: [
            "Real Madrid",
            "Füchse Berlin",
            "Crvena Zvezda"
        ],
        correct: 1
    }

];


// =====================================
// 3. PROMENLJIVE KVIZA
// =====================================

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("question");
const answersDiv = document.getElementById("answers");
const nextButton = document.getElementById("nextQuestion");


// =====================================
// 4. PRIKAZ PITANJA
// =====================================

function showQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Pitanje ${currentQuestion + 1} / ${questions.length}`;

    questionText.textContent = q.question;

    answersDiv.innerHTML = "";

    nextButton.style.display = "none";

    q.answers.forEach(function (answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("quiz-answer");

        button.addEventListener("click", function () {

            if (answered) return;

            answered = true;

            const allButtons =
                answersDiv.querySelectorAll("button");

            allButtons.forEach(function (btn) {
                btn.disabled = true;
            });

            if (index === q.correct) {

                score++;

                button.classList.add("correct");

            } else {

                button.classList.add("wrong");

                allButtons[q.correct].classList.add("correct");

            }

            nextButton.style.display = "block";

        });

        answersDiv.appendChild(button);

    });

}


// =====================================
// 5. SLEDEĆE PITANJE
// =====================================

nextButton.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// =====================================
// 6. REZULTAT
// =====================================

function showResult() {

    quizContainer.style.display = "none";
    quizResult.style.display = "block";

    document.getElementById("score").textContent =
        `Osvojio si ${score} / ${questions.length} poena!`;

    let message;

    if (score === 7) {

        message = "Bravo srecooo! 🤎";

    } else if (score >= 5) {

        message = "Moze da prodje🤎";

    } else if (score >= 3) {

        message = "Vec zaboravljeno...";

    } else {

        message = "Bez komentara sam.";

    }

    document.getElementById("resultMessage").textContent = message;

    document.getElementById("reward").style.display = "block";

}


// =====================================
// 7. PREUZIMANJE NAGRADE
// =====================================

const claimReward = document.getElementById("claimReward");

claimReward.addEventListener("click", function () {

    document.getElementById("rewardMessage").style.display = "block";

    claimReward.style.display = "none";

});

