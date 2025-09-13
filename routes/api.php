<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Gérer les requêtes OPTIONS pour CORS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/VoterController.php';
require_once __DIR__ . '/../controllers/VoteController.php';
require_once __DIR__ . '/../controllers/ResultsController.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];
$request = json_decode(file_get_contents("php://input"));

switch ($method) {
    case 'POST':
        if (isset($request->action)) {
            switch ($request->action) {
                case 'register':
                    $auth = new AuthController($db);
                    echo json_encode($auth->register($request));
                    break;

                case 'login':
                    $auth = new AuthController($db);
                    echo json_encode($auth->login($request));
                    break;

                // case 'verify_voter':
                //     $voter = new VoterController($db);
                //     echo json_encode($voter->verifyVoter($request->voter_code));
                //     break;

                case 'cast_vote':
                    $vote = new VoteController($db);
                    echo json_encode($vote->castVote($request));
                    break;
                case 'verify_voter':  
    $voterController = new VoterController($db);
    
    // Vérifier que les paramètres sont présents
    if (!isset($request->voter_code) || !isset($request->birth_date)) {
        echo json_encode(array(
            "success" => false, 
            "message" => "Paramètres manquants"
        ));
        break;
    }
    
    $result = $voterController->verifyVoter(
        $request->voter_code, 
        $request->birth_date
    );
    echo json_encode($result);
    break;

case 'verify_voter_code':
    $voterController = new VoterController($db);
    
    if (!isset($request->voter_code)) {
        echo json_encode(array(
            "success" => false, 
            "message" => "Code électeur manquant"
        ));
        break;
    }
    
    $result = $voterController->verifyVoterCode($request->voter_code);
    echo json_encode($result);
    break;

case 'get_voter_stats':
    $voterController = new VoterController($db);
    $result = $voterController->getVoterStats();
    echo json_encode($result);
    break;

                default:
                    echo json_encode(array("success" => false, "message" => "Action invalide"));
            }
        }
        break;

    case 'GET':
        if (isset($_GET['action'])) {
            switch ($_GET['action']) {
                case 'get_candidates':
                    $vote = new VoteController($db);
                    echo json_encode($vote->getCandidates());
                    break;

                case 'get_results':
                    $results = new ResultsController($db);
                    echo json_encode($results->getResults());
                    break;
                case 'get_all_voters':
    $voterController = new VoterController($db);
    $result = $voterController->getAllVoters();
    echo json_encode($result);
    break;

                default:
                    echo json_encode(array("success" => false, "message" => "Action invalide"));
            }
        }
        break;

    default:
        echo json_encode(array("success" => false, "message" => "Méthode non autorisée"));
}
?>