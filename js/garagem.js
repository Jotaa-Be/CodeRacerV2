// ESTADO INICIAL DA GARAGEM E MOEDAS
let playerCoins = parseInt(localStorage.getItem('codeRacerCoins'), 10);
if (isNaN(playerCoins)) playerCoins = 480;

const defaultGarage = {
    carColor: '#e10600',
    spoilerColor: '#990400',
    brakeLevel: 0, // 0 a 5 (cada nível soma +2s)
    turboLevel: 0  // 0 a 5 (cada nível soma +15 pts)
};

let garageState = JSON.parse(localStorage.getItem('codeRacerGarage')) || defaultGarage;

const MAX_LEVEL = 5;
const BRAKE_PRICES = [150, 220, 300, 400, 520];
const TURBO_PRICES = [180, 250, 340, 450, 580];

let selectedUpgrade = 'brakes';

// ELEMENTOS DO DOM
const garageCoinsEl = document.getElementById('garageCoins');
const garageCarBody = document.getElementById('garageCarBody');
const garageCarSpoiler = document.getElementById('garageCarSpoiler');

const specTimeValue = document.getElementById('specTimeValue');
const specTimeBar = document.getElementById('specTimeBar');
const specTurboValue = document.getElementById('specTurboValue');
const specTurboBar = document.getElementById('specTurboBar');

const cardBrakes = document.getElementById('cardBrakes');
const cardTurbo = document.getElementById('cardTurbo');

const brakeLevelLabel = document.getElementById('brakeLevelLabel');
const turboLevelLabel = document.getElementById('turboLevelLabel');
const brakeCostEl = document.getElementById('brakeCost');
const turboCostEl = document.getElementById('turboCost');
const brakeCostBox = document.getElementById('brakeCostBox');
const turboCostBox = document.getElementById('turboCostBox');

const buyUpgradeBtn = document.getElementById('buyUpgradeBtn');
const garageFeedback = document.getElementById('garageFeedback');
const swatches = document.querySelectorAll('.swatch');

function saveGarage() {
    localStorage.setItem('codeRacerGarage', JSON.stringify(garageState));
    localStorage.setItem('codeRacerCoins', playerCoins);
}

function updatePips(containerId, currentLevel) {
    const pips = document.querySelectorAll(`#${containerId} .pip`);
    pips.forEach((pip, idx) => {
        pip.classList.toggle('filled', idx < currentLevel);
    });
}

function renderGarage() {
    garageCoinsEl.textContent = playerCoins;

    // Cor do carro
    garageCarBody.setAttribute('fill', garageState.carColor);
    garageCarSpoiler.setAttribute('fill', garageState.spoilerColor || '#990400');

    swatches.forEach(sw => {
        sw.classList.toggle('active', sw.dataset.color === garageState.carColor);
    });

    // Atributos na vitrine
    const totalTime = 20 + garageState.brakeLevel * 2;
    const totalTurboBonus = garageState.turboLevel * 15;

    specTimeValue.textContent = `${totalTime}s`;
    specTimeBar.style.width = `${30 + garageState.brakeLevel * 14}%`;

    specTurboValue.textContent = `+${totalTurboBonus} pts`;
    specTurboBar.style.width = `${15 + garageState.turboLevel * 17}%`;

    // Níveis e Pips dos cards
    brakeLevelLabel.textContent = garageState.brakeLevel >= MAX_LEVEL
        ? 'Nível MÁX'
        : `Nível ${garageState.brakeLevel + 1}`;
    turboLevelLabel.textContent = garageState.turboLevel >= MAX_LEVEL
        ? 'Nível MÁX'
        : `Nível ${garageState.turboLevel + 1}`;

    updatePips('brakePips', garageState.brakeLevel);
    updatePips('turboPips', garageState.turboLevel);

    // Preços nos cards
    if (garageState.brakeLevel >= MAX_LEVEL) {
        brakeCostBox.innerHTML = '<strong>MÁX</strong>';
    } else {
        brakeCostEl.textContent = BRAKE_PRICES[garageState.brakeLevel];
    }

    if (garageState.turboLevel >= MAX_LEVEL) {
        turboCostBox.innerHTML = '<strong>MÁX</strong>';
    } else {
        turboCostEl.textContent = TURBO_PRICES[garageState.turboLevel];
    }

    // Atualiza o botão principal conforme o card selecionado
    if (selectedUpgrade === 'brakes') {
        if (garageState.brakeLevel >= MAX_LEVEL) {
            buyUpgradeBtn.textContent = 'FREIOS NO NÍVEL MÁXIMO';
            buyUpgradeBtn.disabled = true;
        } else {
            const cost = BRAKE_PRICES[garageState.brakeLevel];
            buyUpgradeBtn.textContent = `MELHORAR FREIOS - ${cost}`;
            buyUpgradeBtn.disabled = false;
        }
    } else {
        if (garageState.turboLevel >= MAX_LEVEL) {
            buyUpgradeBtn.textContent = 'TURBO NO NÍVEL MÁXIMO';
            buyUpgradeBtn.disabled = true;
        } else {
            const cost = TURBO_PRICES[garageState.turboLevel];
            buyUpgradeBtn.textContent = `MELHORAR TURBO - ${cost}`;
            buyUpgradeBtn.disabled = false;
        }
    }
}

// Seleção entre Freios e Turbo
[cardBrakes, cardTurbo].forEach(card => {
    card.addEventListener('click', () => {
        cardBrakes.classList.remove('selected');
        cardTurbo.classList.remove('selected');
        card.classList.add('selected');
        selectedUpgrade = card.dataset.upgrade;
        garageFeedback.textContent = '';
        renderGarage();
    });
});

// Troca de cor do carro
swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
        garageState.carColor = swatch.dataset.color;
        garageState.spoilerColor = swatch.dataset.spoiler;
        saveGarage();
        renderGarage();
        if (typeof SoundManager !== 'undefined') SoundManager.playSfx('click');
        garageFeedback.style.color = '#36d68a';
        garageFeedback.textContent = 'Pintura aplicada ao veículo!';
    });
});

// Compra do upgrade
buyUpgradeBtn.addEventListener('click', () => {
    if (selectedUpgrade === 'brakes') {
        if (garageState.brakeLevel >= MAX_LEVEL) return;
        const cost = BRAKE_PRICES[garageState.brakeLevel];

        if (playerCoins < cost) {
            garageFeedback.style.color = '#ff453a';
            garageFeedback.textContent = 'Moedas insuficientes! Vença corridas para ganhar mais.';
            return;
        }

        playerCoins -= cost;
        garageState.brakeLevel++;
        saveGarage();
        if (typeof SoundManager !== 'undefined') SoundManager.playSfx('upgrade');
        renderGarage();
        garageFeedback.style.color = '#36d68a';
        garageFeedback.textContent = `Freios melhorados! Agora você tem ${20 + garageState.brakeLevel * 2}s por questão.`;
    } else {
        if (garageState.turboLevel >= MAX_LEVEL) return;
        const cost = TURBO_PRICES[garageState.turboLevel];

        if (playerCoins < cost) {
            garageFeedback.style.color = '#ff453a';
            garageFeedback.textContent = 'Moedas insuficientes! Vença corridas para ganhar mais.';
            return;
        }

        playerCoins -= cost;
        garageState.turboLevel++;
        saveGarage();
        if (typeof SoundManager !== 'undefined') SoundManager.playSfx('upgrade');
        renderGarage();
        garageFeedback.style.color = '#36d68a';
        garageFeedback.textContent = `Turbo instalado! Bônus de +${garageState.turboLevel * 15} pts por acerto.`;
    }
});

// Navegação inferior
document.querySelectorAll('.nav-item[data-section]').forEach(item => {
    item.addEventListener('click', event => {
        event.preventDefault();
        alert('A seção ' + item.dataset.section + ' será implementada na última etapa!');
    });
});

renderGarage();