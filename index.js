function toggleMenu() {
            const menu = document.getElementById('menu');
            const burgerIcon = document.querySelector('.burger-icon');

            menu.classList.toggle('active');
            burgerIcon.classList.toggle('open');
        }

        // Закрытие меню при клике вне его области
        document.addEventListener('click', function(e) {
            const menu = document.getElementById('menu');
            const burgerIcon = document.querySelector('.burger-icon');
            
            if (!e.target.closest('.burger-menu-container') && menu.classList.contains('active')) {
                menu.classList.remove('active');
                burgerIcon.classList.remove('open');
            }
        });

        // Закрытие меню при нажатии Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const menu = document.getElementById('menu');
                const burgerIcon = document.querySelector('.burger-icon');
                
                if (menu.classList.contains('active')) {
                    menu.classList.remove('active');
                    burgerIcon.classList.remove('open');
                }
            }
        });