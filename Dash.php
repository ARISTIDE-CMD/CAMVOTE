<?php
// include '../includes/config.php';
// include '../includes/auth.php';

// Vérifier si l'admin est connecté
if (!isAdminLoggedIn()) {
    header('Location: login.php');
    exit;
}

// Récupérer les statistiques
$stmt = $pdo->query("SELECT COUNT(*) as total FROM electeurs");
$total_electeurs = $stmt->fetch()['total'];

$stmt = $pdo->query("SELECT COUNT(*) as total FROM candidats");
$total_candidats = $stmt->fetch()['total'];

$stmt = $pdo->query("SELECT COUNT(*) as total FROM votes");
$total_votes = $stmt->fetch()['total'];

$stmt = $pdo->query("SELECT COUNT(*) as total FROM electeurs WHERE a_vote = TRUE");
$electeurs_votes = $stmt->fetch()['total'];

// Calculer le pourcentage de participation
$participation = $total_electeurs > 0 ? round(($electeurs_votes / $total_electeurs) * 100, 2) : 0;
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin - eVoteCam</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body>
    <div class="admin-container">
        <!-- Sidebar -->
        <div class="sidebar">
            <div class="sidebar-header">
                <h2>eVoteCam Admin</h2>
            </div>
            <ul class="sidebar-menu">
                <li class="active"><a href="index.php"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>
                <li><a href="electeurs.php"><i class="fas fa-users"></i> Électeurs</a></li>
                <li><a href="candidats.php"><i class="fas fa-user-tie"></i> Candidats</a></li>
                <li><a href="votes.php"><i class="fas fa-vote-yea"></i> Votes</a></li>
                <li><a href="settings.php"><i class="fas fa-cog"></i> Paramètres</a></li>
                <li><a href="logout.php"><i class="fas fa-sign-out-alt"></i> Déconnexion</a></li>
            </ul>
        </div>

        <!-- Main Content -->
        <div class="main-content">
            <div class="content-header">
                <h1>Tableau de Bord</h1>
                <p>Bienvenue, <?php echo $_SESSION['admin_nom']; ?></p>
            </div>

            <div class="dashboard-stats">
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-info">
                        <h3><?php echo $total_electeurs; ?></h3>
                        <p>Électeurs inscrits</p>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <div class="stat-info">
                        <h3><?php echo $total_candidats; ?></h3>
                        <p>Candidats</p>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-vote-yea"></i>
                    </div>
                    <div class="stat-info">
                        <h3><?php echo $total_votes; ?></h3>
                        <p>Votes enregistrés</p>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="stat-info">
                        <h3><?php echo $participation; ?>%</h3>
                        <p>Participation</p>
                    </div>
                </div>
            </div>

            <div class="dashboard-charts">
                <div class="chart-card">
                    <h3>Répartition des votes</h3>
                    <div class="chart-container">
                        <canvas id="votesChart"></canvas>
                    </div>
                </div>

                <div class="chart-card">
                    <h3>Participation par région</h3>
                    <div class="chart-container">
                        <canvas id="regionChart"></canvas>
                    </div>
                </div>
            </div>

            <div class="recent-activities">
                <h3>Activités récentes</h3>
                <div class="activity-list">
                    <?php
                    // Récupérer les votes récents
                    $stmt = $pdo->query("
                        SELECT e.nom, e.prenoms, c.nom as candidat_nom, v.date_vote 
                        FROM votes v 
                        JOIN electeurs e ON v.electeur_id = e.id 
                        JOIN candidats c ON v.candidat_id = c.id 
                        ORDER BY v.date_vote DESC 
                        LIMIT 5
                    ");
                    
                    while ($vote = $stmt->fetch()) {
                        echo '
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-vote-yea"></i>
                            </div>
                            <div class="activity-content">
                                <p><strong>' . $vote['nom'] . ' ' . $vote['prenoms'] . '</strong> a voté pour <strong>' . $vote['candidat_nom'] . '</strong></p>
                                <span class="activity-time">' . $vote['date_vote'] . '</span>
                            </div>
                        </div>';
                    }
                    ?>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script>
        // Données pour le graphique des votes
        const votesData = {
            labels: ['Candidat 1', 'Candidat 2', 'Candidat 3', 'Candidat 4'],
            datasets: [{
                data: [45, 30, 15, 10],
                backgroundColor: ['#0072c6', '#ce1126', '#009966', '#ffcc00']
            }]
        };

        // Configuration du graphique des votes
        const votesConfig = {
            type: 'doughnut',
            data: votesData,
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        };

        // Création du graphique des votes
        const votesChart = new Chart(
            document.getElementById('votesChart'),
            votesConfig
        );

        // Données pour le graphique des régions
        const regionData = {
            labels: ['Littoral', 'Centre', 'Ouest', 'Nord', 'Sud'],
            datasets: [{
                label: 'Pourcentage de participation',
                data: [75, 68, 82, 60, 55],
                backgroundColor: '#0072c6'
            }]
        };

        // Configuration du graphique des régions
        const regionConfig = {
            type: 'bar',
            data: regionData,
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        };

        // Création du graphique des régions
        const regionChart = new Chart(
            document.getElementById('regionChart'),
            regionConfig
        );
    </script>
</body>
</html>