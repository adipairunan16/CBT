/* =========================
   LOGIN SISWA
========================= */

const loginForm =
document.getElementById('loginForm');

loginForm.addEventListener('submit',
async function(e){

    e.preventDefault();

    const nisn =
    document.getElementById('nisn').value;

    const password =
    document.getElementById('password').value;

    try{

        const response =
        await fetch('/api/users/login',{

            method:'POST',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({

                nisn,
                password

            })

        });

        const data =
        await response.json();

        if(response.ok){

            localStorage.setItem(
                'student',
                JSON.stringify(data.user)
            );

            window.location.href =
            'quiz.html';

        }else{

            alert(data.message);

        }

    }catch(err){

        console.log(err);

    }

});

/* =========================
   LOGIN GURU
========================= */

const guruForm =
document.getElementById('guruForm');

guruForm.addEventListener('submit',
async function(e){

    e.preventDefault();

    const username =
    document.getElementById('guruUsername').value;

    const password =
    document.getElementById('guruPassword').value;

    try{

        const response =
        await fetch('/api/gurus/login',{

            method:'POST',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({

                username,
                password

            })

        });

        const data =
        await response.json();

        if(response.ok){

            localStorage.setItem(
                'guru',
                JSON.stringify(data.guru)
            );

            window.location.href =
            'admin.html';

        }else{

            alert(data.message);

        }

    }catch(err){

        console.log(err);

    }

});

/* =========================
   TAB MENU
========================= */

function showStudent(){

    document.getElementById('loginForm')
    .style.display = 'flex';

    document.getElementById('guruForm')
    .style.display = 'none';

    document.getElementById('studentTab')
    .classList.add('active');

    document.getElementById('guruTab')
    .classList.remove('active');

}

function showGuru(){

    document.getElementById('loginForm')
    .style.display = 'none';

    document.getElementById('guruForm')
    .style.display = 'flex';

    document.getElementById('studentTab')
    .classList.remove('active');

    document.getElementById('guruTab')
    .classList.add('active');

}
/* =========================
   POPUP GURU
========================= */

function openGuruLogin(){

    document.getElementById('guruPopup')
    .style.display = 'flex';

}

function closeGuruLogin(){

    document.getElementById('guruPopup')
    .style.display = 'none';

}