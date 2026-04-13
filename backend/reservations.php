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
        
        // If a personal session is already booked at this time, nothing else can be booked.
        // If a group session is booked, maybe we check capacity (but user said disable for others if 1-on-1).
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ? AND time = ? AND session_type = 'personal'");
        $stmt->execute([$date, $time]);
        if ($stmt->fetchColumn() > 0) {
            return ['available' => false, 'message' => 'Coach is in a private session.'];
        }

        // If user wants personal but there's a group session, also blocked?
        if ($sessionType === 'personal') {
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ? AND time = ?");
            $stmt->execute([$date, $time]);
            if ($stmt->fetchColumn() > 0) {
                return ['available' => false, 'message' => 'Coach is unavailable at this time.'];
            }
        } else {
            // For group sessions, check if a personal one is there (already did) or if group capacity reached
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ? AND time = ? AND session_type = 'group'");
            $stmt->execute([$date, $time]);
            $groupCount = $stmt->fetchColumn();
            if ($groupCount >= 10) { // Default capacity
                return ['available' => false, 'message' => 'Group class is full.'];
            }
        }
        
        return ['available' => true, 'message' => 'Available'];
    }

    if ($method === 'GET' && strpos($_SERVER['REQUEST_URI'], 'booked') !== false) {
        $date = $query['date'] ?? '';
        if (empty($date)) {
            http_response_code(400);
            return ['error' => 'Missing date'];
        }
        
        // Return times that are fully unavailable (especially because of personal sessions)
        $stmt = $pdo->prepare("SELECT time, session_type FROM reservations WHERE date = ?");
        $stmt->execute([$date]);
        $booked = $stmt->fetchAll();
        
        return ['booked' => $booked];
    }
    
    if ($method === 'POST') {
        $name = $body['name'] ?? '';
        $phone = $body['phone'] ?? '';
        $sessionType = $body['sessionType'] ?? '';
        $date = $body['date'] ?? '';
        $time = $body['time'] ?? '';
        $goal = $body['goal'] ?? null;
        
        if (empty($name) || empty($phone) || empty($sessionType) || empty($date) || empty($time)) {
            http_response_code(400);
            return ['error' => 'Missing fields'];
        }
        
        // Strict availability check on submission
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ? AND time = ? AND session_type = 'personal'");
        $stmt->execute([$date, $time]);
        if ($stmt->fetchColumn() > 0) {
            http_response_code(400);
            return ['error' => 'Slot already taken by private session'];
        }

        if ($sessionType === 'personal') {
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ? AND time = ?");
            $stmt->execute([$date, $time]);
            if ($stmt->fetchColumn() > 0) {
                http_response_code(400);
                return ['error' => 'Slot unavailable for private session'];
            }
        }
        
        $stmt = $pdo->prepare("INSERT INTO reservations (name, phone, session_type, date, time, goal) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $phone, $sessionType, $date, $time, $goal]);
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

