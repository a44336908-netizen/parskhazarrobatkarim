const backToTopBtn = document.getElementById('backToTopBtn');
      
// نشون دادن/مخفی کردن دکمه بر اساس مقدار اسکرول
window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove('d-none');
  } else {
    backToTopBtn.classList.add('d-none');
  }
});

// رفتن به بالای صفحه با کلیک
backToTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});