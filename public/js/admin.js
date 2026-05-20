async function addQuestion(){

    const question = document.getElementById('question').value;

    const option1 = document.getElementById('option1').value;

    const option2 = document.getElementById('option2').value;

    const option3 = document.getElementById('option3').value;

    const option4 = document.getElementById('option4').value;

    const answer = document.getElementById('answer').value;

    try{

        const response = await fetch('/api/questions/add',{

            method:'POST',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({

                question,

                options:[
                    option1,
                    option2,
                    option3,
                    option4
                ],

                answer

            })

        });

        const data = await response.json();

        alert(data.message);

        loadQuestions();

    }catch(err){

        console.log(err);

    }

}

async function loadQuestions(){

    const questionList =
    document.getElementById('questionList');

    const response =
    await fetch('/api/questions');

    const questions =
    await response.json();

    questionList.innerHTML = '';

    questions.forEach((q,index) => {

        questionList.innerHTML += `

<div class="question-item">

    <h3>
        ${index + 1}. ${q.question}
    </h3>

    <p>A. ${q.options[0]}</p>

    <p>B. ${q.options[1]}</p>

    <p>C. ${q.options[2]}</p>

    <p>D. ${q.options[3]}</p>

    <br>

    <p>
        <b>Jawaban:</b>
        ${q.answer}
    </p>

</div>

`;

    });

}

loadQuestions();
function logout(){

    localStorage.removeItem('guru');
    localStorage.removeItem('student');

    window.location.href = '/index.html';

}

const guru = JSON.parse(localStorage.getItem('guru'));

if(!guru){
    window.location.href = '/index.html';
}