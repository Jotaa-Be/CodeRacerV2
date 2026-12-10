// DADOS DOS CIRCUITOS E COORDENADAS EXATAS SOBRE A PISTA (380 x 520)
const circuitsData = {
    facil: {
        name: 'CIRCUITO INICIANTE',
        stages: [
            { id: 1, title: 'Variáveis', x: 88, y: 435, align: 'right', distance: '8%' },
            { id: 2, title: 'Operadores', x: 292, y: 348, align: 'left', distance: '33%' },
            { id: 3, title: 'Condicionais', x: 88, y: 260, align: 'right', distance: '57%' },
            { id: 4, title: 'Laços de repetição', x: 292, y: 172, align: 'left', distance: '81%' },
            { id: 5, title: 'Funções', x: 115, y: 88, align: 'right', distance: '97%' }
        ]
    },
    medio: {
        name: 'CIRCUITO INTERMEDIÁRIO',
        stages: [
            { id: 1, title: 'Arrays e Listas', x: 88, y: 435, align: 'right', distance: '8%' },
            { id: 2, title: 'Objetos', x: 292, y: 348, align: 'left', distance: '33%' },
            { id: 3, title: 'Escopo e Closures', x: 88, y: 260, align: 'right', distance: '57%' },
            { id: 4, title: 'Métodos de Array', x: 292, y: 172, align: 'left', distance: '81%' },
            { id: 5, title: 'Manipulação DOM', x: 115, y: 88, align: 'right', distance: '97%' }
        ]
    },
    dificil: {
        name: 'CIRCUITO AVANÇADO',
        stages: [
            { id: 1, title: 'Recursividade', x: 88, y: 435, align: 'right', distance: '8%' },
            { id: 2, title: 'Promises e Async', x: 292, y: 348, align: 'left', distance: '33%' },
            { id: 3, title: 'Algoritmos de Busca', x: 88, y: 260, align: 'right', distance: '57%' },
            { id: 4, title: 'Estruturas de Dados', x: 292, y: 172, align: 'left', distance: '81%' },
            { id: 5, title: 'Desafio Final', x: 115, y: 88, align: 'right', distance: '97%' }
        ]
    }
};

// Progresso inicial: apenas Fase 1 do modo Fácil desbloqueada
const defaultProgress = {
    facil: 1,
    medio: 0,
    dificil: 0
};

let savedProgress = JSON.parse(localStorage.getItem('codeRacerProgress'));
if (!savedProgress) {
    savedProgress = defaultProgress;
    localStorage.setItem('codeRacerProgress', JSON.stringify(savedProgress));
}

const stageNodesLayer = document.getElementById('stageNodesLayer');
const circuitNameEl = document.getElementById('circuitName');
const mapCar = document.getElementById('mapCar');
const tabButtons = document.querySelectorAll('.tab-btn');

// Aplica a cor personalizada do carro caso já exista na Garagem
const garageData = JSON.parse(localStorage.getItem('codeRacerGarage')) || { carColor: '#e10600' };
const mapCarBody = mapCar.querySelector('path[fill="#e10600"]');
if (mapCarBody && garageData.carColor) {
    mapCarBody.setAttribute('fill', garageData.carColor);
}

let currentDifficulty = 'facil';
let isDriving = false;

function renderStages(difficulty) {
    const circuit = circuitsData[difficulty];
    const unlockedLimit = savedProgress[difficulty] || 0;

    circuitNameEl.textContent = circuit.name;
    stageNodesLayer.innerHTML = '';

    // Posiciona o carro na largada
    mapCar.style.transition = 'none';
    mapCar.style.offsetDistance = '0%';

    // Se o circuito estiver totalmente bloqueado, esconde o carro da pista
    if (unlockedLimit === 0) {
        mapCar.style.opacity = '0.25';
    } else {
        mapCar.style.opacity = '1';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                mapCar.style.transition = 'offset-distance 1.1s cubic-bezier(0.34, 1.15, 0.64, 1)';
                const targetId = Math.min(unlockedLimit, circuit.stages.length);
                const currentStage = circuit.stages.find(s => s.id === targetId) || circuit.stages[0];
                mapCar.style.offsetDistance = currentStage.distance;
            });
        });
    }

    circuit.stages.forEach(function (stage) {
        const button = document.createElement('button');
        button.type = 'button';

        let statusClass = 'locked';
        if (unlockedLimit > 0) {
            if (stage.id < unlockedLimit) {
                statusClass = 'completed';
            } else if (stage.id === unlockedLimit) {
                statusClass = 'current';
            }
        }

        button.className = `stage-node align-${stage.align} ${statusClass}`;

        if (stage.align === 'right') {
            button.style.left = `${stage.x - 19}px`;
            button.style.top = `${stage.y - 19}px`;
        } else {
            button.style.right = `${380 - stage.x - 19}px`;
            button.style.top = `${stage.y - 19}px`;
        }

        button.innerHTML = `
            <div class="stage-circle">${statusClass === 'locked' ? '🔒' : stage.id}</div>
            <div class="stage-info">
                <span class="stage-number">Fase ${stage.id}</span>
                <span class="stage-title">${stage.title}</span>
            </div>
        `;

        button.addEventListener('click', function () {
            if (isDriving) return;

            if (statusClass === 'locked') {
                if (unlockedLimit === 0) {
                    const reqMode = difficulty === 'medio' ? 'FÁCIL' : 'MÉDIO';
                    alert(`Circuito bloqueado! Conclua todas as fases do modo ${reqMode} para liberar esta pista.`);
                } else {
                    alert('Conclua a fase anterior para desbloquear esta etapa!');
                }
                return;
            }

            isDriving = true;
            mapCar.style.offsetDistance = stage.distance;

            localStorage.setItem('codeRacerSelectedStage', JSON.stringify({
                difficulty: difficulty,
                stageId: stage.id,
                title: stage.title
            }));

            setTimeout(function () {
                isDriving = false;
                window.location.href = 'corrida.html';
            }, 1150);
        });

        stageNodesLayer.appendChild(button);
    });
}

// Troca de abas (Fácil, Médio, Difícil)
tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        if (isDriving) return;
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDifficulty = btn.dataset.difficulty;
        renderStages(currentDifficulty);
    });
});

// Navegação inferior
document.querySelectorAll('.nav-item[data-section]').forEach(function (item) {
    item.addEventListener('click', function (event) {
        event.preventDefault();
        alert('A seção ' + item.dataset.section + ' será implementada na próxima etapa!');
    });
});

renderStages(currentDifficulty);