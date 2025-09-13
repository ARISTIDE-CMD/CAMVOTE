<?php
// index.php
ob_start(); // Démarre le buffering de sortie
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once 'routes/api.php';

ob_end_flush(); // Envoie le buffer
?>