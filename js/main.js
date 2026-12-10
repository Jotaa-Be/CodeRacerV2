
const registerForm = document.getElementById('registerForm');
const feedback = document.getElementById('feedback');

registerForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (username.length < 3) {
        feedback.style.color = '#ff3939';
        feedback.textContent = 'Seu nome precisa ter pelo menos 3 caracteres.';
        return;
    }

    if (password.length < 6) {
        feedback.style.color = '#ff3939';
        feedback.textContent = 'Sua senha precisa ter pelo menos 6 caracteres.';
        return;
    }

    const player = {
        username: username,
        email: email
    };

    localStorage.setItem('codeRacerUser', JSON.stringify(player));

    feedback.style.color = '#36d68a';
    feedback.textContent = 'Cadastro realizado! Indo para o login...';

    setTimeout(function() {
        window.location.href = 'login.html';
    }, 1000);

});
