<?php
require 'db.php';

$sql = "SELECT name, party, votes FROM candidates";
$result = $conn->query($sql);

$candidates = [];

while ($row = $result->fetch_assoc()) {
    $candidates[] = $row;
}

echo json_encode($candidates);
?>
