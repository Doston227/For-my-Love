document.addEventListener('DOMContentLoaded', (event) => {
    // Получаем элементы
    const button = document.getElementById('calm-button');
    const messageArea = document.getElementById('message-area');
    
    // Список успокаивающих фраз
    const calmMessages = [
        "Ты самая лучшая! ❤️",
        "Все будет хорошо, я рядом.",
        "Этот уголок только для тебя.",
        "Дыши глубже и улыбнись 😊",
        "Твоя улыбка - моё счастье."
    ];

    // Функция, которая срабатывает при нажатии на кнопку
    button.addEventListener('click', () => {
        // Выбираем случайное сообщение
        const randomIndex = Math.floor(Math.random() * calmMessages.length);
        const randomMessage = calmMessages[randomIndex];

        // Отображаем сообщение
        messageArea.textContent = randomMessage;
        
        // Добавляем эффект исчезновения через 5 секунд
        setTimeout(() => {
            messageArea.textContent = ''; // Очищаем сообщение
        }, 5000);
    });
});