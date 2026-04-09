<?php
global $pdo, $admin_password;
$admin_password = 'gym2024admin';

function handle_request($method, $matches, $query, $body) {
    global $pdo, $admin_password;
    
    if ($method === 'POST') {
        $fullName = $body['fullName'] ?? '';
        $phone = $body['phone'] ?? '';
        $email = $body['email'] ?? null;
        $goal = $body['goal'] ?? '';
        
        if (empty($fullName) || empty($phone) || empty($goal)) {
            http_response_code(400);
            return ['error' => 'Missing required fields'];
        }
        
        $stmt = $pdo->prepare("INSERT INTO inscriptions (full_name, phone, email, goal) VALUES (?, ?, ?, ?)");
        $stmt->execute([$fullName, $phone, $email, $goal]);
        $id = $pdo->lastInsertId();
        
        $stmt = $pdo->prepare("SELECT id, full_name as fullName, phone, email, goal, created_at as createdAt FROM inscriptions WHERE id = ?");
        $stmt->execute([$id]);
        $inscription = $stmt->fetch();
        
        http_response_code(201);
        return $inscription;
    }
    
    if ($method === 'GET' && isset($query['adminPassword']) && $query['adminPassword'] === $admin_password) {
        $stmt = $pdo->query("SELECT id, full_name as fullName, phone, email, goal, created_at as createdAt FROM inscriptions ORDER BY created_at DESC");
        $inscriptions = $stmt->fetchAll();
        return $inscriptions;
    }
    
    if ($method === 'DELETE') {
        $id = (int) $matches[1];
        if (!isset($query['adminPassword']) || $query['adminPassword'] !== $admin_password) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        $stmt = $pdo->prepare("DELETE FROM inscriptions WHERE id = ?");
        $deleted = $stmt->execute([$id]);
        if ($deleted && $stmt->rowCount() > 0) {
            http_response_code(204);
        } else {
            http_response_code(404);
            return ['error' => 'Inscription not found'];
        }
        return null;
    }
    
    http_response_code(400);
    return ['error' => 'Invalid request'];
}
?>

