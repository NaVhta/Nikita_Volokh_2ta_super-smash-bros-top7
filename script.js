document.addEventListener('DOMContentLoaded', function() {
    // Zmiana motywu
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = themeBtn.querySelector('i');
    const themeText = themeBtn.querySelector('span');
    
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Tryb ciemny';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Tryb jasny';
        }
        

        localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
    });
    

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Tryb ciemny';
    }
    

    const slides = document.querySelectorAll('.gallery-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const autoBtn = document.getElementById('autoBtn');
    
    let currentSlide = 0;
    let slideInterval;
    let autoPlay = true;
    

    function showSlide(index) {

        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        

        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        

        if (index >= slides.length) currentSlide = 0;
        if (index < 0) currentSlide = slides.length - 1;
        

        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
    

    function nextSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }
    

    function prevSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }
    

    function startAutoPlay() {
        if (autoPlay) {
            slideInterval = setInterval(nextSlide, 4000);
            autoBtn.innerHTML = '<i class="fas fa-pause"></i> Pauza';
        } else {
            clearInterval(slideInterval);
            autoBtn.innerHTML = '<i class="fas fa-play"></i> Wznów';
        }
    }
    

    function toggleAutoPlay() {
        autoPlay = !autoPlay;
        startAutoPlay();
    }
    

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    autoBtn.addEventListener('click', toggleAutoPlay);
    

    indicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            currentSlide = parseInt(this.getAttribute('data-slide'));
            showSlide(currentSlide);
        });
    });
    

    startAutoPlay();
    

    const tabletMenuToggle = document.getElementById('tabletMenuToggle');
    const tabletMenuContent = document.getElementById('tabletMenuContent');
    
    if (tabletMenuToggle && tabletMenuContent) {
        tabletMenuToggle.addEventListener('click', function() {
            tabletMenuContent.classList.toggle('show');
        });
        

        document.addEventListener('click', function(event) {
            if (!tabletMenuToggle.contains(event.target) && !tabletMenuContent.contains(event.target)) {
                tabletMenuContent.classList.remove('show');
            }
        });
    }
    

    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuContent = document.getElementById('mobileMenuContent');
    
    if (mobileMenuToggle && mobileMenuContent) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuContent.classList.toggle('show');
        });
        

        document.addEventListener('click', function(event) {
            if (!mobileMenuToggle.contains(event.target) && !mobileMenuContent.contains(event.target)) {
                mobileMenuContent.classList.remove('show');
            }
        });
    }
    

    const voteForm = document.getElementById('voteForm');
    
    if (voteForm) {
        voteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            

            const playerName = document.getElementById('playerName').value;
            const mainCharacter = document.getElementById('mainCharacter').value;
            const topPick = document.querySelector('input[name="topPick"]:checked');
            const playtime = document.getElementById('playtime').value;
            const skillLevel = document.getElementById('skillLevel').value;
            const charactersPlayed = document.getElementById('charactersPlayed');
            const balanceOpinion = document.getElementById('balanceOpinion').value;
            

            const playedOptions = [];
            for (let i = 0; i < charactersPlayed.options.length; i++) {
                if (charactersPlayed.options[i].selected) {
                    playedOptions.push(charactersPlayed.options[i].text);
                }
            }
            

            const characterMap = {
                'joker': 'Joker',
                'pyra_mythra': 'Pyra/Mythra',
                'pikachu': 'Pikachu',
                'peach': 'Peach/Daisy',
                'shulk': 'Shulk',
                'pacman': 'Pac-Man',
                'rob': 'R.O.B.',
                'other': 'Inna'
            };
            

            let message = `Dziękujemy za udział w głosowaniu!\n\n`;
            message += `Nazwa gracza: ${playerName}\n`;
            message += `Twój main: ${characterMap[mainCharacter] || mainCharacter}\n`;
            message += `Twój wybór na #1: ${topPick ? characterMap[topPick.value] || topPick.value : 'nie wybrano'}\n`;
            message += `Czas gry: ${playtime} godzin\n`;
            message += `Poziom umiejętności: ${skillLevel}\n`;
            message += `Często grasz: ${playedOptions.length > 0 ? playedOptions.join(', ') : 'brak danych'}\n`;
            message += `Opinia o balansie: ${balanceOpinion || 'brak'}\n\n`;
            message += `Twój głos został zapisany. Wyniki głosowania będą dostępne na stronie za tydzień.`;
            

            showModal('Podsumowanie głosowania', message);
            

            console.log('Dane z formularza:', {
                playerName, 
                mainCharacter: characterMap[mainCharacter] || mainCharacter,
                topPick: topPick ? characterMap[topPick.value] || topPick.value : null,
                playtime, 
                skillLevel,
                charactersPlayed: playedOptions,
                balanceOpinion
            });
        });
        

        voteForm.addEventListener('reset', function() {
            console.log('Formularz został wyczyszczony');
            showToast('Formularz został wyczyszczony', 'info');
        });
    }
    

    const gameMusic = document.getElementById('gameMusic');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const volumeUpBtn = document.getElementById('volumeUpBtn');
    const volumeDownBtn = document.getElementById('volumeDownBtn');
    
    if (gameMusic) {
        playPauseBtn.addEventListener('click', function() {
            if (gameMusic.paused) {
                gameMusic.play();
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                gameMusic.pause();
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        stopBtn.addEventListener('click', function() {
            gameMusic.pause();
            gameMusic.currentTime = 0;
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
        
        volumeUpBtn.addEventListener('click', function() {
            if (gameMusic.volume < 1) {
                gameMusic.volume = Math.min(1, gameMusic.volume + 0.1);
            }
        });
        
        volumeDownBtn.addEventListener('click', function() {
            if (gameMusic.volume > 0) {
                gameMusic.volume = Math.max(0, gameMusic.volume - 0.1);
            }
        });
        

        gameMusic.addEventListener('ended', function() {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
    }
    

    const menuLinks = document.querySelectorAll('a[href^="#"]');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {

            if (tabletMenuContent && tabletMenuContent.classList.contains('show')) {
                tabletMenuContent.classList.remove('show');
            }
            
            if (mobileMenuContent && mobileMenuContent.classList.contains('show')) {
                mobileMenuContent.classList.remove('show');
            }
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    

    function showModal(title, message) {

        let modal = document.getElementById('customModal');
        
        if (!modal) {

            modal = document.createElement('div');
            modal.id = 'customModal';
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            const modalContent = document.createElement('div');
            modalContent.style.cssText = `
                background: linear-gradient(135deg, #1a1a2e, #0f3460);
                color: white;
                padding: 40px;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
                border: 2px solid #ff375f;
                transform: translateY(-50px);
                transition: transform 0.3s ease;
            `;
            
            const modalTitle = document.createElement('h2');
            modalTitle.style.cssText = `
                color: #00d9ff;
                margin-bottom: 20px;
                font-family: 'Orbitron', sans-serif;
            `;
            
            const modalMessage = document.createElement('div');
            modalMessage.style.cssText = `
                margin-bottom: 30px;
                line-height: 1.6;
                white-space: pre-line;
            `;
            
            const closeButton = document.createElement('button');
            closeButton.innerHTML = '<i class="fas fa-check"></i> OK';
            closeButton.style.cssText = `
                background: linear-gradient(135deg, #ff375f, #9d4edd);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 50px;
                cursor: pointer;
                font-weight: 700;
                font-size: 1.1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                margin: 0 auto;
                transition: all 0.3s ease;
            `;
            
            closeButton.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 10px 20px rgba(157, 78, 221, 0.3)';
            });
            
            closeButton.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
            
            closeButton.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
            
            modal.appendChild(modalContent);
            modalContent.appendChild(modalTitle);
            modalContent.appendChild(modalMessage);
            modalContent.appendChild(closeButton);
            
            document.body.appendChild(modal);
            
            // Animacja pojawienia się
            setTimeout(() => {
                modal.style.opacity = '1';
                modalContent.style.transform = 'translateY(0)';
            }, 10);
        }
        

        modal.querySelector('h2').textContent = title;
        modal.querySelector('div').textContent = message;
        

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #1a1a2e, #0f3460);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
            border-left: 4px solid ${type === 'info' ? '#00d9ff' : '#ff375f'};
            z-index: 1000;
            transform: translateX(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
            max-width: 300px;
        `;
        
        toast.textContent = message;
        document.body.appendChild(toast);
        

        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
            toast.style.opacity = '1';
        }, 10);

        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentNode) {
                    document.body.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
    

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    

    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });
});
