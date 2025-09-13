  // Fonction pour basculer la visibilité du mot de passe
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const eyeIcon = document.querySelector('.password-toggle i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                eyeIcon.className = 'fas fa-eye-slash';
            } else {
                passwordInput.type = 'password';
                eyeIcon.className = 'fas fa-eye';
            }
        }
        
        // Fonction pour afficher l'aide mot de passe
        function showPasswordHelp() {
            showNotification('Contactez l\'administrateur à camervote@gmail.com pour réinitialiser votre mot de passe.', 'warning');
        }
        
        // Fonction pour vérifier le statut du serveur
        async function checkServerStatus() {
            const serverStatus = document.getElementById('serverStatus');
            
            try {
                const response = await fetch('http://localhost/ProjetBackend/', {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                    }
                });
                
                if (response.ok) {
                    serverStatus.className = 'server-status server-online';
                    serverStatus.innerHTML = '<i class="fas fa-check-circle"></i> Serveur connecté';
                    return true;
                } else {
                    throw new Error('Serveur non disponible');
                }
            } catch (error) {
                serverStatus.className = 'server-status server-offline';
                serverStatus.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Serveur hors ligne';
                return false;
            }
        }
        
        // Fonction pour afficher les notifications
        function showNotification(message, type) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.className = 'notification ' + type;
            notification.style.display = 'block';
            
            // Cacher automatiquement après 5 secondes pour les erreurs/avertissements
            if (type === 'error' || type === 'warning') {
                setTimeout(() => {
                    notification.style.display = 'none';
                }, 5000);
            }
        }
        
        // Fonction pour déterminer la redirection en fonction du type d'utilisateur
        function getRedirectUrl(userData) {
            // Vérifier si c'est l'administrateur
            if (userData.email === 'admin@gmail.com') {
                return './Admindash.html';
            }
            // Pour les autres utilisateurs, rediriger vers Very.html
            return './Very.html';
        }
        
        // Fonction principale
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('loginForm');
            const notification = document.getElementById('notification');
            const loading = document.getElementById('loading');
            const submitBtn = document.getElementById('submitBtn');
            
            // Vérifier le statut du serveur au chargement
            checkServerStatus();
            
            form.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                // Désactiver le bouton pendant le traitement
                submitBtn.disabled = true;
                loading.style.display = 'block';
                notification.style.display = 'none';
                
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                
                // Validation basique
                if (!email || !password) {
                    showNotification('Veuillez remplir tous les champs', 'error');
                    loading.style.display = 'none';
                    submitBtn.disabled = false;
                    return;
                }
                
                try {
                    // Vérifier d'abord que le serveur est accessible
                    const isServerOnline = await checkServerStatus();
                    if (!isServerOnline) {
                        throw new Error('Le serveur est indisponible. Veuillez vérifier que XAMPP/Laragon est démarré.');
                    }
                    
                    // Effectuer la requête de connexion avec timeout
                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 10000);
                    
                    const response = await fetch('http://localhost/ProjetBackend/', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            action: 'login',
                            email: email,
                            password: password
                        }),
                        signal: controller.signal
                    });
                    
                    clearTimeout(timeoutId);
                    
                    // Vérifier le type de contenu de la réponse
                    const contentType = response.headers.get('content-type');
                    if (!contentType || !contentType.includes('application/json')) {
                        throw new Error('Le serveur a retourné une réponse invalide');
                    }
                    
                    const data = await response.json();
                    
                    // Traiter la réponse
                    if (data.success) {
                        showNotification('Connexion réussie ! Redirection...', 'success');
                        
                        // Stocker les informations utilisateur
                        localStorage.setItem('user', JSON.stringify(data.user));
                        localStorage.setItem('isLoggedIn', 'true');
                        localStorage.setItem('lastLogin', new Date().toISOString());
                        
                        // Déterminer la page de redirection en fonction du type d'utilisateur
                        const redirectUrl = getRedirectUrl(data.user);
                        
                        // Rediriger après délai
                        setTimeout(() => {
                            window.location.href = redirectUrl;
                        }, 1500);
                    } else {
                        showNotification(data.message || 'Email ou mot de passe incorrect', 'error');
                    }
                    
                } catch (error) {
                    console.error('Erreur détaillée:', error);
                    
                    if (error.name === 'AbortError') {
                        showNotification('Timeout: Le serveur ne répond pas assez rapidement', 'error');
                    } else if (error.message.includes('Failed to fetch')) {
                        showNotification('Impossible de joindre le serveur. Vérifiez votre connexion internet et que le serveur local est démarré.', 'error');
                    } else if (error.message.includes('indisponible')) {
                        showNotification(error.message, 'error');
                    } else {
                        showNotification('Erreur de connexion: ' + error.message, 'error');
                    }
                } finally {
                    // Réactiver le bouton et cacher le loading
                    loading.style.display = 'none';
                    submitBtn.disabled = false;
                }
            });
            
            // Vérifier périodiquement le statut du serveur
            setInterval(checkServerStatus, 30000);
        });