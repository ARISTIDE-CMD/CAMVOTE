document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('verificationForm');
    const notification = document.getElementById('notification');
    const loading = document.getElementById('loading');
    const resultsSection = document.getElementById('resultsSection');
    const newSearchBtn = document.getElementById('newSearchBtn');
    const proceedToVoteBtn = document.getElementById('proceedToVoteBtn');

    // Cacher la section des résultats au chargement
    resultsSection.style.display = 'none';

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Afficher le chargement
        loading.style.display = 'block';
        notification.style.display = 'none';
        resultsSection.style.display = 'none';

        // Récupérer les valeurs du formulaire
        const voterCode = document.getElementById('voterId').value;
        const birthDate = document.getElementById('birthDate').value;

        try {
            // Envoyer les données au backend
            const response = await fetch('http://localhost/ProjetBackend/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'verify_voter',
                    voter_code: voterCode,
                    birth_date: birthDate
                })
            });

            const data = await response.json();

            // Cacher le chargement
            loading.style.display = 'none';

            if (data.success) {
                // Afficher les informations de l'électeur
                displayVoterInfo(data.voter);

                // Stocker le code électeur pour le vote
                localStorage.setItem('voterCode', voterCode);
                // Stocker le nom et prénom de l'électeur
                localStorage.setItem('infos', JSON.stringify({
                    nom: data.voter.last_name,
                    prenom: data.voter.first_name
                }));
                console.log(data.voter.last_name||'', data.voter.first_name);
                
                // Afficher la section des résultats
                resultsSection.style.display = 'block';

                // Adapter le message selon le statut
                if (data.voter.status === 'Inscrit') {
                    showNotification('Électeur trouvé et inscrit avec succès!', 'success');
                    proceedToVoteBtn.disabled = false;
                } else if (data.voter.status === 'En attente') {
                    showNotification('Votre inscription est en cours de traitement.', 'warning');
                    proceedToVoteBtn.disabled = true;
                } else {
                    showNotification('Votre inscription n\'est pas valide pour voter.', 'error');
                    proceedToVoteBtn.disabled = true;
                }
            } else {
                showNotification(data.message, 'error');
            }
        } catch (error) {
            // Cacher le chargement et afficher l'erreur
            loading.style.display = 'none';
            showNotification('Erreur de connexion au serveur', 'error');
            console.error('Erreur:', error);
        }
    });

    // Afficher les informations de l'électeur
    function displayVoterInfo(voter) {
        document.getElementById('voterName').textContent = voter.first_name + ' ' + voter.last_name;
        document.getElementById('voterNumber').textContent = voter.voter_code;
        document.getElementById('voterBirthDate').textContent = formatDate(voter.birth_date);
        document.getElementById('votingCenter').textContent = voter.voting_center;
        document.getElementById('votingOffice').textContent = voter.voting_office;
        document.getElementById('votingDistrict').textContent = voter.district;
        document.getElementById('votingRegion').textContent = voter.region;
        document.getElementById('voterStatus').textContent = voter.status;

        // Mettre à jour le badge de statut
        const statusBadge = document.getElementById('statusBadge');
        statusBadge.textContent = voter.status;

        if (voter.status === 'Inscrit') {
            statusBadge.className = 'status-badge status-approved';
        } else if (voter.status === 'En attente') {
            statusBadge.className = 'status-badge status-pending';
        } else {
            statusBadge.className = 'status-badge status-rejected';
        }
    }

    // Formater la date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR');
    }

    // Afficher une notification
    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = 'notification ' + type;
        notification.style.display = 'block';
    }

    // Nouvelle recherche
    newSearchBtn.addEventListener('click', function () {
        form.reset();
        resultsSection.style.display = 'none';
        notification.style.display = 'none';
    });

    // Procéder au vote
    proceedToVoteBtn.addEventListener('click', function () {
        window.location.href = 'vote.html';
    });
});