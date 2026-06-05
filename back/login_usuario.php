<?php
session_start();
include 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../index.html');
    exit;
}

$email = trim($_POST['email'] ?? '');
$senha = trim($_POST['senha'] ?? '');

if (empty($email) || empty($senha)) {
    header('Location: ../index.html?erro=campos');
    exit;
}

$stmt = $conn->prepare("SELECT id, nome, email, senha FROM clientes WHERE email = ? LIMIT 1");
$stmt->bind_param('s', $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    header('Location: ../index.html?erro=credenciais');
    exit;
}

$cliente = $result->fetch_assoc();

if (!password_verify($senha, $cliente['senha'])) {
    header('Location: ../index.html?erro=credenciais');
    exit;
}

$_SESSION['cliente_id']    = $cliente['id'];
$_SESSION['cliente_nome']  = $cliente['nome'];
$_SESSION['cliente_email'] = $cliente['email'];
$_SESSION['tipo']          = 'cliente';

$stmt->close();
$conn->close();

header('Location: ../catalogo.html');
exit;
?>