<?php
// check_paths.php
echo "<h1>Vérification des Chemins</h1>";

$files_to_check = [
    'config/config.php' => __DIR__ . '/config/config.php',
    'database/database.php' => __DIR__ . '/database/database.php',
    'models/User.php' => __DIR__ . '/models/User.php',
    'models/Voter.php' => __DIR__ . '/models/Voter.php',
    'models/Candidate.php' => __DIR__ . '/models/Candidate.php',
    'models/Vote.php' => __DIR__ . '/models/Vote.php',
    'controllers/AuthController.php' => __DIR__ . '/controllers/AuthController.php',
    'controllers/VoterController.php' => __DIR__ . '/controllers/VoterController.php',
    'controllers/VoteController.php' => __DIR__ . '/controllers/VoteController.php',
    'controllers/ResultsController.php' => __DIR__ . '/controllers/ResultsController.php',
    'routes/api.php' => __DIR__ . '/routes/api.php'
];

foreach ($files_to_check as $name => $path) {
    if (file_exists($path)) {
        echo "✅ $name - EXISTE<br>";
        
        // Vérifier le contenu pour les require
        $content = file_get_contents($path);
        if (preg_match('/require_once.*\.\./', $content)) {
            echo "⚠️  $name - Contient des chemins relatifs '..'<br>";
        }
    } else {
        echo "❌ $name - MANQUANT<br>";
    }
}

// Test des chemins spécifiques
echo "<h2>Test des chemins from controllers:</h2>";
$test_path = __DIR__ . '/controllers/../models/Voter.php';
echo "Chemin test: $test_path<br>";
echo "Existe: " . (file_exists($test_path) ? '✅ OUI' : '❌ NON') . "<br>";

$correct_path = __DIR__ . '/models/Voter.php';
echo "Chemin correct: $correct_path<br>";
echo "Existe: " . (file_exists($correct_path) ? '✅ OUI' : '❌ NON') . "<br>";
?>