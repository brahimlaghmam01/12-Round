<?php
header('Content-Type: application/json');
require_once 'config.php';

// In a real production app, you would use:
// require_once 'vendor/autoload.php';
// \Stripe\Stripe::setApiKey('sk_test_...');

// For this demonstration, we'll simulate the response that Stripe would give.
// In a real implementation, you would call:
// $intent = \Stripe\PaymentIntent::create([...]);
// echo json_encode(['clientSecret' => $intent->client_secret]);

$data = json_decode(file_get_contents('php://input'), true);
$amount = isset($data['amount']) ? $data['amount'] : 0;
$currency = 'usd';

// This is a MOCK response because we don't have the Stripe PHP SDK installed.
// We return a dummy secret that the frontend will recognize as a "development" state
// or I will implement a frontend-only mock if the backend is too complex to setup without SDK.

echo json_encode([
    'clientSecret' => 'pi_mock_secret_' . bin2hex(random_bytes(16)),
    'amount' => $amount,
    'status' => 'requires_payment_method'
]);
?>
