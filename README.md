# ⚽ GoalScore — интернет-магазин футбольной экипировки

Статический сайт по макету: 6 страниц (Главная, Бутсы, Аксессуары, Мячи, Экипировка, Контакты),
тёмная тема с неоново-зелёными акцентами, рабочие фильтры, поиск, корзина (localStorage), FAQ.
Все изображения — встроенные SVG, сайт работает без интернета и внешних файлов.

## Запуск
Просто откройте `index.html` в браузере.

## Публикация на GitHub Pages
1. Создайте репозиторий и загрузите файлы:
   git add . && git commit -m "GoalScore site" && git push
2. Settings → Pages → Source: Deploy from a branch → branch `main`, folder `/ (root)` → Save.
3. Сайт: https://USERNAME.github.io/REPO/

## Как заменить SVG-арт на реальные фото
В карточке товара замените `<svg viewBox="0 0 400 300"><use href="#boot"/></svg>`
на `<img src="images/photo.jpg" alt="" style="width:100%;height:100%;object-fit:cover">`.
