<?php
class Voter {
    private $conn;
    private $table = "voters";

    public $voter_code;
    public $first_name;
    public $last_name;
    public $birth_date;
    public $voting_center;
    public $voting_office;
    public $district;
    public $region;
    public $status;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function verifyVoter() {
        $query = "SELECT * FROM " . $this->table . " 
                  WHERE voter_code = :voter_code AND birth_date = :birth_date";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":voter_code", $this->voter_code);
        $stmt->bindParam(":birth_date", $this->birth_date);
        $stmt->execute();
        
        return $stmt;
    }

    // Méthode pour vérifier seulement par code électeur (sans date de naissance)
    public function verifyVoterByCode() {
        $query = "SELECT * FROM " . $this->table . " 
                  WHERE voter_code = :voter_code";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":voter_code", $this->voter_code);
        $stmt->execute();
        
        return $stmt;
    }

    // Méthode pour obtenir le statut d'un électeur
    public function getVoterStatus() {
        $query = "SELECT status FROM " . $this->table . " 
                  WHERE voter_code = :voter_code";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":voter_code", $this->voter_code);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            return $row['status'];
        }
        
        return null;
    }

    // Méthode pour compter le nombre d'électeurs par statut
    public function countVotersByStatus($status) {
        $query = "SELECT COUNT(*) as count FROM " . $this->table . " 
                  WHERE status = :status";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":status", $status);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['count'];
    }
    public function getAllVoters() {
    $query = "SELECT * FROM " . $this->table . " ORDER BY last_name ASC, first_name ASC";
    $stmt = $this->conn->prepare($query);
    $stmt->execute();
    return $stmt;
}
}
?>                                                      