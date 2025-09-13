// Carousel JS
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    let current = 0;

    function showSlide(idx) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === idx);
        });
    }

    function nextSlide() {
        current = (current + 1) % slides.length;
        showSlide(current);
    }

    function prevSlide() {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto-slide every 5s
    setInterval(nextSlide, 5000);
});
// ...existing code...

        // Gestion des modals d'authentification
        document.addEventListener('DOMContentLoaded', function() {
            const loginBtn = document.getElementById('loginBtn');
            const registerBtn = document.getElementById('registerBtn');
            const loginModal = document.getElementById('loginModal');
            const registerModal = document.getElementById('registerModal');
            const closeLogin = document.getElementById('closeLogin');
            const closeRegister = document.getElementById('closeRegister');
            const switchToRegister = document.getElementById('switchToRegister');
            const switchToLogin = document.getElementById('switchToLogin');
            
            loginBtn.addEventListener('click', function() {
                loginModal.style.display = 'flex';
            });
            
            registerBtn.addEventListener('click', function() {
                registerModal.style.display = 'flex';
            });
            
            closeLogin.addEventListener('click', function() {
                loginModal.style.display = 'none';
            });
            
            closeRegister.addEventListener('click', function() {
                registerModal.style.display = 'none';
            });
            
            switchToRegister.addEventListener('click', function(e) {
                e.preventDefault();
                loginModal.style.display = 'none';
                registerModal.style.display = 'flex';
            });
            
            switchToLogin.addEventListener('click', function(e) {
                e.preventDefault();
                registerModal.style.display = 'none';
                loginModal.style.display = 'flex';
            });
            
            // Fermer la modal en cliquant à l'extérieur
            window.addEventListener('click', function(e) {
                if (e.target === loginModal) {
                    loginModal.style.display = 'none';
                }
                if (e.target === registerModal) {
                    registerModal.style.display = 'none';
                }
            });
            
            // Simulation de données pour la démonstration
            if (!localStorage.getItem('voters')) {
                const sampleVoters = [
                    { id: 'ELECT-1001', name: 'Jean Dupont', region: 'Centre', status: 'Inscrit', hasVoted: false },
                    { id: 'ELECT-1002', name: 'Fatou Ndiaye', region: 'Littoral', status: 'Non inscrit', hasVoted: false },
                    { id: 'ELECT-1003', name: 'Marc Tchoua', region: 'Ouest', status: 'Inscrit', hasVoted: false }
                ];
                localStorage.setItem('voters', JSON.stringify(sampleVoters));
            }
            
            if (!localStorage.getItem('candidates')) {
                const sampleCandidates = [
                    { id: 1, name: 'Paul Biya', party: 'RDPC', photo: '👔' },
                    { id: 2, name: 'Maurice Kamto', party: 'MRC', photo: '🎩' },
                    { id: 3, name: 'Cabral Libii', party: 'PCRN', photo: '👓' },
                    { id: 4, name: 'Joshua Osih', party: 'SDF', photo: '🎗️' }
                ];
                localStorage.setItem('candidates', JSON.stringify(sampleCandidates));
            }
        });