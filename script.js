const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');

const MIN_LENGTH = 4;
const MAX_LENGTH = 99;

// Обновление отображения длины в реальном времени
lengthEl.addEventListener('input', (e) => {
    lengthValEl.innerText = e.target.value;
});

// Копирование пароля в буфер обмена
clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password || password === 'Выберите хотя бы 1 опцию') return;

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
    // Жёсткое ограничение длины в диапазоне 4..99, даже если HTML был изменён вручную
    const length = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, +lengthEl.value));
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

// Основная функция генерации
function generatePassword(lower, upper, number, symbol, length) {
    let charset = '';
    if (lower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (upper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (number) charset += '0123456789';
    if (symbol) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset === '') {
        return 'Выберите хотя бы 1 опцию';
    }

    let password = '';
    const charsetLength = charset.length;

    // Использование Crypto API для создания по-настоящему случайных значений
    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    for (let i = 0; i < length; i++) {
        password += charset[randomValues[i] % charsetLength];
    }

    // Гарантируем, что все выбранные наборы символов точно попадут в пароль
    password = ensureRequiredChars(password, lower, upper, number, symbol, length);

    return password;
}

// Функция, гарантирующая наличие как минимум одного символа из выбранных категорий
function ensureRequiredChars(currentPassword, lower, upper, number, symbol, length) {
    const passArray = currentPassword.split('');
    const requiredChars = [];

    if (lower) requiredChars.push(getRandomChar('abcdefghijklmnopqrstuvwxyz'));
    if (upper) requiredChars.push(getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
    if (number) requiredChars.push(getRandomChar('0123456789'));
    if (symbol) requiredChars.push(getRandomChar('!@#$%^&*()_+~`|}{[]:;?><,./-='));

    // Подменяем первые символы обязательными (с учётом длины пароля)
    for (let i = 0; i < requiredChars.length && i < length; i++) {
        passArray[i] = requiredChars[i];
    }

    // Перемешиваем массив по алгоритму Фишера-Йетса с использованием Crypto API
    for (let i = passArray.length - 1; i > 0; i--) {
        const randomValues = new Uint32Array(1);
        crypto.getRandomValues(randomValues);
        const j = randomValues[0] % (i + 1);

        [passArray[i], passArray[j]] = [passArray[j], passArray[i]];
    }

    return passArray.join('');
}

// Вспомогательная функция для получения одного криптографически случайного символа
function getRandomChar(charset) {
    const randomValues = new Uint32Array(1);
    crypto.getRandomValues(randomValues);
    return charset[randomValues[0] % charset.length];
}

// Генерируем первый пароль при загрузке страницы
generateEl.click();
