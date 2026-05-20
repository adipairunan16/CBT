const questionText = document.getElementById('questionText');

const optionsContainer = document.getElementById('options');

const timer = document.getElementById('timer');

const nextButton = document.querySelector('.next');

let questions = [];

let currentQuestion = 0;

let score = 0;

let selectedAnswer = '';

/* TIMER */

let timeLeft = 1800;

const countdown = setInterval(() => {

    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60;

    if(seconds < 10){
        seconds = '0' + seconds;
    }

    timer.innerHTML = `${minutes}:${seconds}`;

    timeLeft--;

    if(timeLeft < 0){

        clearInterval(countdown);

        finishQuiz();

    }

},1000);

/* AMBIL SOAL */

async function loadQuestions(){

    try{

        const response = await fetch('/api/questions');

        questions = await response.json();

        showQuestion();

    }catch(err){

        console.log(err);

    }

}

/* TAMPILKAN SOAL */

function showQuestion(){

    const question = questions[currentQuestion];

    document.querySelector('.question-number').innerHTML =
    `Soal ${currentQuestion + 1}`;

    questionText.innerHTML = question.question;

    optionsContainer.innerHTML = '';

    question.options.forEach((option) => {

        const button = document.createElement('button');

        button.classList.add('option');

        button.innerHTML = option;

        button.onclick = () => selectAnswer(button, option);

        optionsContainer.appendChild(button);

    });

}

/* PILIH JAWABAN */

function selectAnswer(button, option){

    selectedAnswer = option;

    const buttons = document.querySelectorAll('.option');

    buttons.forEach(btn => {

        btn.style.background = '#0f172a';

    });

    button.style.background = '#0ea5e9';

}

/* NEXT SOAL */

nextButton.addEventListener('click', () => {

    checkAnswer();

    currentQuestion++;

    if(currentQuestion < questions.length){

        showQuestion();

    }else{

        finishQuiz();

    }

});

/* CEK JAWABAN */

function checkAnswer(){

    if(selectedAnswer === questions[currentQuestion].answer){

        score++;

    }

}

/* SELESAI QUIZ */

async function finishQuiz(){

    const student =
    JSON.parse(localStorage.getItem('student'));

    try{

        await fetch('/api/results/add',{

            method:'POST',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({

                studentName:student.name,

                nisn:student.nisn,

                score:score,

                total:questions.length

            })

        });

    }catch(err){

        console.log(err);

    }

    localStorage.setItem('score', score);

    localStorage.setItem('total', questions.length);

    window.location.href = 'result.html';

}

/* LOAD */

loadQuestions();