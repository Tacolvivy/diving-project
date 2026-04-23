document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.CarouselImg');
    const prevBtn = document.getElementById('PrevBtn');
    const nextBtn = document.getElementById('NextBtn');
    let currentIndex = 0;
    let timer = null;

    function updateSlides(index) {
        slides.forEach(slide => slide.classList.remove('Active'));
        if (index >= slides.length) currentIndex = 0;
        else if (index < 0) currentIndex = slides.length - 1;
        else currentIndex = index;
        slides[currentIndex].classList.add('Active');
    }

    function startTimer() {
        timer = setInterval(() => updateSlides(currentIndex + 1), 5000);
    }

    nextBtn.addEventListener('click', () => {
        updateSlides(currentIndex + 1);
        clearInterval(timer);
        startTimer();
    });

    prevBtn.addEventListener('click', () => {
        updateSlides(currentIndex - 1);
        clearInterval(timer);
        startTimer();
    });

    startTimer();
    
    // 自動抓取今年年份
    const year = document.getElementById('Year');
    if(year) year.textContent = new Date().getFullYear();
});