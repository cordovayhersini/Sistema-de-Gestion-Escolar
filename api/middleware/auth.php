<?php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$uri = $_SERVER['REQUEST_URI'];

// ✅ Permitir acceso público a login y archivos públicos
$publicRoutes = ['login', 'index', 'inicio', 'auth', 'public'];

foreach ($publicRoutes as $route) {
    if (strpos($uri, $route) !== false) {
        return;
    }
}

if (
    (!isset($_SESSION['user_id']) && !isset($_SESSION['admin_id'])) 
    || !isset($_SESSION['rol'])
) {
    http_response_code(401);
    echo json_encode([
        "resp" => false,
        "msg" => "Sesión no válida. Inicie sesión nuevamente."
    ]);
    exit;
}


// 🔒 Validar roles permitidos
function requireRole($rolesPermitidos = []) {

    if (!isset($_SESSION['rol'])) {
        http_response_code(403);
        echo json_encode([
            "resp" => false,
            "msg" => "Rol no definido"
        ]);
        exit;
    }

    if (!empty($rolesPermitidos) && !in_array($_SESSION['rol'], $rolesPermitidos)) {
        http_response_code(403);
        echo json_encode([
            "resp" => false,
            "msg" => "No tiene permisos para acceder"
        ]);
        exit;
    }
}


?>
