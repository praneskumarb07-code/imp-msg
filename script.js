document.addEventListener('DOMContentLoaded', function() {
    const paragraphs = document.querySelectorAll('p');
    let currentIndex = 0;

    function typeParagraph(index) {
        if (index >= paragraphs.length) return;

        const p = paragraphs[index];
        const text = p.textContent;
        p.textContent = '';
        p.style.opacity = '1';
        p.style.transform = 'translateX(0) scale(1) rotate(0deg)';
        let charIndex = 0;

        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                p.textContent += text[charIndex];
                charIndex++;
            } else {
                clearInterval(typeInterval);
                p.classList.add('typed');
                setTimeout(() => {
                    typeParagraph(index + 1);4                }, 3500); // 1 second pause before next
            }
        }, 70); // typing speed
    }

    typeParagraph(0);
});