document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('fade-in');
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('scroll-fade');
    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    sections.forEach(section => {
        observer.observe(section);
    });
    const addLoadingSpinner = () => {
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        document.body.appendChild(spinner);
        return spinner;
    };
    const removeLoadingSpinner = (spinner) => {
        setTimeout(() => {
            spinner.remove();
        }, 500);
    };
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (href === window.location.pathname.split('/').pop()) {
            link.setAttribute('aria-current', 'page');
        }
        
        link.classList.add('hover-lift');
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const spinner = addLoadingSpinner();
            
            navLinks.forEach(navLink => {
                navLink.removeAttribute('aria-current');
            });
            
            this.setAttribute('aria-current', 'page');
            
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 10px 15px;
        background: #2980b9;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s;
    `;
    document.body.appendChild(scrollButton);
    window.addEventListener('scroll', () => {
        scrollButton.style.opacity = window.scrollY > 300 ? '1' : '0';
    });
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.classList.add('hover-lift');
    });
});