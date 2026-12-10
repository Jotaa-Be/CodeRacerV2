// ELEMENTOS DO DOM
const avatarUpload = document.getElementById('avatarUpload');
const avatarImage = document.getElementById('avatarImage');
const avatarInitials = document.getElementById('avatarInitials');
const pilotNameInput = document.getElementById('pilotNameInput');
const saveNameBtn = document.getElementById('saveNameBtn');
const pilotRankTitle = document.getElementById('pilotRankTitle');
const xpBarFill = document.getElementById('xpBarFill');
const xpLabel = document.getElementById('xpLabel');

const statStagesCompleted = document.getElementById('statStagesCompleted');
const statCoins = document.getElementById('statCoins');
const statUpgrades = document.getElementById('statUpgrades');
const statCircuit = document.getElementById('statCircuit');
const achievementsList = document.getElementById('achievementsList');

const sfxToggle = document.getElementById('sfxToggle');
const bgmToggle = document.getElementById('bgmToggle');
const resetProgressBtn = document.getElementById('resetProgressBtn');
const logoutBtn = document.getElementById('logoutBtn');

// CARREGA DADOS SALVOS DO JOGADOR
let userData = JSON.parse(localStorage.getItem('codeRacerUser')) || { username: 'PILOTO' };
const progressData = JSON.parse(localStorage.getItem('codeRacerProgress')) || { facil: 1, medio: 0, dificil: 0 };
const garageData = JSON.parse(localStorage.getItem('codeRacerGarage')) || { brakeLevel: 0, turboLevel: 0 };
const coins = parseInt(localStorage.getItem('codeRacerCoins'), 10) || 480;
const savedAvatar = localStorage.getItem('codeRacerAvatar');

// 1. RENDERIZA NOME E FOTO DE PERFIL
function updateAvatarUI(name, base64Img) {
    if (base64Img) {
        avatarImage.src = base64Img;
        avatarImage.classList.remove('hidden');
        avatarInitials.classList.add('hidden');
    } else {
        avatarImage.classList.add('hidden');
        avatarInitials.classList.remove('hidden');
        avatarInitials.textContent = (name || 'CR').slice(0, 2).toUpperCase();
    }
}

pilotNameInput.value = userData.username || 'PILOTO';
updateAvatarUI(pilotNameInput.value, savedAvatar);

// Upload de foto do computador com redimensionamento automático (200x200) para caber no localStorage
avatarUpload.addEventListener('change', function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const canvas = document.createElement('canvas');
            const size = 200;
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');

            // Corte quadrado centralizado
            const minSide = Math.min(img.width, img.height);
            const sx = (img.width - minSide) / 2;
            const sy = (img.height - minSide) / 2;

            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);

            localStorage.setItem('codeRacerAvatar', compressedDataUrl);
            updateAvatarUI(pilotNameInput.value, compressedDataUrl);
            SoundManager.playSfx('click');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

// Salvar edição do nome
saveNameBtn.addEventListener('click', function () {
    const cleanName = pilotNameInput.value.trim();
    if (!cleanName) return;

    userData.username = cleanName;
    localStorage.setItem('codeRacerUser', JSON.stringify(userData));
    updateAvatarUI(cleanName, localStorage.getItem('codeRacerAvatar'));
    SoundManager.playSfx('click');
    alert('Nome do piloto atualizado!');
});

// 2. CALCULA ESTATÍSTICAS E NÍVEL
function calculateStats() {
    // Fases concluídas: cada circuito tem 5 fases; se facil === 3, concluiu 2 fases
    const facilDone = Math.max(0, Math.min(5, (progressData.facil || 1) - 1 + (progressData.medio > 0 ? 1 : 0)));
    const medioDone = progressData.medio > 0
        ? Math.max(0, Math.min(5, progressData.medio - 1 + (progressData.dificil > 0 ? 1 : 0)))
        : 0;
    const dificilDone = progressData.dificil > 0
        ? Math.max(0, Math.min(5, progressData.dificil - 1))
        : 0;

    const totalStagesDone = facilDone + medioDone + dificilDone;
    const totalUpgrades = (garageData.brakeLevel || 0) + (garageData.turboLevel || 0);

    // XP e Nível baseados nas fases concluídas e upgrades
    const totalXp = totalStagesDone * 250 + totalUpgrades * 120;
    const level = Math.floor(totalXp / 500) + 1;
    const currentLevelXp = totalXp % 500;
    const xpPercent = Math.round((currentLevelXp / 500) * 100);

    const titles = ['NOVATO DA PISTA', 'PILOTO DE TESTES', 'CORREDOR ÁGIL', 'MESTRE DO CÓDIGO', 'LENDA DO ASFALTO'];
    const rankName = titles[Math.min(level - 1, titles.length - 1)];

    pilotRankTitle.textContent = `${rankName} • NÍVEL ${level}`;
    xpBarFill.style.width = `${xpPercent}%`;
    xpLabel.textContent = `${currentLevelXp} / 500 XP para o próximo nível`;

    statStagesCompleted.textContent = `${totalStagesDone}/15`;
    statCoins.textContent = coins;
    statUpgrades.textContent = `${totalUpgrades}/10`;

    if (progressData.dificil > 0) {
        statCircuit.textContent = 'DIFÍCIL';
    } else if (progressData.medio > 0) {
        statCircuit.textContent = 'MÉDIO';
    } else {
        statCircuit.textContent = 'FÁCIL';
    }

    renderAchievements(totalStagesDone, totalUpgrades, progressData);
}

// 3. CONQUISTAS
function renderAchievements(totalStagesDone, totalUpgrades, progress) {
    const achievements = [
        {
            icon: '🏁',
            title: 'Primeira Bandeirada',
            desc: 'Conclua a primeira fase do jogo',
            unlocked: totalStagesDone >= 1
        },
        {
            icon: '🔧',
            title: 'Mecânico de Pista',
            desc: 'Instale seu primeiro upgrade na Garagem',
            unlocked: totalUpgrades >= 1
        },
        {
            icon: '⚡',
            title: 'Piloto Intermediário',
            desc: 'Desbloqueie o Circuito Médio',
            unlocked: (progress.medio || 0) >= 1
        },
        {
            icon: '🏆',
            title: 'Elite da Programação',
            desc: 'Desbloqueie o Circuito Difícil',
            unlocked: (progress.dificil || 0) >= 1
        }
    ];

    achievementsList.innerHTML = '';
    achievements.forEach(ach => {
        const div = document.createElement('div');
        div.className = `achievement-item ${ach.unlocked ? 'unlocked' : ''}`;
        div.innerHTML = `
            <div class="ach-badge">${ach.icon}</div>
            <div class="ach-text">
                <strong>${ach.title}</strong>
                <span>${ach.desc}</span>
            </div>
            <span class="ach-status">${ach.unlocked ? 'CONCLUÍDA' : 'BLOQUEADA'}</span>
        `;
        achievementsList.appendChild(div);
    });
}

// 4. CONTROLES DE ÁUDIO E CONTA
sfxToggle.checked = SoundManager.settings.sfx;
bgmToggle.checked = SoundManager.settings.bgm;

sfxToggle.addEventListener('change', () => {
    SoundManager.setSfxEnabled(sfxToggle.checked);
    if (sfxToggle.checked) SoundManager.playSfx('click');
});

bgmToggle.addEventListener('change', () => {
    SoundManager.setBgmEnabled(bgmToggle.checked);
});

resetProgressBtn.addEventListener('click', () => {
    const confirmReset = confirm('Tem certeza que deseja zerar suas fases, moedas e upgrades?');
    if (!confirmReset) return;

    localStorage.removeItem('codeRacerProgress');
    localStorage.removeItem('codeRacerGarage');
    localStorage.setItem('codeRacerCoins', '480');
    window.location.reload();
});

logoutBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});

calculateStats();

// MODO DALTONISMO
const colorblindSelect = document.getElementById('colorblindSelect');
if (colorblindSelect && typeof AccessibilityManager !== 'undefined') {
    colorblindSelect.value = AccessibilityManager.getMode();

    colorblindSelect.addEventListener('change', () => {
        AccessibilityManager.setMode(colorblindSelect.value);
        SoundManager.playSfx('click');
    });
}