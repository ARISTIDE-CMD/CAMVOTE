<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$servername = "localhost";
$username   = "root";  
$password   = "";      
$dbname     = "gestionSuiviLivraisons";

// Connexion à la base de données
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Connexion échouée : " . $conn->connect_error]));
}

// Vérifie que les champs existent dans $_POST
if (isset($_POST['name'], $_POST['email'], $_POST['prenom'], $_POST['password'])) {
    $nom      = $_POST['name'];
    $email    = $_POST['email'];
    $prenom    = $_POST['phone'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    $stmt = $conn->prepare("INSERT INTO user (nom, prenom, email, password) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("sssi", $nom, $email, $password, $phone);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Utilisateur enregistré"]);
    } else {
        echo json_encode(["success" => false, "message" => $stmt->error]);
    }

    $stmt->close();
} else {
    echo json_encode(["success" => false, "message" => "Champs manquants"]);
}

$conn->close();
?>
