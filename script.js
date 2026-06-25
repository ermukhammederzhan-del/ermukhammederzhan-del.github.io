// Ожидание полной загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('magic-btn');
    const message = document.getElementById('secret-message');

    // Проверка существования элементов во избежание ошибок
    if (button && message) {
        button.addEventListener('click', () => {
            // Переключаем видимость секретного сообщения
            if (message.classList.contains('hidden')) {
                message.classList.remove('hidden');
                button.textContent = 'Скрыть секрет';
            } else {
                message.classList.add('hidden');
                button.textContent = 'Узнать секрет';
            }
        });
    }
});
