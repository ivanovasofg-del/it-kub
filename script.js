// Скрытие шапки при прокрутке вниз
let lastScrollTop = 0;

window.addEventListener('scroll', function () {
  const header = document.querySelector('.header');
  const currentScroll = window.pageYOffset;

  // Если прокручиваем вниз — скрываем
  if (currentScroll > lastScrollTop && currentScroll > 100) {
    header.style.transform = 'translateY(-100%)';
  }
  // Если прокручиваем вверх — показываем
  else {
    header.style.transform = 'translateY(0)';
  }

  lastScrollTop = currentScroll;
});

// Функция для открытия ссылки на программу
function openProgramLink(url) {
  if (url && url.includes('yandex.ru')) {
    window.open(url, '_blank');
  } else {
    alert('Ссылка временно недоступна. Скоро добавим!');
  }
}


// Переменные для карусели
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Инициализация
function showSlide(index) {
  slides.forEach(slide => slide.style.display = 'none');
  if (index >= totalSlides) slideIndex = 0;
  if (index < 0) slideIndex = totalSlides - 1;
  slides[slideIndex].style.display = 'block';
}

// Следующий слайд
function nextSlide() {
  slideIndex++;
  showSlide(slideIndex);
}

// Предыдущий слайд
function prevSlide() {
  slideIndex--;
  showSlide(slideIndex);
}

// Показать первый слайд при загрузке
window.onload = function () {
  showSlide(0);
};


