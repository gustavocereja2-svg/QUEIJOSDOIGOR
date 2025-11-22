<?php
// CAMINHO CORRETO - o conexao.php está na mesma pasta que METODOS!
include __DIR__ . "/../conexao.php";

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

$data = json_decode(file_get_contents('php://input'), true);
$usuario = $data['txtLogin'] ?? '';
$senha = $data['txtSenha'] ?? '';

$stmt = $conexao->prepare("SELECT id_funcionario, nome FROM funcionarios_tb WHERE nome = ? AND senha = ?");
$stmt->bind_param("ss", $usuario, $senha);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    echo json_encode(['success' => true, 'user' => $user]);
} else {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Credenciais inválidas']);
}

$stmt->close();
$conexao->close();
?>