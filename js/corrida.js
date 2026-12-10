// RECUPERA DADOS DA FASE, GARAGEM E DO JOGADOR
const selectedStage = JSON.parse(localStorage.getItem('codeRacerSelectedStage')) || {
    difficulty: 'facil',
    stageId: 1,
    title: 'Variáveis'
};

let playerCoins = parseInt(localStorage.getItem('codeRacerCoins'), 10);
if (isNaN(playerCoins)) playerCoins = 480;

// DADOS DA GARAGEM (Preparado para a próxima etapa!)
// brakeLevel aumenta o tempo de resposta (+2s por nível de freio)
// turboLevel aumenta o bônus de pontuação
// carColor define a cor da carroceria na pista
const garageState = JSON.parse(localStorage.getItem('codeRacerGarage')) || {
    carColor: '#e10600',
    brakeLevel: 0,
    turboLevel: 0
};

// ELEMENTOS DO DOM
const raceStageTitle = document.getElementById('raceStageTitle');
const livesContainer = document.getElementById('livesContainer');
const raceScoreEl = document.getElementById('raceScore');
const raceCoinsEl = document.getElementById('raceCoins');
const questionCounterEl = document.getElementById('questionCounter');
const timerTextEl = document.getElementById('timerText');
const timerFillEl = document.getElementById('timerFill');
const difficultyBadgeEl = document.getElementById('difficultyBadge');

const questionPromptEl = document.getElementById('questionPrompt');
const codeBlockEl = document.getElementById('codeBlock');
const optionsGridEl = document.getElementById('optionsGrid');
const hintButton = document.getElementById('hintButton');
const hintTextEl = document.getElementById('hintText');
const feedbackBanner = document.getElementById('feedbackBanner');
const bannerTitle = document.getElementById('bannerTitle');
const bannerSubtitle = document.getElementById('bannerSubtitle');

const carPlayer = document.getElementById('carPlayer');
const carLeft = document.getElementById('carLeft');
const carRight = document.getElementById('carRight');

// APLICA A COR DO CARRO ESCOLHIDA NA GARAGEM
const playerCarBody = carPlayer.querySelector('path[fill="#e10600"]');
if (playerCarBody && garageState.carColor) {
    playerCarBody.setAttribute('fill', garageState.carColor);
}

// ESTADO DA CORRIDA
const TOTAL_QUESTIONS = 5;
const BASE_TIME_PER_QUESTION = 20; // Tempo padrão atualizado para 20 segundos
const TIME_PER_QUESTION = BASE_TIME_PER_QUESTION + (garageState.brakeLevel * 2);

let raceQuestions = [];
let currentIndex = 0;
let score = 0;
let lives = 3;
let correctAnswers = 0;
let timeLeft = TIME_PER_QUESTION;
let questionTimer = null;
let raceStartTime = Date.now();
let isAnswering = false;

// INICIALIZAÇÃO DO CABEÇALHO
const diffLabels = {
    facil: 'FÁCIL',
    medio: 'MÉDIO',
    dificil: 'DIFÍCIL'
};

raceStageTitle.textContent = `Fase ${selectedStage.stageId} - ${selectedStage.title}`;
difficultyBadgeEl.textContent = diffLabels[selectedStage.difficulty] || 'FÁCIL';
raceCoinsEl.textContent = playerCoins;

// SORTEIA 5 QUESTÕES ALEATÓRIAS SEM REPETIÇÃO DA DIFICULDADE E CATEGORIA EXATAS
function pickRandomQuestions() {
    const diffPool = QUESTION_BANK[selectedStage.difficulty];
    if (!diffPool || !diffPool[selectedStage.stageId]) {
        alert('Categoria não encontrada!');
        window.location.href = 'fases.html';
        return [];
    }

    const categoryPool = diffPool[selectedStage.stageId];

    // Embaralhamento Fisher-Yates
    const shuffled = [...categoryPool];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, TOTAL_QUESTIONS);
}

function updateLivesUI() {
    const hearts = livesContainer.querySelectorAll('.heart');
    hearts.forEach((h, idx) => {
        h.classList.toggle('active', idx < lives);
    });
}

function updateCarsPosition() {
    const playerTop = Math.max(24, 66 - correctAnswers * 8);
    const leftTop = Math.min(82, 34 + correctAnswers * 9);
    const rightTop = Math.min(80, 38 + correctAnswers * 8);

    carPlayer.style.top = `${playerTop}%`;
    carLeft.style.top = `${leftTop}%`;
    carRight.style.top = `${rightTop}%`;
}

function startQuestionTimer() {
    clearInterval(questionTimer);
    timeLeft = TIME_PER_QUESTION;
    timerTextEl.textContent = `${timeLeft}s`;
    timerFillEl.style.width = '100%';
    timerFillEl.style.backgroundColor = '#ffcc00';

    questionTimer = setInterval(() => {
        timeLeft--;
        timerTextEl.textContent = `${timeLeft}s`;
        const pct = (timeLeft / TIME_PER_QUESTION) * 100;
        timerFillEl.style.width = `${pct}%`;

        if (timeLeft <= 5) {
            timerFillEl.style.backgroundColor = '#e10600';
        }

        if (timeLeft <= 0) {
            clearInterval(questionTimer);
            if (typeof SoundManager !== 'undefined') SoundManager.playSfx('wrong');
            handleAnswer(-1, true);
        }
    }, 1000);
}

if (typeof SoundManager !== 'undefined') {
    SoundManager.playMusic('bgmRace');
}

function loadQuestion() {
    isAnswering = false;
    feedbackBanner.classList.add('hidden');
    hintTextEl.textContent = '';
    hintButton.disabled = false;

    const q = raceQuestions[currentIndex];
    questionCounterEl.textContent = `Pergunta ${currentIndex + 1} de ${TOTAL_QUESTIONS}`;
    questionPromptEl.textContent = q.prompt;
    codeBlockEl.textContent = q.code;

    optionsGridEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.innerHTML = `
            <span class="option-letter">${letters[idx]}</span>
            <span>${optText}</span>
        `;
        btn.addEventListener('click', () => handleAnswer(idx, false));
        optionsGridEl.appendChild(btn);
    });

    startQuestionTimer();
}

function showBanner(type, title, subtitle) {
    feedbackBanner.className = `feedback-banner ${type}`;
    bannerTitle.textContent = title;
    bannerSubtitle.textContent = subtitle;
}

function handleAnswer(selectedIndex, isTimeout) {
    if (isAnswering) return;
    isAnswering = true;
    clearInterval(questionTimer);
    hintButton.disabled = true;

    const q = raceQuestions[currentIndex];
    const buttons = optionsGridEl.querySelectorAll('.option-btn');
    buttons.forEach(b => (b.disabled = true));

    const isCorrect = selectedIndex === q.answer;

    if (isCorrect) {
        if (typeof SoundManager !== 'undefined') SoundManager.playSfx('correct');
        buttons[selectedIndex].classList.add('correct');
        const speedBonus = timeLeft >= 14 ? 20 : 0;
        const turboBonus = garageState.turboLevel * 15;
        const gained = 100 + speedBonus + turboBonus;
        score += gained;
        correctAnswers++;
        raceScoreEl.textContent = score;

        showBanner(
            'success',
            `ACERTOU! +${gained}`,
            speedBonus > 0 ? 'Resposta relâmpago! Bônus de velocidade!' : 'Excelente! Você ganhou posição na pista!'
        );
        updateCarsPosition();
    } else {
        if (typeof SoundManager !== 'undefined') SoundManager.playSfx('wrong');
        if (selectedIndex >= 0 && buttons[selectedIndex]) {
            buttons[selectedIndex].classList.add('wrong');
        }
        buttons[q.answer].classList.add('correct');

        lives--;
        updateLivesUI();

        showBanner(
            'error',
            isTimeout ? 'TEMPO ESGOTADO! -1 vida' : 'ERROU! -1 vida',
            'Atenção na sintaxe! Os rivais se aproximaram.'
        );
    }

    setTimeout(() => {
        if (lives <= 0) {
            finishGameOver();
            return;
        }

        currentIndex++;
        if (currentIndex < TOTAL_QUESTIONS) {
            loadQuestion();
        } else {
            finishVictory();
        }
    }, 1500);
}

// BOTÃO DE DICA
hintButton.addEventListener('click', () => {
    const q = raceQuestions[currentIndex];
    hintButton.disabled = true;
    score = Math.max(0, score - 20);
    raceScoreEl.textContent = score;
    hintTextEl.textContent = q.hint;

    const buttons = Array.from(optionsGridEl.querySelectorAll('.option-btn'));
    const wrongButtons = buttons.filter((_, idx) => idx !== q.answer);
    if (wrongButtons.length > 0) {
        const randomWrong = wrongButtons[Math.floor(Math.random() * wrongButtons.length)];
        randomWrong.classList.add('eliminated');
    }
});

// VITÓRIA NA FASE E DESBLOQUEIO DE PROGRESSO
function finishVictory() {
    if (typeof SoundManager !== 'undefined') {
        SoundManager.stopMusic();
        SoundManager.playSfx('victory');
    }
    const elapsedSeconds = Math.floor((Date.now() - raceStartTime) / 1000);
    const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
    const secs = String(elapsedSeconds % 60).padStart(2, '0');

    const accuracy = Math.round((correctAnswers / TOTAL_QUESTIONS) * 100);
    const coinsEarned = 40 + correctAnswers * 10;

    const starsCount = lives === 3 ? 3 : lives === 2 ? 2 : 1;
    const starSpans = document.querySelectorAll('#starsRow span');
    starSpans.forEach((s, idx) => s.classList.toggle('lit', idx < starsCount));

    document.getElementById('finalScoreVictory').textContent = score;
    document.getElementById('finalTime').textContent = `${mins}:${secs}`;
    document.getElementById('finalAccuracy').textContent = `${accuracy}%`;
    document.getElementById('finalCoinsEarned').textContent = `+${coinsEarned}`;

    playerCoins += coinsEarned;
    localStorage.setItem('codeRacerCoins', playerCoins);

    const progress = JSON.parse(localStorage.getItem('codeRacerProgress')) || {
        facil: 1,
        medio: 0,
        dificil: 0
    };

    const currentDiff = selectedStage.difficulty;
    const nextStageId = selectedStage.stageId + 1;

    if (nextStageId <= 5) {
        if (nextStageId > (progress[currentDiff] || 1)) {
            progress[currentDiff] = nextStageId;
        }
    } else {
        // Concluiu a Fase 5: desbloqueia o próximo circuito!
        if (currentDiff === 'facil' && (progress.medio || 0) === 0) {
            progress.medio = 1;
        } else if (currentDiff === 'medio' && (progress.dificil || 0) === 0) {
            progress.dificil = 1;
        }
    }

    localStorage.setItem('codeRacerProgress', JSON.stringify(progress));
    document.getElementById('victoryModal').classList.remove('hidden');
}

// DERROTA
function finishGameOver() {
    if (typeof SoundManager !== 'undefined') {
        SoundManager.stopMusic();
        SoundManager.playSfx('gameover');
    }
    document.getElementById('gameOverStageLabel').textContent = `Fase ${selectedStage.stageId} - ${selectedStage.title}`;
    document.getElementById('finalScoreGameOver').textContent = score;
    document.getElementById('gameOverModal').classList.remove('hidden');
}

// BOTÕES DE NAVEGAÇÃO
document.getElementById('exitRaceBtn').addEventListener('click', () => {
    clearInterval(questionTimer);
    window.location.href = 'fases.html';
});

document.getElementById('nextStageBtn').addEventListener('click', () => {
    window.location.href = 'fases.html';
});

document.getElementById('repeatVictoryBtn').addEventListener('click', () => {
    window.location.reload();
});

document.getElementById('retryBtn').addEventListener('click', () => {
    window.location.reload();
});

document.getElementById('menuBtn').addEventListener('click', () => {
    window.location.href = 'home.html';
});

// INICIA A CORRIDA
raceQuestions = pickRandomQuestions();
if (raceQuestions.length > 0) {
    loadQuestion();
}