<?php
require_once __DIR__ . '/../models/User.php';

class AuthController {
    private $db;
    private $user;

    public function __construct($db) {
        $this->db = $db;
        $this->user = new User($db);
    }

    public function register($data) {
        $this->user->nom = $data->nom;
        $this->user->prenom = $data->prenom;
        $this->user->email = $data->email;
        $this->user->password = $data->password;

        if ($this->user->emailExists()) {
            return array("success" => false, "message" => "Email déjà utilisé");
        }

        if ($this->user->register()) {
            return array(
                "success" => true, 
                "message" => "Inscription réussie",
                "user" => array(
                    "id" => $this->user->id,
                    "nom" => $this->user->nom,
                    "prenom" => $this->user->prenom,
                    "email" => $this->user->email
                )
            );
        }

        return array("success" => false, "message" => "Erreur d'inscription");
    }

    public function login($data) {
        $this->user->email = $data->email;
        $stmt = $this->user->login();

        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            if (password_verify($data->password, $row['password'])) {
                return array(
                    "success" => true,
                    "message" => "Connexion réussie",
                    "user" => array(
                        "id" => $row['id'],
                        "nom" => $row['nom'],
                        "prenom" => $row['prenom'],
                        "email" => $row['email']
                    )
                );
            }
        }

        return array("success" => false, "message" => "Email ou mot de passe incorrect");
    }
}
?>