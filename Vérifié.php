<html>
    <body>
        
    
<div class="container">
    <div class="verification-form">
        <h2>Vérification d'Inscription Électorale</h2>
        <p>Veuillez saisir vos informations pour vérifier votre inscription sur les listes électorales</p>
        
        <form id="verificationForm" action="includes/check_verification.php" method="POST">
            <div class="form-group">
                <label for="region">Région</label>
                <select id="region" name="region" required>
                    <option value="">Sélectionnez votre région</option>
                    <option value="1">Adamaoua</option>
                    <option value="2">Centre</option>
                    <option value="3">Est</option>
                    <option value="4">Extrême-Nord</option>
                    <option value="5">Littoral</option>
                    <option value="6">Nord</option>
                    <option value="7">Nord-Ouest</option>
                    <option value="8">Ouest</option>
                    <option value="9">Sud</option>
                    <option value="10">Sud-Ouest</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="numero_inscription">Numéro d'Inscription</label>
                <input type="text" id="numero_inscription" name="numero_inscription" placeholder="Ex: 05-29-201-8675-24-001555" required>
            </div>
            
            <div class="form-group">
                <label for="nom">Nom</label>
                <input type="text" id="nom" name="nom" placeholder="Votre nom" required>
            </div>
            
            <div class="form-group">
                <label for="prenoms">Prénoms</label>
                <input type="text" id="prenoms" name="prenoms" placeholder="Vos prénoms" required>
            </div>
            
            <div class="form-group">
                <label for="date_naissance">Date de Naissance</label>
                <input type="date" id="date_naissance" name="date_naissance" required>
            </div>
            
            <button type="submit" class="btn btn-primary btn-large">Vérifier mon inscription</button>
        </form>
        
        <div id="resultSection" class="result-section" style="display: none;">
            <!-- Résultats de la vérification -->
        </div>
    </div>
</div>

<script>
document.getElementById('verificationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupération des données du formulaire
    const formData = new FormData(this);
    
    // Envoi des données via AJAX
    fetch(this.action, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        const resultSection = document.getElementById('resultSection');
        resultSection.style.display = 'block';
        
        if (data.status === 'success') {
            resultSection.className = 'result-section success-result';
            resultSection.innerHTML = `
                <div class="result-header">
                    <div class="result-icon success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h2>Inscription confirmée</h2>
                </div>
                <p>Votre inscription a été vérifiée avec succès. Vous êtes bien inscrit sur les listes électorales.</p>
                
                <div class="voter-info">
                    <div class="info-row">
                        <div class="info-label">Nom et prénoms:</div>
                        <div class="info-value">${data.electeur.nom} ${data.electeur.prenoms}</div>
                    </div>
                    <div class="info-row">
                        <div class="info-label">Date de naissance:</div>
                        <div class="info-value">${data.electeur.date_naissance}</div>
                    </div>
                    <div class="info-row">
                        <div class="info-label">Région:</div>
                        <div class="info-value">${data.electeur.region_nom}</div>
                    </div>
                    <div class="info-row">
                        <div class="info-label">Antenne Communale:</div>
                        <div class="info-value">${data.electeur.antenne_communale}</div>
                    </div>
                    <div class="info-row">
                        <div class="info-label">Centre de Vote:</div>
                        <div class="info-value">${data.electeur.centre_vote_nom}</div>
                    </div>
                    <div class="info-row">
                        <div class="info-label">Numéro d'inscription:</div>
                        <div class="info-value">${data.electeur.numero_inscription}</div>
                    </div>
                </div>
                
                ${data.electeur.a_vote ? 
                    '<p class="warning">Vous avez déjà voté pour cette élection.</p>' : 
                    '<a href="login.php" class="btn btn-primary">Se connecter pour voter</a>'
                }
            `;
        } else {
            resultSection.className = 'result-section error-result';
            resultSection.innerHTML = `
                <div class="result-header">
                    <div class="result-icon error-icon">
                        <i class="fas fa-times-circle"></i>
                    </div>
                    <h2>Inscription non trouvée</h2>
                </div>
                <p>Nous n'avons pas trouvé votre inscription avec les informations fournies.</p>
                <p>Veuillez vérifier les informations saisies ou contacter le support ELECAM si vous pensez qu'il s'agit d'une erreur.</p>
            `;
        }
        
        // Défiler vers les résultats
        resultSection.scrollIntoView({ behavior: 'smooth' });
    })
    .catch(error => {
        console.error('Erreur:', error);
    });
});
</script>
</body>
</html>