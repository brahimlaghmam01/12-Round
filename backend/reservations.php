<?php
global $pdo, $admin_password;
$admin_password = 'gym2024admin';

function handle_request($method, $matches, $query, $body) {
    global $pdo, $admin_password;
    
    if ($method === 'GET' && strpos($_SERVER['REQUEST_URI'], 'availability') !== false) {
        $date = $query['date'] ?? '';
        $time = $query['time'] ?? '';
        $sessionType = $query['sessionType'] ?? '';
        
        if (empty($date) || empty($time)) {
            http_response_code(400);
            return ['error' => 'Missing date/time'];
        }
        
        $where = "date = ? AND time = ?";
        $params = [$date, $time];
        if ($sessionType) {
            $where .= " AND session_type = ?";
            $params[] = $sessionType;
        }
        
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE $where");
        $stmt->execute($params);
        $count = $stmt->fetchColumn();
        
        return [
            'available' => $count == 0,
            'message' => $count > 0 ? 'Slot booked' : 'Available'
        ];
    }
    
    if ($method === 'POST') {
        $name = $body['name'] ?? '';
        $phone = $body['phone'] ?? '';
        $sessionType = $body['sessionType'] ?? '';
        $date = $body['date'] ?? '';
        $time = $body['time'] ?? '';
        
        if (empty($name) || empty($phone) || empty($sessionType) || empty($date) || empty($time)) {
            http_response_code(400);
            return ['error' => 'Missing fields'];
        }
        
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ? AND time = ? AND session_type = ?");
        $stmt->execute([$date, $time, $sessionType]);
        if ($stmt->fetchColumn() > 0) {
            http_response_code(400);
            return ['error' => 'Slot already booked'];
        }
        
        $stmt = $pdo->prepare("INSERT INTO reservations (name, phone, session_type, date, time) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$name, $phone, $sessionType, $date, $time]);
        $id = $pdo->lastInsertId();
        
        $stmt = $pdo->prepare("SELECT * FROM reservations WHERE id = ?");
        $stmt->execute([$id]);
        $reservation = $stmt->fetch();
        $reservation['createdAt'] = $reservation['created_at'];
        unset($reservation['created_at']);
        
        http_response_code(201);
        return $reservation;
    }
    
    http_response_code(400);
    return ['error' => 'Invalid request'];
}
?>

