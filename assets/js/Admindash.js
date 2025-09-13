 let candidates = [];
    let totalVotes = 0;
    let resultsProclaimed = false;

    // Initialisation
    document.addEventListener('DOMContentLoaded', function() {
        loadResultsFromAPI();
        simulateRealTimeUpdates();
        loadVotersFromAPI()
        loadCandidatesCount();
        // console.log(loadResultsFromAPI());
    });

    // Charger les résultats depuis l’API
    async function loadResultsFromAPI() {
        try {
            const response = await fetch("http://localhost/ProjetBackend/?action=get_results", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                // body: JSON.stringify({ action: "get_results" })
            });

            if (!response.ok) throw new Error("Erreur serveur");

            const data = await response.json();

            if (data.success) {
                candidates = data.results.map(r => ({
                    name: r.name,
                    party: r.party,
                    votes: parseInt(r.vote_count),
                    color: getRandomColor()
                }));
                totalVotes = data.total_votes;
                updateResults();
            } else {
                alert("Erreur API: " + (data.message || "Inconnue"));
            }
        } catch (error) {
            console.error("Erreur API:", error);
            alert("Impossible de charger les résultats !");
        }
    }

    // Générer une couleur aléatoire pour chaque candidat (si pas stockée en DB)
    function getRandomColor() {
        const colors = ["#007e33", "#ce1126", "#003366", "#ff9500", "#8e44ad", "#009688", "#e91e63"];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Mettre à jour les résultats
    function updateResults() {
        totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votes, 0);
        
        // Mettre à jour les statistiques
        document.getElementById('totalVotes').textContent = totalVotes.toLocaleString();
        document.getElementById('participationRate').textContent = 
            Math.round((totalVotes / 3500) * 100) + '%';
    //      const totalCandidatesElement = document.getElementById('totalCandidates');
    // if (totalCandidatesElement) {
    //     totalCandidatesElement.textContent = candidates.length.toLocaleString();
    // }
        // Générer les résultats des candidats
        const resultsContainer = document.getElementById('candidateResults');
        resultsContainer.innerHTML = '';
        
        candidates.sort((a, b) => b.votes - a.votes).forEach(candidate => {
            const percentage = totalVotes > 0 ? Math.round((candidate.votes / totalVotes) * 100) : 0;
            
            resultsContainer.innerHTML += `
                <div class="candidate-result-card">
                    <h4>${candidate.name}</h4>
                    <p><small>${candidate.party}</small></p>
                    <div class="vote-count">${candidate.votes.toLocaleString()} votes</div>
                    <div class="vote-progress">
                        <div class="vote-progress-bar" style="width: ${percentage}%; background-color: ${candidate.color};"></div>
                    </div>
                    <div>${percentage}% des votes</div>
                </div>
            `;
        });
        
        // Mettre à jour l'heure
        const now = new Date();
        const timeString = now.toLocaleTimeString('fr-FR');
        document.getElementById('lastUpdate').textContent = `Aujourd'hui à ${timeString}`;
        document.getElementById('footerUpdate').textContent = `Aujourd'hui à ${timeString}`;
    }

    // Proclamer les résultats
    function proclaimResults() {
    if (totalVotes === 0) {
        alert('Aucun vote enregistré pour proclamer les résultats.');
        return;
    }

    // arrêter les mises à jour en temps réel
    resultsProclaimed = true;

    // trouver le nombre maximum de voix
    const maxVotes = Math.max(...candidates.map(c => c.votes));

    // récupérer tous les candidats qui ont ce nombre de voix (peut être plusieurs)
    const winners = candidates.filter(c => c.votes === maxVotes);

    if (winners.length > 1) {
        // Cas : égalité entre plusieurs candidats
        const names = winners.map(w => w.name).join(' et ');
        const winnersHtml = winners.map(w => `<strong>${w.name}</strong> (${w.party}) — ${w.votes.toLocaleString()} votes`).join('<br>');

        document.getElementById('winnerSection').innerHTML = `
            <div class="winner-trophy">⚖️</div>
            <h3>ÉGALITÉ</h3>
            <p>Égalité entre ${names}</p>
            <p>${winnersHtml}</p>
            <p><strong>RESULTAT EX-ÆQUO</strong></p>
        `;

        // Ouvre une modal qui liste les ex-aequo (sans confettis)
        showModal(winners);
    } else {
        // Cas : un seul gagnant
        const winner = winners[0];
        const winnerPercentage = Math.round((winner.votes / totalVotes) * 100);

        document.getElementById('winnerSection').innerHTML = `
            <div class="winner-trophy">🏆</div>
            <h3>${winner.name.toUpperCase()}</h3>
            <p>${winner.party} - ${winner.votes.toLocaleString()} votes (${winnerPercentage}%)</p>
            <p><strong>VAINQUEUR DES ÉLECTIONS</strong></p>
        `;

        // Confettis et modal pour le gagnant unique
        createConfetti();
        showModal(winner);
    }
}

    // Afficher la modal de résultats
   function showModal(payload) {
    const modal = document.getElementById('resultsModal');
    const modalWinner = document.getElementById('modalWinner');

    if (Array.isArray(payload)) {
        // payload = liste des candidats ex-aequo
        const title = '🎗️ RÉSULTAT : ÉGALITÉ 🎗️';
        const listHtml = payload.map(w => `
            <div style="margin-bottom:8px;">
                <h4 style="margin:0;">${w.name}</h4>
                <div style="font-size:0.9rem;">${w.party} - ${w.votes.toLocaleString()} votes</div>
            </div>
        `).join('<hr style="margin:8px 0;">');

        modalWinner.innerHTML = `
            <h3>${title}</h3>
            <p>Plusieurs candidats sont à égalité :</p>
            ${listHtml}
            <p style="margin-top:8px;"><strong>Veuillez décider du départage selon vos règles (recomptage, tirage au sort, procédure interne...)</strong></p>
        `;
    } else {
        // payload = un seul gagnant
        const w = payload;
        modalWinner.innerHTML = `
            <h3>🎊 ${w.name} 🎊</h3>
            <p>${w.party} - ${w.votes.toLocaleString()} votes</p>
            <p>Est déclaré vainqueur des élections !</p>
        `;
    }

    modal.style.display = 'flex';
}


    function closeModal() {
        document.getElementById('resultsModal').style.display = 'none';
    }

    // Créer des confettis
    function createConfetti() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'][Math.floor(Math.random() * 5)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}

    // Exporter les résultats
    function exportResultsAsPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Titre
        doc.setFontSize(18);
        doc.text("Résultats de l'élection", 14, 20);

        // Statistiques globales
        doc.setFontSize(12);
        doc.text(`Total des votes: ${totalVotes}`, 14, 30);
        doc.text(`Taux de participation: ${Math.round((totalVotes / 3500) * 100)}%`, 14, 38);

        // Construire le tableau
        const tableData = candidates.map((c, i) => {
            const percentage = totalVotes > 0 ? Math.round((c.votes / totalVotes) * 100) : 0;
            return [i + 1, c.name, c.party, c.votes.toLocaleString(), percentage + "%"];
        });

        doc.autoTable({
            startY: 50,
            head: [['#', 'Candidat', 'Parti', 'Votes', '%']],
            body: tableData,
            theme: 'grid',
            styles: { fontSize: 11, halign: 'center' },
            headStyles: { fillColor: [41, 128, 185] }, // Bleu
            alternateRowStyles: { fillColor: [240, 240, 240] }
        });

        // Sauvegarde
        doc.save(`resultats-election-${new Date().toISOString().split('T')[0]}.pdf`);
    }

    // Simulation de mises à jour en temps réel (rafraîchit depuis l’API toutes les 10s)
    function simulateRealTimeUpdates() {
        setInterval(() => {
            if (!resultsProclaimed) {
                loadResultsFromAPI();
            }
        }, 10000);
    }

    // Charger les électeurs depuis l’API
async function loadVotersFromAPI() {
    try {
        const response = await fetch("http://localhost/ProjetBackend/?action=get_all_voters", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) throw new Error("Erreur serveur");

        const data = await response.json();

        if (data.success) {
            const voters = data.voters;

            // Mettre à jour le compteur total d'électeurs
            const totalElement = document.getElementById('totalVoters');
            if (totalElement) {
                totalElement.textContent = voters.length.toLocaleString();
            }

            // Mettre à jour le tableau des derniers électeurs (limité à 5 ou 10)
            updateVoterTable(voters);
        } else {
            alert("Erreur API électeurs : " + (data.message || "Inconnue"));
        }
    } catch (error) {
        console.error("Erreur API électeurs :", error);
        alert("Impossible de charger les électeurs !");
    }
}

// Afficher la liste/statistiques des électeurs
function updateVoterTable(voters) {
    const tbody = document.querySelector(".data-table tbody");
    if (!tbody) return;

    tbody.innerHTML = ''; // on vide le tableau avant de remplir

    voters.forEach(voter => {
        const statusClass = voter.status === "Inscrit" ? "status-active" : "status-pending";

        tbody.innerHTML += `
            <tr>
                <td>${voter.last_name} ${voter.first_name}</td>
                <td>${voter.voter_code}</td>
                <td>${voter.region}</td>
                <td><span class="status-badge ${statusClass}">${voter.status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn btn-edit"><i class="fas fa-edit"></i></button>
                        <button class="action-btn btn-delete"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
}

async function loadCandidatesCount() {
    try {
        const response = await fetch("http://localhost/ProjetBackend/?action=get_candidates", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) throw new Error("Erreur serveur");

        const data = await response.json();

        if (data.success) {
            const candidates = data.candidates; // récupère la liste des candidats
            const totalCandidates = candidates.length;

            // Mettre à jour l'élément HTML
            const totalCandidatesElement = document.getElementById('totalCandidates');
            if (totalCandidatesElement) {
                totalCandidatesElement.textContent = totalCandidates;
            }
        } else {
            console.warn("Erreur API candidats : " + (data.message || "Inconnue"));
        }
    } catch (error) {
        console.error("Erreur API candidats :", error);
    }
}
