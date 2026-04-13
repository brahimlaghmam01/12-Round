<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$query = $_GET;
$body = json_decode(file_get_contents('php://input'), true) ?: [];
$method = $_SERVER['REQUEST_METHOD'];

include 'config.php';

$routes = [
    'GET:/api/healthz' => function() {
        return ['status' => 'ok'];
    },
    'POST:/api/inscriptions' => 'inscriptions.php',
    'GET:/api/reservations/availability' => 'reservations.php',
    'POST:/api/reservations' => 'reservations.php',
    'GET:/api/reservations/booked' => 'reservations.php',
    'GET:/api/admin/inscriptions' => 'admin.php',
    'DELETE:/api/admin/inscriptions/(\d+)' => 'admin.php',
    'GET:/api/admin/reservations' => 'admin.php',
    'DELETE:/api/admin/reservations/(\d+)' => 'admin.php',
    'GET:/api/admin/stats' => 'admin.php',
];

foreach ($routes as $pattern => $handler) {
    [$method_pattern, $path_pattern] = explode(':', $pattern, 2);
    if ($method !== $method_pattern) continue;
    
    if (preg_match("#^$path_pattern#", $path, $matches)) {
        global $pdo;
        if (is_callable($handler)) {
            $response = $handler(...array_slice($matches, 1));
        } else {
            include $handler;
            $response = handle_request($method, $matches, $query, $body);
        }
        if ($response !== null) {
            echo json_encode($response);
        }
        exit;
    }
}

http_response_code(404);
echo json_encode(['error' => 'Not Found']);
?>

