<?php
require 'db.php';

$email = $_POST['email'];
$candidateId = $_POST['candidateId'];

// Ensure voter has not voted
$stmt = $conn->prepare("SELECT has_voted FROM voters WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();
$voter = $result->fetch_assoc();

if ($voter['has_voted']) {
    echo json_encode(["status" => "error", "message" => "You have already voted."]);
    exit;
}

// Update candidate votes
$conn->query("UPDATE candidates SET votes = votes + 1 WHERE id = $candidateId");

// Mark voter as voted
$stmt = $conn->prepare("UPDATE voters SET has_voted = 1 WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();

echo json_encode(["status" => "success", "message" => "Vote submitted."]);
?>
