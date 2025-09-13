<?php
session_start();
require_once 'includes/config.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);
    
    if (!empty($username) && !empty($password)) {
        // Vérification dans la base de données
        $stmt = $pdo->prepare("SELECT * FROM administrateurs WHERE nom_utilisateur = ?");
        $stmt->execute([$username]);
        $admin = $stmt->fetch();
        
        if ($admin && password_verify($password, $admin['mot_de_passe'])) {
            // Création de la session
            $_SESSION['admin_id'] = $admin['id'];
            $_SESSION['admin_nom'] = $admin['nom_complet'];
            $_SESSION['admin_acces'] = $admin['niveau_acces'];
            
            // Redirection vers le dashboard
            header('Location: admin-dashboard.php');
            exit;
        } else {
            $error = "Nom d'utilisateur ou mot de passe incorrect.";
        }
    } else {
        $error = "Veuillez remplir tous les champs.";
    }
}
?>

<!-- Le code HTML resterait le même, avec une petite modification pour afficher les erreurs PHP -->
<div id="errorAlert" class="alert alert-error" style="<?php echo empty($error) ? 'display: none;' : ''; ?>">
    <i class="fas fa-exclamation-circle"></i> <span id="errorMessage"><?php echo $error; ?></span>
</div>