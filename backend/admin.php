<?php
global $pdo, $admin_password;
$admin_password = 'gym2024admin';

function handle_request($method, $matches, $query, $body) {
    global $pdo, $admin_password;
    
    if ($method === 'GET' && isset($query['adminPassword']) && $query['adminPassword'] === $admin_password) {
        if (strpos($_SERVER['REQUEST_URI'], '/stats') !== false) {
            $sevenDaysAgo = date('Y-m-d H:i:s', strtotime('-7 days'));
            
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
        
        // List inscriptions or reservations
        $table = strpos($_SERVER['REQUEST_URI'], 'inscriptions') !== false ? 'inscriptions' : 'reservations';
        $stmt = $pdo->query("
            SELECT id, 
                   CASE WHEN $table = 'inscriptions' 
                   THEN full_name ELSE name END as name,
                   phone, 
                   CASE WHEN $table = 'inscriptions' THEN goal ELSE session_type END as type_field,
                   CASE WHEN $table = 'inscriptions' THEN NULL ELSE CONCAT(date, ' ', time) END as session,
                   created_at as createdAt 
            FROM $table ORDER BY created_at DESC
        ");
        return $stmt->fetchAll();
    }
    
    http_response_code(400);
    return ['error' => 'Invalid admin request'];
}
?>

