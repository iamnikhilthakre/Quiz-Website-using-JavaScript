const quiz = [
    {
        question: "The ” var” and “function” are known as _____________.",
        options: ["Data types", "Keywords", "Prototypes", "Declaration statements"],
        answer: 3
    },
    {
        question: "Which of these is the correct way in which we can call the JavaScript code?",
        options: ["Triggering Event", "Preprocessor", "Function/Method", "RMI"],
        answer: 2
    },
    {
        question: "Which of these functions of the Number Object would format a number with different numbers of digits to the decimals right?",
        options: ["toFixed()", "toExponential()", "toLocaleString()", "toPrecision()"],
        answer: 0
    },
    {
        question: "Out of the following functions of the string object, which one would return the character in any string via the specified number of characters starting at a specified position?",
        options: ["search()", "substr()", "split()", "slice()"],
        answer: 1
    },
    {
        question: "Which of the following is not a valid way to create a new array?",
        options: ["new Array()", "Array.of()", "Array.create()", "[]"],
        answer: 2
    },
    {
        question: "Which of the following is a JavaScript data type?",
        options: ["Integer", "Float", "Number", "Double"],
        answer: 2
    },
    {
        question: "Which method removes the last element from an array?",
        options: ["shift()", "unshift()", "pop()", "push()"],
        answer: 2
    },
    {
        question: "What will the following code output? <endl> console.log(typeof function() {});",
        options: ["object", "function", "undefined", "string"],
        answer: 1
    },
    {
        question: "What is the purpose of the Symbol type?",
        options: ["To create unique identifiers for object properties", "To create new primitive data types", "To create large integers", "To create non-enumerable properties"],
        answer: 0
    },
    {
        question: "What does the reduce method return when applied to an empty array with no initial value?",
        options: ["undefined ", "null", "0", "TypeError"],
        answer: 3
    },
]

let index = 0

let previous = document.querySelector("#previous")
let next = document.querySelector("#next")
let submit = document.querySelector("#submit")

let userAnswers = new Array(quiz.length).fill(null)


//Previous Onclick Effect
previous.addEventListener('click', () => {
    if (index > 0) {
        index--
        showQuestion()
    }
})

//Next Onclick Effect
next.addEventListener('click', () => {
    if (index < quiz.length - 1) {
        index++
        showQuestion()
    }
})

const answers = new Array(quiz.length).fill(null)

const inputRadio = document.getElementsByName('option')

inputRadio.forEach((ele) => {
    ele.addEventListener('change', (e) => {
        answers[index] = Number(e.target.value)
    })
})


function showQuestion() {
    document.querySelector(`#question`).innerHTML = quiz[index].question
    document.querySelector(`#opt1`).innerHTML = quiz[index].options[0]
    document.querySelector(`#opt2`).innerHTML = quiz[index].options[1]
    document.querySelector(`#opt3`).innerHTML = quiz[index].options[2]
    document.querySelector(`#opt4`).innerHTML = quiz[index].options[3]

    //Previous Button
    if (index == 0) {
        previous.style.display = "none"
    } else {
        previous.style.display = "inline-block"
    }

    //Next & Previous Button
    if (index == quiz.length - 1) {
        next.style.display = "none"
        submit.style.display = "inline-block"
    } else {
        next.style.display = "inline-block"
        submit.style.display = "none"
    }
    //Checked function only
    inputRadio.forEach((ele) => {
        if (ele.value == answers[index]) {
            ele.checked = true;
        } else {
            ele.checked = false;
        }
        // ele.checked = ele.value == answers[index]
    });
}

function showResult() {
    clearInterval(timerInterval);

    let result = 0;

    answers.forEach((ele, i) => {
        if (ele === quiz[i].answer) {
            result++;
        }
    });

    // Hide quiz elements
    document.querySelector("#question").style.display = "none";
    const options = document.querySelectorAll(".option");
    for (const opt of options) {
        opt.style.display = "none";
    }

    document.querySelector(".btn-group-custom").style.display = "none";
    document.getElementById("timer").style.display = "none";
    

    // Show result
    document.querySelector("#resultBox").style.display = "block";
    document.querySelector("#scoreText").innerHTML =
        `You scored <strong>${result}</strong> out of <strong>${quiz.length}</strong>`;
}

let timeLeft = (0 * quiz.length); // seconds
let timerInterval;

function startTimer() {
    const timerElement = document.getElementById("timer");

    timerInterval = setInterval(() => {
        timerElement.innerHTML = `Time Left: ${timeLeft}s`;

        if (timeLeft == 0) {
            showResult();
        }

        timeLeft--;
    }, 1000);
}
startTimer()

showQuestion()

