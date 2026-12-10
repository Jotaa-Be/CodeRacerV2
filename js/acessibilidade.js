const AccessibilityManager = {
    storageKey: 'codeRacerColorblindMode',

    getMode() {
        return localStorage.getItem(this.storageKey) || 'normal';
    },

    applyMode(mode) {
        if (!mode || mode === 'normal') {
            document.documentElement.removeAttribute('data-colorblind');
        } else {
            document.documentElement.setAttribute('data-colorblind', mode);
        }
    },

    setMode(mode) {
        localStorage.setItem(this.storageKey, mode);
        this.applyMode(mode);
    }
};

// Aplica imediatamente ao carregar o script
AccessibilityManager.applyMode(AccessibilityManager.getMode());