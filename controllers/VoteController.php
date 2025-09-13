<?php
$base_path = $_SERVER['DOCUMENT_ROOT'] . '/ProjetBackend/';
require_once $base_path . 'models/Vote.php';
require_once $base_path . 'models/Candidate.php';
// ...existing code...

class VoteController {
    private $db;
    private $vote;
    private $candidate;

    public function __construct($db) {
        $this->db = $db;
        $this->vote = new Vote($db);
        $this->candidate = new Candidate($db);
    }

    public function getCandidates() {
        $stmt = $this->candidate->getAllCandidates();
        $candidates = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $candidates[] = $row;
        }

        return array("success" => true, "candidates" => $candidates);
    }

    public function castVote($data) {
        $this->vote->user_id = $data->user_id;
        $this->vote->voter_code = $data->voter_code;
        $this->vote->candidate_id = $data->candidate_id;

        if ($this->vote->hasAlreadyVoted()) {
            return array("success" => false, "message" => "Vous avez déjà voté");
        }

        if ($this->vote->castVote()) {
            return array("success" => true, "message" => "Vote enregistré avec succès");
        }

        return array("success" => false, "message" => "Erreur lors du vote");
    }
}
?>