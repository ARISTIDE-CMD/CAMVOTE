<?php
session_start();

// Configuration de la base de données
define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'root');
define('DB_PASSWORD', '');
define('DB_NAME', 'evote_cameroon');

// Tentative de connexion à la base de données MySQL
try {
    $pdo = new PDO("mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME, DB_USERNAME, DB_PASSWORD);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec("SET NAMES 'utf8'");
} catch(PDOException $e) {
    die("ERREUR: Impossible de se connecter. " . $e->getMessage());
}

// Fonction pour vérifier si un électeur est connecté
function isElecteurLoggedIn() {
    return isset($_SESSION['electeur_id']);
}

// Fonction pour vérifier si un admin est connecté
function isAdminLoggedIn() {
    return isset($_SESSION['admin_id']);
}
?>