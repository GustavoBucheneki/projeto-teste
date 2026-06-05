<?php
session_start();
include 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../index.html');
    exit;
}

$usuario = trim($_POST['usuario'] ?? '');
$senha   = trim($_POST['senha']   ?? '');

if (empty($usuario) || empty($senha)) {
    header('Location: ../index.html?erro=campos');
    exit;
}

$stmt = $conn->prepare("SELECT id, nome, usuario, senha FROM admins WHERE usuario = ? LIMIT 1");
$stmt->bind_param('s', $usuario);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    header('Location: ../index.html?erro=credenciais');
    exit;
}

$admin = $result->fetch_assoc();

if (!password_verify($senha, $admin['senha'])) {
    header('Location: ../index.html?erro=credenciais');
    exit;
}

$_SESSION['admin_id']   = $admin['id'];
$_SESSION['admin_nome'] = $admin['nome'];
$_SESSION['tipo']       = 'admin';

$stmt->close();
$conn->close();

header('Location: ../catalogo.html');
exit;
?>