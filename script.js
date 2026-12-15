const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');
const langBtns = document.querySelectorAll('.lang-btn');

const MIN_LENGTH = 4;
const MAX_LENGTH = 99;

const translations = {
    ru: {
        title: 'Генератор паролей | Portfolio',
        'title-page': 'Генератор паролей',
        copy: 'Скопировать',
        length: 'Длина пароля',
        uppercase: 'Включить A-Z',
        lowercase: 'Включить a-z',
        numbers: 'Включить 0-9',
        symbols: 'Включить !@#$%^&*',
        generate: 'Сгенерировать пароль',
        noOptions: 'Выберите хотя бы 1 опцию'
    },
    en: {
        title: 'Password Generator | Portfolio',
        'title-page': 'Password Generator',
        copy: 'Copy',
        length: 'Password length',
        uppercase: 'Include A-Z',
        lowercase: 'Include a-z',
        numbers: 'Include 0-9',
        symbols: 'Include !@#$%^&*',
        generate: 'Generate Password',
        noOptions: 'Select at least 1 option'
    }
};

let currentLang = localStorage.getItem('lang') || 'ru';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    const t = translations[lang];

    document.title = t.title;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            el.textContent = t[key];
        }
    });

    // Обновляем подсказки кнопки копирования, не трогая SVG внутри
    clipboardEl.title = t.copy;
    clipboardEl.setAttribute('aria-label', t.copy);

    langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

langBtns.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Обновление отображения длины в реальном времени
lengthEl.addEventListener('input', (e) => {
    lengthValEl.textContent = e.target.value;
});

// Копирование пароля в буфер обмена
clipboardEl.addEventListener('click', () => {
    const password = resultEl.textContent;
    const noOptRu = translations.ru.noOptions;
    const noOptEn = translations.en.noOptions;

    if (!password || password === noOptRu || password === noOptEn) return;

    navigator.clipboard.writeText(password).then(() => {
        const originalHTML = clipboardEl.innerHTML;
        clipboardEl.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4cc9f0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>`;
        setTimeout(() => {
            clipboardEl.innerHTML = originalHTML;
        }, 2000);
    });
});

// Обработчик кнопки генерации
generateEl.addEventListener('click', () => {
    const length = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, +lengthEl.value));
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.textContent = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

// Основная функция генерации
function generatePassword(lower, upper, number, symbol, length) {
    let charset = '';
    if (lower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (upper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (number) charset += '0123456789';
    if (symbol) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset === '') {
        return translations[currentLang].noOptions;
    }

    let password = '';
    const charsetLength = charset.length;

    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    for (let i = 0; i < length; i++) {
        password += charset[randomValues[i] % charsetLength];
    }

    password = ensureRequiredChars(password, lower, upper, number, symbol, length);

    return password;
}

// Гарантия наличия минимум одного символа из выбранных категорий
function ensureRequiredChars(currentPassword, lower, upper, number, symbol, length) {
    const passArray = currentPassword.split('');
    const requiredChars = [];

    if (lower) requiredChars.push(getRandomChar('abcdefghijklmnopqrstuvwxyz'));
    if (upper) requiredChars.push(getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
    if (number) requiredChars.push(getRandomChar('0123456789'));
    if (symbol) requiredChars.push(getRandomChar('!@#$%^&*()_+~`|}{[]:;?><,./-='));

    for (let i = 0; i < requiredChars.length && i < length; i++) {
        passArray[i] = requiredChars[i];
    }

    for (let i = passArray.length - 1; i > 0; i--) {
        const randomValues = new Uint32Array(1);
        crypto.getRandomValues(randomValues);
        const j = randomValues[0] % (i + 1);

        [passArray[i], passArray[j]] = [passArray[j], passArray[i]];
    }

    return passArray.join('');
}

function getRandomChar(charset) {
    const randomValues = new Uint32Array(1);
    crypto.getRandomValues(randomValues);
    return charset[randomValues[0] % charset.length];
}

// Инициализация языка, длины и первого пароля
setLanguage(currentLang);
lengthValEl.textContent = lengthEl.value;
generateEl.click();