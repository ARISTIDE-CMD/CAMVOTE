<?php
class Candidate {
    private $conn;
    private $table = "candidates";

    public $id;
    public $name;
    public $party;
    public $photo;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAllCandidates() {
        $query = "SELECT * FROM " . $this->table . " 
                  ORDER BY name ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt;
    }
}
?>