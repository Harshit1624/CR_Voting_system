<?php
require 'db.php';

$fullName = $_POST['fullName'];
$email = $_POST['email'];
$idNumber = $_POST['idNumber'];
$dob = $_POST['dob'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);

// Check if email already exists
$check = $conn->prepare("SELECT * FROM voters WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "Email already registered."]);
} else {
    $stmt = $conn->prepare("INSERT INTO voters (full_name, email, id_number, dob, password, has_voted) VALUES (?, ?, ?, ?, ?, 0)");
    $stmt->bind_param("sssss", $fullName, $email, $idNumber, $dob, $password);

    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Registration successful."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Registration failed."]);
    }
}
?>
