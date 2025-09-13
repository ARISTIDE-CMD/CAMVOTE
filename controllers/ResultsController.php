<?php
$base_path = $_SERVER['DOCUMENT_ROOT'] . '/ProjetBackend/';
require_once $base_path . 'models/Vote.php';
require_once $base_path . 'models/Candidate.php';
// ...existing code...

class ResultsController {
    private $db;
    private $vote;
    private $candidate;

    public function __construct($db) {
        $this->db = $db;
        $this->vote = new Vote($db);
        $this->candidate = new Candidate($db);
    }

    public function getResults() {
        $query = "SELECT c.name, c.party, COUNT(v.id) as vote_count 
                  FROM votes v 
                  JOIN candidates c ON v.candidate_id = c.id 
                  GROUP BY v.candidate_id 
                  ORDER BY vote_count DESC";

        $stmt = $this->db->prepare($query);
        $stmt->execute();

        $results = array();
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $results[] = $row;
        }

        $total_votes = array_sum(array_column($results, 'vote_count'));

        return array(
            "success" => true,
            "results" => $results,
            "total_votes" => $total_votes
        );
    }
}
?>