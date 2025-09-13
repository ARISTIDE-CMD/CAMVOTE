document.addEventListener('DOMContentLoaded', function () {
    const loadingState = document.getElementById('loadingState');
    const errorState = document.getElementById('errorState');
    const votingCard = document.getElementById('votingCard');
    const candidatesGrid = document.getElementById('candidatesGrid');
    const retryButton = document.getElementById('retryButton');

    let selectedCandidateId = null;
      const infos = JSON.parse(localStorage.getItem('infos') || '{}');
        console.log(infos);
      const nom = infos.nom || '';
const prenom = infos.prenom || '';
const code = document.getElementById('codeVoter');
code.textContent = prenom + " " + nom + " | Électeur";
// Générer les initiales
const initiales = (prenom[0] || '') + (nom[0] || '');
const avatar = document.querySelector('.user-avatar');
if (avatar) {
    avatar.textContent = initiales.toUpperCase();
}
    // Charger les candidats depuis l'API
    function loadCandidates() {
        loadingState.style.display = 'block';
        errorState.style.display = 'none';
        votingCard.style.display = 'none';

        fetch('http://localhost/ProjetBackend/?action=get_candidates')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erreur réseau');
                }
                return response.json();
            })
            .then(data => {
                if (data.success) {
                    displayCandidates(data.candidates);
                    loadingState.style.display = 'none';
                    votingCard.style.display = 'block';
                } else {
                    throw new Error(data.message || 'Erreur de chargement des candidats');
                }
            })
            .catch(error => {
                console.error('Erreur:', error);
                loadingState.style.display = 'none';
                errorState.style.display = 'block';
            });
    }

    // Afficher les candidats dans la grille
    function displayCandidates(candidates) {
        candidatesGrid.innerHTML = '';

        candidates.forEach(candidate => {
            const candidateCard = document.createElement('div');
            candidateCard.className = 'candidate-card';
            candidateCard.setAttribute('data-candidate-id', candidate.id);

            // Générer une couleur basée sur l'ID du candidat pour l'avatar
            const colors = ['#007e33', '#ce1126', '#003366', '#ffcc00', '#6a0dad', '#ff6b6b'];
            const color = colors[candidate.id % colors.length];

            // Extraire les initiales du nom
            // const initials = candidate.name.split(' ').map(word => word[0]).join('').toUpperCase();

            const initials = candidate.name
                .split(" ")
                .map(n => n[0])
                .join("")
                .toUpperCase();

            const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">
  <rect width="100" height="100" fill="${color}" />
  <text x="50" y="55" font-size="40" text-anchor="middle" fill="white" dy=".3em">${initials}</text>
</svg>
`;

            // Encoder le SVG en data-uri
            const svgData = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);

            // Construction de la card
            candidateCard.innerHTML = `
    <div class="select-indicator"><i class="fas fa-check-circle"></i></div>
    <img src="${svgData}" alt="${candidate.name}" class="candidate-image">
    <h4 class="candidate-name">${candidate.name}</h4>
    <p class="candidate-party">${candidate.party}</p>
    <p class="candidate-party">${candidate.description}</p>
    <button class="btn btn-outline select-candidate">Sélectionner</button>
`;


            candidatesGrid.appendChild(candidateCard);
        });

        // Ajouter les écouteurs d'événements pour la sélection
        document.querySelectorAll('.candidate-card').forEach(card => {
            card.addEventListener('click', function () {
                selectCandidate(this);
            });
        });

        document.querySelectorAll('.select-candidate').forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                selectCandidate(this.closest('.candidate-card'));
            });
        });
    }

    // Gérer la sélection d'un candidat
    function selectCandidate(card) {
        // Désélectionner tous les candidats
        document.querySelectorAll('.candidate-card').forEach(c => {
            c.classList.remove('selected');
        });

        // Sélectionner le candidat cliqué
        card.classList.add('selected');
        selectedCandidateId = card.getAttribute('data-candidate-id');

        // Activer le bouton de vote
        document.getElementById('voteBtn').disabled = false;
        document.getElementById('voteBtn').classList.remove('btn-disabled');

        // Mettre à jour la modal de confirmation
        const candidateName = card.querySelector('.candidate-name').textContent;
        const candidateParty = card.querySelector('.candidate-party').textContent;
        const candidateImage = card.querySelector('.candidate-image').src;

        document.getElementById('modal-candidate-image').src = candidateImage;
        document.getElementById('modal-candidate-name').textContent = candidateName;
        document.getElementById('modal-candidate-party').textContent = candidateParty;
    }

    // Gérer le clic sur le bouton de vote
    document.getElementById('voteBtn').addEventListener('click', function () {
        if (selectedCandidateId) {
            document.getElementById('confirmationModal').style.display = 'block';
        }
    });

    // Gérer la confirmation de vote
    document.getElementById('modalConfirmBtn').addEventListener('click', function () {
        // Récupérer l'utilisateur connecté
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const voterCode = localStorage.getItem('voterCode');
//         const infos=localStorage.getItem('infos');
//         console.log(infos);
//       const nom = user.nom || '';
// const prenom = user.prenom || '';
// const code = document.getElementById('codeVoter');
// code.textContent = nom + " " + prenom + " | Électeur";
        if (!user.id || !voterCode) {
            alert('Erreur: informations utilisateur manquantes. Veuillez vous reconnecter.');
            return;
        }

        // Envoyer le vote à l'API
        fetch('http://localhost/ProjetBackend/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'cast_vote',
                user_id: user.id,
                voter_code: voterCode,
                candidate_id: selectedCandidateId
            })
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Afficher l'écran de succès
                    document.getElementById('confirmationModal').style.display = 'none';
                    document.getElementById('votingCard').style.display = 'none';
                    document.getElementById('successScreen').style.display = 'block';
                } else {
                    alert('Erreur: ' + data.message);
                }
            })
            .catch(error => {
                console.error('Erreur:', error);
                alert('Erreur lors de l\'envoi du vote. Veuillez réessayer.');
            });
    });

    // Gérer l'annulation dans la modal
    document.getElementById('modalCancelBtn').addEventListener('click', function () {
        document.getElementById('confirmationModal').style.display = 'none';
    });

    // Gérer le bouton de réessai
    retryButton.addEventListener('click', loadCandidates);

    // Gérer le retour à l'accueil
    document.getElementById('returnBtn').addEventListener('click', function () {
        window.location.href = 'index.html';
    });

    // Charger les candidats au démarrage
    loadCandidates();
});