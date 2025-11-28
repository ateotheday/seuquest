const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
document.getElementById('show-signup').addEventListener('click',(e)=>{
    e.preventDefault();
    loginForm.style.display='none';
    signupForm.style.display='block';
} );

document.getElementById('show-login').addEventListener('click',(e)=>{
    e.preventDefault();
    signupForm.style.display='none';
    loginForm.style.display='block';
} );    
