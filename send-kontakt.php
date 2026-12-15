<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['sent' => false]);
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || !preg_match('//u', $value) || str_contains($value, "\0")) {
        return '';
    }
    if ($key !== 'besked' && preg_match('/[\r\n]/', $value)) {
        return '';
    }
    return preg_replace('/^\s+|\s+$/u', '', $value) ?? '';
}

$name = field('navn');
$email = field('email');
$message = str_replace(["\r\n", "\r"], "\n", field('besked'));
$errors = [];

if ($name === '' || mb_strlen($name, 'UTF-8') > 120) {
    $errors['navn'] = 'Skriv dit navn med højst 120 tegn.';
}
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Skriv en gyldig e-mailadresse, fx navn@eksempel.dk.';
}
if ($message === '' || mb_strlen($message, 'UTF-8') > 5000) {
    $errors['besked'] = 'Skriv en besked med højst 5000 tegn.';
}
if ($errors) {
    respond(422, ['sent' => false, 'errors' => $errors]);
}

$configPath = dirname(__DIR__) . '/private/kontakt-config.php';
try {
    if (!is_readable($configPath)) {
        respond(503, ['sent' => false]);
    }
    $config = require $configPath;
    $password = $config['password'] ?? '';
    if (!is_string($password) || $password === '' || $password === 'INDSÆT_POSTKASSENS_ADGANGSKODE') {
        respond(503, ['sent' => false]);
    }

    require_once __DIR__ . '/PHPMailer/src/Exception.php';
    require_once __DIR__ . '/PHPMailer/src/PHPMailer.php';
    require_once __DIR__ . '/PHPMailer/src/SMTP.php';

    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = 'websmtp.simply.com';
    $mail->Port = 587;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->SMTPAuth = true;
    $mail->Username = 'kontakt@xn--eapzealand-35a.dk';
    $mail->Password = $password;
    $mail->Timeout = 15;

    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($mail->Username, 'Pigelilll');
    $mail->addAddress('eaf001@edu.zealand.dk');
    $mail->addReplyTo($email);
    $mail->Subject = 'Ny besked fra portfolioen';
    $mail->Body = "Navn: $name\nE-mail: $email\n\n$message";

    if ($mail->send()) {
        respond(200, ['sent' => true]);
    }
    respond(502, ['sent' => false]);
} catch (Throwable $exception) {
    respond(502, ['sent' => false]);
}
