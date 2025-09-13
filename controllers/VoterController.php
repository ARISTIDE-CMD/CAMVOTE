<?php
require_once __DIR__ . '/../models/Voter.php';

class VoterController {
    private $db;
    private $voter;

    public function __construct($db) {
        $this->db = $db;
        $this->voter = new Voter($db);
    }

    public function verifyVoter($voter_code, $birth_date) {
        $this->voter->voter_code = $voter_code;
        $this->voter->birth_date = $birth_date;
        $stmt = $this->voter->verifyVoter();

        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            return array(
                "success" => true,
                "voter" => $row
            );
        }

        return array(
            "success" => false, 
            "message" => "Électeur non trouvé ou date de naissance incorrecte"
        );
    }

    // Méthode pour vérifier seulement le code électeur
    public function verifyVoterCode($voter_code) {
        $this->voter->voter_code = $voter_code;
        $stmt = $this->voter->verifyVoterByCode();

        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            return array(
                "success" => true,
                "voter" => $row
            );
        }

        return array(
            "success" => false, 
            "message" => "Code électeur non trouvé"
        );
    }

    // Méthode pour obtenir les statistiques des électeurs
    public function getVoterStats() {
        $total = $this->voter->countVotersByStatus('%');
        $registered = $this->voter->countVotersByStatus('Inscrit');
        $pending = $this->voter->countVotersByStatus('En attente');
        
        return array(
            "success" => true,
            "stats" => array(
                "total" => $total,
                "registered" => $registered,
                "pending" => $pending
            )
        );
    }
    public function getAllVoters() {
    $stmt = $this->voter->getAllVoters();
    $voters = $stmt->fetchAll(PDO::FETCH_ASSOC);
    return array(
        "success" => true,
        "voters" => $voters
    );
    }
}
?>