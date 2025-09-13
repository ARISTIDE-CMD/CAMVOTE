<?php
class User {
    private $conn;
    private $table = "users";

    public $id;
    public $nom;
    public $prenom;
    public $email;
    public $password;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function register() {
        $query = "INSERT INTO " . $this->table . " 
                  SET nom=:nom, prenom=:prenom, email=:email, password=:password";
        
        $stmt = $this->conn->prepare($query);
        $this->password = password_hash($this->password, PASSWORD_DEFAULT);
        
        $stmt->bindParam(":nom", $this->nom);
        $stmt->bindParam(":prenom", $this->prenom);
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $this->password);
        
        if ($stmt->execute()) {
            // Récupérer l'ID de l'utilisateur nouvellement inséré
            $this->id = $this->conn->lastInsertId();
            return true;
        }
        
        return false;
    }

    public function login() {
    $query = "SELECT id, nom, prenom, email, password FROM " . $this->table . " 
              WHERE email = :email";
    
    $stmt = $this->conn->prepare($query);
    $stmt->bindParam(":email", $this->email);
    $stmt->execute();
    
    return $stmt;
}
    // Méthode pour vérifier si un email existe déjà

    public function emailExists() {
        $query = "SELECT id FROM " . $this->table . " 
                  WHERE email = :email";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":email", $this->email);
        $stmt->execute();
        
        return $stmt->rowCount() > 0;
    }

    // Méthode pour obtenir les informations utilisateur par ID
    public function getUserById($id) {
        $query = "SELECT id, nom, prenom, email, created_at FROM " . $this->table . " 
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        
        return $stmt;
    }
}
?>