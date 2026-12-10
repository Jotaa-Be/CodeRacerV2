// ELEMENTOS DO DOM
const podiumSection = document.getElementById('podiumSection');
const leaderboardList = document.getElementById('leaderboardList');
const playerStickyRank = document.getElementById('playerStickyRank');
const rankTabs = document.querySelectorAll('.rank-tab');

// DADOS REAIS DO JOGADOR SALVOS NO NAVEGADOR
const userData = JSON.parse(localStorage.getItem('codeRacerUser')) || { username: 'PILOTO' };
const progressData = JSON.parse(localStorage.getItem('codeRacerProgress')) || { facil: 1, medio: 0, dificil: 0 };
const garageData = JSON.parse(localStorage.getItem('codeRacerGarage')) || { brakeLevel: 0, turboLevel: 0 };
const coins = parseInt(localStorage.getItem('codeRacerCoins'), 10) || 480;
const savedAvatar = localStorage.getItem('codeRacerAvatar');

// CALCULA A PONTUAÇÃO DO JOGADOR EM CADA CATEGORIA
function getPlayerScores() {
    const facilDone = Math.max(0, Math.min(5, (progressData.facil || 1) - 1 + (progressData.medio > 0 ? 1 : 0)));
    const medioDone = progressData.medio > 0
        ? Math.max(0, Math.min(5, progressData.medio - 1 + (progressData.dificil > 0 ? 1 : 0)))
        : 0;
    const dificilDone = progressData.dificil > 0
        ? Math.max(0, Math.min(5, progressData.dificil - 1))
        : 0;

    const upgradesBonus = ((garageData.brakeLevel || 0) + (garageData.turboLevel || 0)) * 90;

    const facilPts = facilDone * 320 + Math.floor(coins * 0.2);
    const medioPts = medioDone * 480 + Math.floor(upgradesBonus * 0.5);
    const dificilPts = dificilDone * 650 + upgradesBonus;
    const geralPts = facilPts + medioPts + dificilPts + coins;

    return {
        geral: geralPts,
        facil: facilPts,
        medio: medioPts,
        dificil: dificilPts,
        stagesDone: facilDone + medioDone + dificilDone
    };
}

// PILOTOS COMPETIDORES DA TEMPORADA
const rivalPilots = [
    { name: 'ADA_LOVELACE', title: 'Lenda do Algoritmo', geral: 4850, facil: 1620, medio: 1750, dificil: 1480 },
    { name: 'TURING_GT', title: 'Mestre da Lógica', geral: 4120, facil: 1500, medio: 1420, dificil: 1200 },
    { name: 'GRACE_HOPPER', title: 'Bug Hunter Pro', geral: 3490, facil: 1380, medio: 1180, dificil: 930 },
    { name: 'LINUS_TURBO', title: 'Piloto Kernel', geral: 2780, facil: 1150, medio: 960, dificil: 670 },
    { name: 'DEV_NINJA', title: 'Corredor Ágil', geral: 2150, facil: 980, medio: 720, dificil: 450 },
    { name: 'BYTE_RACER', title: 'Piloto de Testes', geral: 1480, facil: 760, medio: 480, dificil: 240 },
    { name: 'SYNTAX_JR', title: 'Novato da Pista', geral: 790, facil: 520, medio: 210, dificil: 60 }
];

function getInitials(name) {
    return (name || 'CR').replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'CR';
}

function renderAvatarHtml(pilot) {
    if (pilot.isUser && pilot.avatar) {
        return `<img src="${pilot.avatar}" alt="${pilot.name}">`;
    }
    return `<span>${getInitials(pilot.name)}</span>`;
}

function renderRanking(filter = 'geral') {
    const scores = getPlayerScores();
    const playerName = (userData.username || 'PILOTO').toUpperCase();

    // Monta a lista unificada com o jogador e ordena por pontos
    const allPilots = rivalPilots.map(r => ({
        name: r.name,
        title: r.title,
        points: r[filter],
        isUser: false
    }));

    allPilots.push({
        name: playerName,
        title: `Você • ${scores.stagesDone}/15 fases`,
        points: scores[filter],
        isUser: true,
        avatar: savedAvatar
    });

    allPilots.sort((a, b) => b.points - a.points);

    // Atribui posição real (1º, 2º, 3º...)
    allPilots.forEach((p, index) => {
        p.rank = index + 1;
    });

    // 1. RENDERIZA O PÓDIO (Ordem visual: 2º na esquerda, 1º no centro, 3º na direita)
    const top1 = allPilots[0];
    const top2 = allPilots[1];
    const top3 = allPilots[2];

    const podiumOrder = [
        { pilot: top2, slotClass: 'second', crown: '' },
        { pilot: top1, slotClass: 'first', crown: '👑' },
        { pilot: top3, slotClass: 'third', crown: '' }
    ];

    podiumSection.innerHTML = podiumOrder.map(item => `
        <div class="podium-slot ${item.slotClass}">
            ${item.crown ? `<span class="podium-crown">${item.crown}</span>` : ''}
            <div class="podium-avatar">
                ${renderAvatarHtml(item.pilot)}
            </div>
            <span class="podium-name">${item.pilot.isUser ? `${item.pilot.name} (VOCÊ)` : item.pilot.name}</span>
            <span class="podium-pts">${item.pilot.points} pts</span>
            <div class="podium-pedestal">${item.pilot.rank}º</div>
        </div>
    `).join('');

    // 2. RENDERIZA DO 4º LUGAR EM DIANTE
    const restPilots = allPilots.slice(3);
    leaderboardList.innerHTML = restPilots.map(pilot => `
        <div class="rank-row ${pilot.isUser ? 'is-user' : ''}">
            <span class="rank-pos">${pilot.rank}º</span>
            <div class="rank-avatar">
                ${renderAvatarHtml(pilot)}
            </div>
            <div class="rank-pilot-info">
                <strong class="rank-pilot-name">${pilot.name} ${pilot.isUser ? '(VOCÊ)' : ''}</strong>
                <span class="rank-pilot-meta">${pilot.title}</span>
            </div>
            <span class="rank-score">${pilot.points} pts</span>
        </div>
    `).join('');

    // 3. ATUALIZA O CARTÃO FIXO DO JOGADOR
    const currentUser = allPilots.find(p => p.isUser);
    playerStickyRank.innerHTML = `
        <div class="sticky-left">
            <span class="sticky-badge">#${currentUser.rank}</span>
            <div class="sticky-info">
                <strong>${currentUser.name}</strong>
                <span>Sua posição no ranking ${filter.toUpperCase()}</span>
            </div>
        </div>
        <span class="sticky-points">${currentUser.points} pts</span>
    `;
}

// EVENTOS DAS ABAS
rankTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        rankTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        if (typeof SoundManager !== 'undefined') SoundManager.playSfx('click');
        renderRanking(tab.dataset.filter);
    });
});

renderRanking('geral');