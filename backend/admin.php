<?php
global $pdo, $admin_password;
$admin_password = 'gym2024admin';

function handle_request($method, $matches, $query, $body) {
    global $pdo, $admin_password;
    
    // Auth check
    if (!isset($query['adminPassword']) || $query['adminPassword'] !== $admin_password) {
        http_response_code(401);
        return ['error' => 'Unauthorized'];
    }
    
    if ($method === 'GET') {
        if (strpos($_SERVER['REQUEST_URI'], '/stats') !== false) {
            $stmt = $pdo->query("SELECT COUNT(*) as count FROM inscriptions");
            $totalInscriptions = $stmt->fetchColumn();
            
            $stmt = $pdo->query("SELECT COUNT(*) as count FROM reservations");
            $totalReservations = $stmt->fetchColumn();
            
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE session_type = ?");
            $stmt->execute(['personal']);
            $personalSessions = $stmt->fetchColumn();
            
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE session_type = ?");
            $stmt->execute(['group']);
            $groupSessions = $stmt->fetchColumn();
            
            return [
                'totalInscriptions' => (int)$totalInscriptions,
                'totalReservations' => (int)$totalReservations,
                'personalSessions' => (int)$personalSessions,
                'groupSessions' => (int)$groupSessions,
            ];
        }
        
        // List inscriptions
        if (strpos($_SERVER['REQUEST_URI'], 'inscriptions') !== false) {
            $stmt = $pdo->query("
                SELECT id, full_name as name, phone, email, goal, created_at as createdAt 
                FROM inscriptions ORDER BY created_at DESC
            ");
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        }
        
        // List reservations
        if (strpos($_SERVER['REQUEST_URI'], 'reservations') !== false) {
            $stmt = $pdo->query("
                SELECT id, name, phone, session_type, date, time, goal, created_at as createdAt 
                FROM reservations ORDER BY created_at DESC
            ");
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        }
    }
    
    // DELETE inscription
    if ($method === 'DELETE' && strpos($_SERVER['REQUEST_URI'], 'inscriptions/') !== false) {
        $id = (int)$matches[1];
        $stmt = $pdo->prepare("DELETE FROM inscriptions WHERE id = ?");
        $success = $stmt->execute([$id]);
        http_response_code($success ? 200 : 404);
        return $success ? ['success' => true] : ['error' => 'Not found'];
    }
    
    // DELETE reservation
    if ($method === 'DELETE' && strpos($_SERVER['REQUEST_URI'], 'reservations/') !== false) {
        $id = (int)$matches[1];
        $stmt = $pdo->prepare("DELETE FROM reservations WHERE id = ?");
        $success = $stmt->execute([$id]);
        http_response_code($success ? 200 : 404);
        return $success ? ['success' => true] : ['error' => 'Not found'];
    }
    
    http_response_code(400);
    return ['error' => 'Invalid request'];
}
?>

