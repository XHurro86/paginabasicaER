
        const hamburger = document.getElementById('hamburger');
        const menu = document.getElementById('menu');
        const overlay = document.getElementById('overlay');
        const themeToggle = document.getElementById('theme-toggle');
        const body = document.body;

       
        hamburger.addEventListener('click', () => {
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
            hamburger.classList.toggle('open');
        });

        overlay.addEventListener('click', () => {
            menu.classList.remove('active');
            overlay.classList.remove('active');
            hamburger.classList.remove('open');
        });

       
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            body.classList.toggle('dark-theme');
            
          
            const isDark = body.classList.contains('dark-theme');
            localStorage.setItem('darkTheme', isDark);
            
            
            menu.classList.remove('active');
            overlay.classList.remove('active');
            hamburger.classList.remove('open');
        });

       
        document.addEventListener('DOMContentLoaded', () => {
            const darkTheme = localStorage.getItem('darkTheme') === 'true';
            if (darkTheme) {
                body.classList.remove('light-theme');
                body.classList.add('dark-theme');
            }
        });
  