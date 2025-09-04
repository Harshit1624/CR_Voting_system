<?php
$host = 'localhost';
$db = 'voting_system';
$user = 'root'; // Change as needed
$pass = '';     // Change as needed

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
