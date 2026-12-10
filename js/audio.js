// GERENCIADOR CENTRAL DE ÁUDIO DO CODE RACER (COM CONTINUIDADE ENTRE PÁGINAS)

const SoundManager = {
    settings: JSON.parse(localStorage.getItem('codeRacerAudio')) || {
        sfx: true,
        bgm: true
    },

    files: {
        click: '',
        correct: '',
        wrong: '',
        victory: '',
        gameover: '',
        upgrade: '',
        engine: '',
        bgmMenu: 'assets/audio/musica-fundo.mp3',
        bgmRace: '',
    },

    ctx: null,
    currentMusic: null,
    activeMusicKey: null,
    timeTracker: null,

    initContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    },

    saveSettings() {
        localStorage.setItem('codeRacerAudio', JSON.stringify(this.settings));
    },

    setSfxEnabled(enabled) {
        this.settings.sfx = enabled;
        this.saveSettings();
    },

    setBgmEnabled(enabled) {
        this.settings.bgm = enabled;
        this.saveSettings();
        if (!enabled) {
            this.stopMusic();
        } else if (this.activeMusicKey) {
            this.playMusic(this.activeMusicKey);
        }
    },

    // Salva o segundo exato da música antes de trocar de tela
    saveTrackPosition() {
        if (this.currentMusic && this.activeMusicKey === 'bgmMenu') {
            sessionStorage.setItem('codeRacerBgmTime', this.currentMusic.currentTime.toString());
        }
    },

    playSfx(soundKey) {
        if (!this.settings.sfx) return;

        const src = this.files[soundKey];
        if (src) {
            const audio = new Audio(src);
            audio.volume = 0.7;
            audio.play().catch(() => {});
            return;
        }

        this.initContext();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        switch (soundKey) {
            case 'click':
                this._tone(520, 'triangle', 0.06, 0.18, now);
                break;
            case 'correct':
                this._tone(523.25, 'sine', 0.1, 0.22, now);
                this._tone(659.25, 'sine', 0.1, 0.22, now + 0.07);
                this._tone(783.99, 'triangle', 0.18, 0.25, now + 0.14);
                break;
            case 'wrong':
                this._tone(180, 'sawtooth', 0.16, 0.22, now);
                this._tone(135, 'sawtooth', 0.22, 0.22, now + 0.12);
                break;
            case 'upgrade':
                this._tone(660, 'square', 0.08, 0.15, now);
                this._tone(990, 'triangle', 0.2, 0.22, now + 0.07);
                break;
            case 'victory':
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                    this._tone(freq, 'triangle', 0.18, 0.25, now + i * 0.1);
                });
                break;
            case 'gameover':
                [392, 349.23, 311.13, 261.63].forEach((freq, i) => {
                    this._tone(freq, 'sawtooth', 0.18, 0.18, now + i * 0.13);
                });
                break;
            case 'engine':
                this._sweep(95, 240, 'sawtooth', 0.35, 0.2, now);
                break;
        }
    },

    playMusic(musicKey) {
        this.activeMusicKey = musicKey;
        this.stopMusic(false);

        if (!this.settings.bgm) return;

        const src = this.files[musicKey];
        if (!src) return;

        this.currentMusic = new Audio(src);
        this.currentMusic.loop = true;
        this.currentMusic.volume = 0.35;

        // Retoma exatamente do segundo onde parou na tela anterior
        if (musicKey === 'bgmMenu') {
            const savedTime = parseFloat(sessionStorage.getItem('codeRacerBgmTime'));
            if (!isNaN(savedTime) && savedTime > 0) {
                this.currentMusic.currentTime = savedTime;
            }
            this.timeTracker = setInterval(() => this.saveTrackPosition(), 250);
        }

        this.currentMusic.play().catch(() => {});
    },

    stopMusic(resetPosition = true) {
        if (this.timeTracker) {
            clearInterval(this.timeTracker);
            this.timeTracker = null;
        }
        if (this.currentMusic) {
            if (!resetPosition) {
                this.saveTrackPosition();
            }
            this.currentMusic.pause();
            this.currentMusic = null;
        }
        if (resetPosition) {
            sessionStorage.removeItem('codeRacerBgmTime');
        }
    },

    _tone(freq, type, duration, volume, startTime) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(volume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
    },

    _sweep(startFreq, endFreq, type, duration, volume, startTime) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, startTime);
        osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
        gain.gain.setValueAtTime(volume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
    }
};

// Inicia automaticamente a música em todas as telas, EXCETO na tela de corrida e login
document.addEventListener('DOMContentLoaded', () => {
    const page = window.location.pathname.toLowerCase();
    const isRacePage = page.includes('corrida');
    const isLoginPage = page.endsWith('/') || page.includes('index.html');

    if (isRacePage) {
        SoundManager.stopMusic(true); // Silencia ao entrar na corrida
    } else if (!isLoginPage) {
        SoundManager.playMusic('bgmMenu');
    }
});

// Salva o ponto exato antes de sair da página
window.addEventListener('beforeunload', () => {
    SoundManager.saveTrackPosition();
});

// Caso o navegador exija interação na nova tela, retoma do ponto salvo
document.addEventListener('pointerdown', () => {
    SoundManager.initContext();
    if (
        SoundManager.settings.bgm &&
        SoundManager.activeMusicKey === 'bgmMenu' &&
        SoundManager.currentMusic &&
        SoundManager.currentMusic.paused
    ) {
        const savedTime = parseFloat(sessionStorage.getItem('codeRacerBgmTime'));
        if (!isNaN(savedTime) && savedTime > 0) {
            SoundManager.currentMusic.currentTime = savedTime;
        }
        SoundManager.currentMusic.play().catch(() => {});
    }
}, { once: true });