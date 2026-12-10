
const loginForm = document.getElementById('loginForm');
const feedback = document.getElementById('feedback');

loginForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (password.length < 6) {
        feedback.style.color = '#ff3939';
        feedback.textContent = 'Senha inválida. Verifique seus dados.';
        return;
    }

    feedback.style.color = '#36d68a';
    feedback.textContent = 'Entrando na pista...';

    setTimeout(function() {
        window.location.href = 'home.html';
    }, 800);

});

document.getElementById('forgotPassword').addEventListener('click', function() {

    feedback.style.color = '#ffffff';
    feedback.textContent = 'A recuperação de senha estará disponível em breve.';

});
