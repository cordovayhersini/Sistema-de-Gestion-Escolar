<?php
header("Content-Type: text/html; charset=UTF-8");


$BDD = new mysqli("localhost","root","","walteralpire");

$tam = strlen(dirname($_SERVER["SCRIPT_NAME"]));
if($tam == 1){
    $inc = 0;
}else{
    $inc = 1;
}

$ruta = explode("/", substr($_SERVER["REQUEST_URI"], $tam + $inc));

$data = array(
  "resp" => false,
  "msg"  => "Datos incorrectos",
  "ruta" => $ruta
);

// ======= OBTENER TOKEN =======
$token = $_GET['token'] ?? '';

if (empty($token)) {
    echo json_encode([
        "resp" => false,
        "msg"  => "Token no recibido",
        "ruta" => $ruta
    ]);
    exit;
}

// Seguridad básica
$token = $BDD->real_escape_string($token);

// ====== CONSULTA DE VERIFICACIÓN ======
$sql = "
SELECT 
    e.Nombre,
    e.Apellido,
    e.CI,
    i.Gestion,
    c.Nombre AS Curso
FROM credenciales_qr q
JOIN estudiante e 
   ON q.IdEst = e.IdEst
JOIN inscripcion i 
   ON q.IdInscripcion = i.IdInscripcion
JOIN curso c 
   ON i.IdCurso = c.IdCurso
WHERE q.CodigoQR = '$token'
";

$res = $BDD->query($sql);
$est = $res ? $res->fetch_assoc() : null;
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Verificación de Credencial</title>
<meta name="viewport" content="width=device-width, initial-scale=1">

<style>
body{
  font-family: Arial, Helvetica, sans-serif;
  background:#f4f6f8;
  padding:20px;
}

.card{
  max-width: 420px;
  margin: auto;
  background:white;
  padding:20px;
  border-radius:12px;
  box-shadow:0 2px 8px rgba(0,0,0,.15);
  text-align:center;
}

.ok{
  color:green;
}

.bad{
  color:red;
}
</style>
</head>

<body>

<div class="card">

<?php if(!$est): ?>

  <h2 class="bad">❌ Credencial NO válida</h2>
  <p>Este QR no está registrado o corresponde a una inscripción antigua.</p>

<?php else: ?>

  <h2 class="ok">✅ ESTUDIANTE VERIFICADO</h2>

  <p><b>Nombre:</b><br>
     <?= $est['Nombre']." ".$est['Apellido']; ?>
  </p>

  <p><b>CI:</b><br>
     <?= $est['CI']; ?>
  </p>

  <p><b>Curso:</b><br>
     <?= $est['Curso']; ?>
  </p>

  <p><b>Gestión:</b><br>
     <?= $est['Gestion']; ?>
  </p>

  <p class="ok">
  ✔ El estudiante se encuentra actualmente matriculado en la  
  <b>Unidad Educativa Walter Alpire Durán.</b>
  </p>

<?php endif; ?>

</div>

</body>
</html>
