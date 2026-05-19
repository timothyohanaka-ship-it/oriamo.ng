window.addEventListener('scroll', () => {
    const footerLogo = document.querySelector('.footer-logo');
    const scrollPos = window.scrollY;

    // As you scroll from 0 to 500px, the logo grows from 0.5 to 1
    let scaleVal = 0.5 + (scrollPos / 1000); 
    
    if (scaleVal <= 1) {
        footerLogo.style.transform = `scale(${scaleVal})`;
    }
});