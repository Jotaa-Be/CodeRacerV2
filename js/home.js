document.addEventListener('DOMContentLoaded', () => {
    // ELEMENTOS DA TELA
    const playButton = document.getElementById('playButton') || document.querySelector('.btn-play, .btn-primary');
    const rankingButton = document.getElementById('rankingButton') || document.querySelector('.btn-ranking, .btn-secondary');
    const playerName = document.getElementById('playerName');
    const coinCount = document.getElementById('coinCount');

    // CARREGAR DADOS DO JOGADOR
    try {
        const savedPlayer = localStorage.getItem('codeRacerUser');
        if (savedPlayer && playerName) {
            const player = JSON.parse(savedPlayer);
            if (player.username) {
                playerName.textContent = player.username.toUpperCase();
            }
        }
    } catch (e) {
        console.warn('Erro ao ler usuário:', e);
    }

    // ATUALIZAR SALDO DE MOEDAS
    const savedCoins = localStorage.getItem('codeRacerCoins');
    if (savedCoins && coinCount) {
        coinCount.textContent = savedCoins;
    }

    // APLICAR COR DO CARRO SALVA NA GARAGEM
    try {
        const savedGarage = JSON.parse(localStorage.getItem('codeRacerGarage'));
        const homeCarBody = document.querySelector('.race-car path[fill="#e10600"], #homeCarBody');
        if (savedGarage && homeCarBody && savedGarage.carColor) {
            homeCarBody.setAttribute('fill', savedGarage.carColor);
        }
    } catch (e) {
        console.warn('Erro ao ler garagem:', e);
    }

    // BOTÃO JOGAR
    if (playButton) {
        playButton.addEventListener('click', (event) => {
            event.preventDefault();
            if (typeof SoundManager !== 'undefined') {
                SoundManager.playSfx('engine');
            }
            setTimeout(() => {
                window.location.href = 'fases.html';
            }, 220);
        });
    }

    // BOTÃO RANKING
    if (rankingButton) {
        rankingButton.addEventListener('click', (event) => {
            event.preventDefault();
            if (typeof SoundManager !== 'undefined') {
                SoundManager.playSfx('click');
            }
            window.location.href = 'ranking.html';
        });
    }
});