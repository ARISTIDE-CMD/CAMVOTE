<?php
class Vote {
    private $conn;
    private $table = "votes";

    public $id;
    public $user_id;
    public $voter_code;
    public $candidate_id;
    public $vote_date;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function hasAlreadyVoted() {
        $query = "SELECT id FROM " . $this->table . " 
                  WHERE voter_code = :voter_code";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":voter_code", $this->voter_code);
        $stmt->execute();
        
        return $stmt->rowCount() > 0;
    }

    public function castVote() {
        $query = "INSERT INTO " . $this->table . " 
                  SET user_id=:user_id, voter_code=:voter_code, 
                      candidate_id=:candidate_id, vote_date=NOW()";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":user_id", $this->user_id);
        $stmt->bindParam(":voter_code", $this->voter_code);
        $stmt->bindParam(":candidate_id", $this->candidate_id);
        
        return $stmt->execute();
    }
}
?>