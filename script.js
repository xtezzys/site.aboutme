// Переключение разделов сайта-визитки
document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.nav__btn');
  var sections = document.querySelectorAll('.section');

  function activate(targetId) {
    // Скрываем все разделы и снимаем активность с кнопок
    sections.forEach(function (section) {
      section.classList.toggle('is-active', section.id === targetId);
    });

    buttons.forEach(function (button) {
      button.classList.toggle('is-active', button.dataset.target === targetId);
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      activate(button.dataset.target);
      // Прокручиваем страницу к началу контента при переключении
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});
