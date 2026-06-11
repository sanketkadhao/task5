/**
 * storage.js
 * Handles local storage for User Settings, Theme preferences, and Form Draft persistence.
 */

const StorageManager = {
    // Theme Preference Key
    THEME_KEY: 'alex-portfolio-theme',
    // Contact Draft Key
    DRAFT_KEY: 'alex-portfolio-draft',
    // Settings Prefix
    SETTING_PREFIX: 'alex-portfolio-setting-',

    /**
     * Gets the current theme preference
     * @returns {string} 'dark' or 'light'
     */
    getTheme() {
        const savedTheme = localStorage.getItem(this.THEME_KEY);
        if (savedTheme) {
            return savedTheme;
        }
        // Fallback to system preference (default to dark if unsupported)
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return prefersDark ? 'dark' : 'light';
    },

    /**
     * Sets and saves the current theme preference
     * @param {string} theme - 'dark' or 'light'
     */
    setTheme(theme) {
        if (theme === 'dark' || theme === 'light') {
            localStorage.setItem(this.THEME_KEY, theme);
            document.documentElement.setAttribute('data-theme', theme);
            // Dispatch custom event for dynamic components (like canvas particles)
            window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
        }
    },

    /**
     * Toggle between light and dark theme
     * @returns {string} The new theme
     */
    toggleTheme() {
        const currentTheme = this.getTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        return newTheme;
    },

    /**
     * Saves a draft of the contact form
     * @param {Object} formData 
     */
    saveContactDraft(formData) {
        localStorage.setItem(this.DRAFT_KEY, JSON.stringify({
            ...formData,
            updatedAt: new Date().toISOString()
        }));
    },

    /**
     * Retrieves the contact form draft if it exists
     * @returns {Object|null}
     */
    getContactDraft() {
        const draft = localStorage.getItem(this.DRAFT_KEY);
        if (!draft) return null;
        try {
            return JSON.parse(draft);
        } catch (e) {
            console.error('Failed to parse contact form draft:', e);
            return null;
        }
    },

    /**
     * Removes the contact form draft
     */
    clearContactDraft() {
        localStorage.removeItem(this.DRAFT_KEY);
    },

    /**
     * Saves a general setting
     * @param {string} key 
     * @param {any} value 
     */
    saveSetting(key, value) {
        localStorage.setItem(`${this.SETTING_PREFIX}${key}`, JSON.stringify(value));
        window.dispatchEvent(new CustomEvent('settingChanged', { detail: { key, value } }));
    },

    /**
     * Gets a general setting
     * @param {string} key 
     * @param {any} defaultValue 
     * @returns {any}
     */
    getSetting(key, defaultValue = null) {
        const item = localStorage.getItem(`${this.SETTING_PREFIX}${key}`);
        if (item === null) return defaultValue;
        try {
            return JSON.parse(item);
        } catch (e) {
            return item;
        }
    }
};

// IIFE to run immediately when script loading is initiated to prevent visual flash
(function() {
    const theme = StorageManager.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
})();
