// Простой скрипт для подсчета товаров в корзине
document.addEventListener('DOMContentLoaded', function() {
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    // Пример: при клике на кнопку "В корзину" увеличиваем счетчик
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            count++;
            cartCount.textContent = count;
            alert('Товар добавлен в корзину!');
        });
    });

    // Обработка формы подписки
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Спасибо! Промокод отправлен на ваш email.');
            this.reset();
        });
    }
});
