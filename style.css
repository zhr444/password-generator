/* ============================================================
   Генератор паролей — стиль macOS 27 (Liquid Glass)
   ============================================================ */

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

:root {
    --accent: #0a84ff;
    --accent-hover: #409cff;
    --text: rgba(255, 255, 255, 0.92);
    --text-dim: rgba(255, 255, 255, 0.6);
    --glass-bg: rgba(28, 28, 32, 0.55);
    --glass-border: rgba(255, 255, 255, 0.14);
    --radius-xl: 28px;
    --radius-lg: 18px;
    --radius-md: 12px;
}

html,
body {
    height: 100%;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text",
        "Helvetica Neue", "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: var(--text);
    background: #0b0b0f;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 24px;
    position: relative;
    overflow-x: hidden;
}

/* Размытые цветные «пятна» на фоне — как обои macOS */
body::before,
body::after {
    content: "";
    position: fixed;
    border-radius: 50%;
    filter: blur(120px);
    z-index: -1;
    pointer-events: none;
}

body::before {
    width: 520px;
    height: 520px;
    background: #0a84ff;
    opacity: 0.35;
    top: -160px;
    left: -120px;
}

body::after {
    width: 460px;
    height: 460px;
    background: #bf5af2;
    opacity: 0.28;
    bottom: -160px;
    right: -140px;
}

/* Стеклянная панель */
.container {
    position: relative;
    width: 100%;
    max-width: 440px;
    padding: 52px 26px 26px;
    border-radius: var(--radius-xl);
    background: var(--glass-bg);
    -webkit-backdrop-filter: blur(40px) saturate(180%);
    backdrop-filter: blur(40px) saturate(180%);
    border: 1px solid var(--glass-border);
    box-shadow:
        0 30px 70px rgba(0, 0, 0, 0.55),
        0 2px 8px rgba(0, 0, 0, 0.35),
        inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

/* «Светофор» окна macOS */
.container::before {
    content: "";
    position: absolute;
    top: 18px;
    left: 20px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ff5f57;
    box-shadow:
        20px 0 0 #febc2e,
        40px 0 0 #28c840;
}

h1 {
    text-align: center;
    font-size: 1.35rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    margin-bottom: 22px;
    color: #ffffff;
}

/* Поле с результатом */
.result-container {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    min-height: 64px;
    padding: 14px 16px;
    margin-bottom: 22px;
    border-radius: var(--radius-lg);
    background: rgba(0, 0, 0, 0.28);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
}

#result {
    flex: 1;
    min-width: 0;
    font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 1.05rem;
    line-height: 1.45;
    letter-spacing: 0.5px;
    color: #64d2ff;
    word-break: break-all;
    overflow-wrap: anywhere;
    user-select: all;

    /* чтобы 99 символов не растягивали карточку бесконечно */
    max-height: 140px;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.25) transparent;
}

#result::-webkit-scrollbar {
    width: 6px;
}

#result::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.22);
    border-radius: 999px;
}

#result::-webkit-scrollbar-track {
    background: transparent;
}

/* Кнопки */
.btn {
    flex: none;
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: var(--radius-md);
    background: rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.9);
    cursor: pointer;
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    transition: background-color 0.2s ease, transform 0.12s ease, box-shadow 0.2s ease;
}

.btn:hover {
    background: rgba(255, 255, 255, 0.16);
}

.btn:active {
    transform: scale(0.94);
}

.btn svg {
    width: 20px;
    height: 20px;
}

/* Группа настроек — как секция в System Settings */
.settings {
    display: flex;
    flex-direction: column;
    padding: 2px 16px;
    border-radius: var(--radius-lg);
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
}

.setting {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 13px 0;
    font-size: 0.95rem;
    color: var(--text);
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.setting:last-child {
    border-bottom: none;
}

.setting label {
    cursor: pointer;
}

#length-val {
    color: #64d2ff;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
}

/* Слайдер в стиле macOS */
input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    width: 50%;
    height: 22px;
    background: transparent;
    cursor: pointer;
    accent-color: var(--accent);
}

input[type="range"]::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.16);
}

input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    margin-top: -8px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45), 0 0 0 0.5px rgba(0, 0, 0, 0.08);
    transition: transform 0.15s ease;
}

input[type="range"]:hover::-webkit-slider-thumb {
    transform: scale(1.08);
}

input[type="range"]:active::-webkit-slider-thumb {
    transform: scale(1.15);
}

input[type="range"]::-moz-range-track {
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.16);
}

input[type="range"]::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border: none;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
}

/* Переключатель (свитч) в стиле macOS.
   Кружок нарисован через radial-gradient — так работает и в Safari. */
input[type="checkbox"] {
    -webkit-appearance: none;
    appearance: none;
    flex: none;
    width: 48px;
    height: 28px;
    border-radius: 999px;
    background-color: rgba(255, 255, 255, 0.14);
    background-image: radial-gradient(circle at center, #ffffff 10px, rgba(255, 255, 255, 0) 11px);
    background-repeat: no-repeat;
    background-size: 28px 28px;
    background-position: 0px center;
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);
    cursor: pointer;
    transition: background-color 0.25s ease, background-position 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

input[type="checkbox"]:checked {
    background-color: var(--accent);
    background-position: 20px center;
}

input[type="checkbox"]:focus-visible,
input[type="range"]:focus-visible,
.btn:focus-visible {
    outline: 2px solid var(--accent-hover);
    outline-offset: 2px;
}

/* Главная кнопка */
.btn-large {
    width: 100%;
    height: auto;
    margin-top: 20px;
    padding: 15px;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: #ffffff;
    border: none;
    border-radius: var(--radius-md);
    background: linear-gradient(180deg, #409cff 0%, #0a84ff 55%, #0071e3 100%);
    box-shadow:
        0 6px 18px rgba(10, 132, 255, 0.35),
        inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.btn-large:hover {
    background: linear-gradient(180deg, #59a9ff 0%, #1a8dff 55%, #0a7ce8 100%);
    box-shadow:
        0 8px 24px rgba(10, 132, 255, 0.45),
        inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.btn-large:active {
    transform: scale(0.98);
}

/* Фолбэк, если браузер не поддерживает backdrop-filter */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .container {
        background: rgba(30, 30, 34, 0.96);
    }
}

/* Мобильная адаптация */
@media (max-width: 480px) {
    body {
        padding: 16px;
    }

    .container {
        padding: 48px 18px 20px;
        border-radius: 24px;
    }

    .settings {
        padding: 2px 12px;
    }

    input[type="range"] {
        width: 42%;
    }
}
