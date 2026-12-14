<?php
header("Content-Type: application/json");
$BDD=new mysqli("localhost","root","","walteralpire");
$tam=strlen(dirname($_SERVER["SCRIPT_NAME"]));
if($tam==1){$inc=0;}else{$inc=1;}
$ruta=explode("/",substr($_SERVER["REQUEST_URI"],$tam+$inc));
$data=array("resp"=>false,"msg"=>"Datos  incorrectos","ruta"=>$ruta);


// Si el cliente envía JSON en lugar de form-data
if (stripos($_SERVER["CONTENT_TYPE"] ?? "", "application/json") !== false) {
    $raw = file_get_contents("php://input");
    $json = json_decode($raw, true);
    if (json_last_error() === JSON_ERROR_NONE && is_array($json)) {
        $_POST = array_merge($_POST, $json);
    }
}


   session_start();


$action = $_POST['action'] ?? $_GET['action'] ?? '';

// ❌ No proteger login
if ($action !== 'login') {
    require_once __DIR__ . '/middleware/auth.php';
}

// ❌ No proteger login
if ($action !== 'login_admin') {
    require_once __DIR__ . '/middleware/auth.php';
}


switch($ruta[0])
{ 

 case "login":

    $ci    = $_POST["ci"] ?? '';
    $cargo = $_POST["cargo"] ?? '';
    $pwd   = $_POST["password"] ?? '';

    if ($ci === '' || $cargo === '') {
        echo json_encode(["resp" => false, "msg" => "Datos incompletos"]);
        exit;
    }

    // ==============================
    // LOGIN ESTUDIANTE (sin password)
    // ==============================
    if ($cargo === "Estudiante") {

        $stmt = $BDD->prepare("
            SELECT IdEst, Nombre, Apellido, CI, Cargo, Direccion, Celular, Genero, Fech_Nac
            FROM estudiante
            WHERE CI = ?
            LIMIT 1
        ");
        $stmt->bind_param("s", $ci);
        $stmt->execute();
        $res = $stmt->get_result();

        if ($res && $res->num_rows === 1) {

            $user = $res->fetch_assoc();

            $_SESSION['user_id'] = $user["IdEst"];
            $_SESSION['rol'] = "Estudiante";

session_regenerate_id(true);

            echo json_encode([
                "resp" => true,
                "rol"  => "Estudiante",
                "id"   => $user["IdEst"],
                "user" => $user
            ]);

        } else {
            echo json_encode(["resp" => false, "msg" => "Credenciales incorrectas"]);
        }

        $stmt->close();
        exit;
    }

    // ==============================
    // LOGIN MAESTRO / SECRETARIA
    // ==============================
    if ($pwd === '') {
        echo json_encode(["resp" => false, "msg" => "Contraseña requerida"]);
        exit;
    }

    $pwd = trim($pwd);

error_log("PWD RECIBIDA: [" . $pwd . "]");



$map = [
    "Maestro"    => ["tabla" => "profesor",   "id" => "IdProfesor"],
    "Secretaria" => ["tabla" => "secretaria", "id" => "IdSecretaria"],
    "Lector"     => ["tabla" => "lector",     "id" => "IdLector"]
];


    if (!isset($map[$cargo])) {
        echo json_encode(["resp" => false, "msg" => "Rol no válido"]);
        exit;
    }

    $tabla = $map[$cargo]["tabla"];
    $idKey = $map[$cargo]["id"];

    // 👉 Buscamos SOLO por CI (más estable)
    $stmt = $BDD->prepare("
        SELECT *
        FROM $tabla
        WHERE CI = ?
        LIMIT 1
    ");
    $stmt->bind_param("s", $ci);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $res->num_rows === 1) {

        $user = $res->fetch_assoc();

$hashDB = trim($user["Contraseña"] ?? '');
error_log("HASH EN BD: [" . $hashDB . "]");

        $hashDB = trim($user["Contraseña"] ?? '');

        // Si la contraseña está vacía en BD
        if ($hashDB === '') {
            echo json_encode(["resp" => false, "msg" => "Contraseña no configurada"]);
            exit;
        }

        $pwdValida = false;

        // 1️⃣ Verificar hash moderno
        if (password_verify($pwd, $hashDB)) {
            $pwdValida = true;
        }

        // 2️⃣ Si estaba en texto plano, la migramos a hash
        elseif ($hashDB === $pwd) {

            $nuevoHash = password_hash($pwd, PASSWORD_DEFAULT);

            $update = $BDD->prepare("UPDATE $tabla SET Contraseña = ? WHERE CI = ?");
            $update->bind_param("ss", $nuevoHash, $ci);
            $update->execute();
            $update->close();

            $pwdValida = true;
        }

        if (!$pwdValida) {
            echo json_encode(["resp" => false, "msg" => "Credenciales incorrectas"]);
            exit;
        }

        unset($user["Contraseña"]);

        $_SESSION['user_id'] = $user[$idKey];
        $_SESSION['rol'] = $cargo;


session_regenerate_id(true);


        echo json_encode([
            "resp" => true,
            "rol"  => $cargo,
            "id"   => $user[$idKey],
            "user" => $user
        ]);

    } else {
        echo json_encode(["resp" => false, "msg" => "Credenciales incorrectas"]);
    }

    $stmt->close();
    exit;

break;


case "login_admin":

    $ci    = "13735440Cordova";
    $email = "cordovayhersini@gmail.com";
    $pwd   = "Cordovayhersini2002$1373$";

    if ($ci === '' || $email === '' || $pwd === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "Datos incompletos"
        ]);
        exit;
    }

    $ci    = trim($ci);
    $email = trim($email);
    $pwd   = trim($pwd);

    // ==============================
    // LOGIN ADMIN
    // ==============================
    $stmt = $BDD->prepare("
        SELECT IdAdmin, CI, Correo, Contraseña
        FROM admin
        WHERE CI = ? AND Correo = ?
        LIMIT 1
    ");
    $stmt->bind_param("ss", $ci, $email);
    $stmt->execute();
    $res = $stmt->get_result();

    if (!$res || $res->num_rows !== 1) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Credenciales incorrectas"
        ]);
        exit;
    }

    $admin = $res->fetch_assoc();
    $hashDB = trim($admin["Contraseña"] ?? '');

    if ($hashDB === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "Contraseña no configurada"
        ]);
        exit;
    }

    $pwdValida = false;

    // ✔ Hash moderno
    if (password_verify($pwd, $hashDB)) {
        $pwdValida = true;
    }
    // ✔ Migración desde texto plano
    elseif ($pwd === $hashDB) {

        $nuevoHash = password_hash($pwd, PASSWORD_DEFAULT);

        $upd = $BDD->prepare("
            UPDATE admin SET Contraseña = ? WHERE IdAdmin = ?
        ");
        $upd->bind_param("si", $nuevoHash, $admin["IdAdmin"]);
        $upd->execute();
        $upd->close();

        $pwdValida = true;
    }

    if (!$pwdValida) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Credenciales incorrectas"
        ]);
        exit;
    }

    // ==============================
    // SESIÓN ADMIN
    // ==============================
    $_SESSION["admin_id"] = $admin["IdAdmin"];
    $_SESSION["rol"] = "Admin";

    session_regenerate_id(true);

   echo json_encode([
    "resp"   => true,
    "rol"    => "Admin",
    "id"     => $admin["IdAdmin"],
    "ci"     => $admin["CI"],
    "email"  => $admin["Correo"]
]);


    exit;

break;

case "obtener_usuario_detallado":

    $ci = $_POST["ci"] ?? '';
    $cargo = $_POST["cargo"] ?? '';

    if (empty($ci) || empty($cargo)) {
        $data = ["resp" => false, "msg" => "Datos insuficientes"];
        break;
    }

    // Asegurar que el CI sea seguro
    $ci = $BDD->real_escape_string($ci);
    $cargo = $BDD->real_escape_string($cargo);

    // ======================
    // 🔍 SELECCIÓN POR CARGO
    // ======================
    if ($cargo === "Secretaria") {

        // SOLO buscar en tabla secretaria
        $sql = "
            SELECT 
                IdSecretaria AS Id,
                Nombre,
                Apellido,
                Cargo,
                CI,
                Celular,
                Celfam,
                Correo,
                Direccion,
                Genero,
                Fech_Nac AS FechaNacimiento,
                Fech_Reg AS FechaRegistro
            
            FROM secretaria
            WHERE CI = '$ci'
            LIMIT 1
        ";

    } elseif ($cargo === "Maestro") {

        // SOLO buscar en tabla profesor
        $sql = "
            SELECT 
                IdProfesor AS Id,
                Nombre,
                Apellido,
                Cargo,
                CI,
                Celular,
                Celfam,
                Correo,
                Direccion,
                Genero,
                Fech_Nac AS FechaNacimiento,
                Fech_Reg AS FechaRegistro
              
            FROM profesor
            WHERE CI = '$ci'
            LIMIT 1
        ";

    } elseif ($cargo === "Estudiante") {

        // SOLO buscar en tabla estudiante
        $sql = "
            SELECT 
                IdEst AS Id,
                Nombre,
                Apellido,
                Cargo,
                CI,
                Celular,
                Celfam,
                Correo,
                Direccion,
                Genero,
                Fech_Nac AS FechaNacimiento,
                Fech_Reg AS FechaRegistro,
                Materias,
                Foto
            FROM estudiante
            WHERE CI = '$ci'
            LIMIT 1
        ";

    } else {
        $data = ["resp" => false, "msg" => "Cargo no válido"];
        break;
    }

    // ======================
    // 🔍 EJECUTAR CONSULTA
    // ======================
    $res = $BDD->query($sql);

    if ($res && $res->num_rows > 0) {
        $usuario = $res->fetch_assoc();
        $data = ["resp" => true, "usuario" => $usuario];
    } else {
        $data = [
            "resp" => false, 
            "msg" => "No se encontraron datos del usuario con ese CI en la tabla correspondiente"
        ];
    }

break;


case "obtener_estudiante_detallado":

    $ci = $_POST["ci"] ?? '';

    if (empty($ci)) {
        $data = ["resp" => false, "msg" => "CI no recibido"];
        break;
    }

    $ci = $BDD->real_escape_string($ci);

    // ======================
    // 🔍 ESTUDIANTE + INSCRIPCIÓN DE LA GESTIÓN MÁS RECIENTE
    // ======================
    $sql = "
        SELECT 
            est.IdEst AS IdEst,
            est.Nombre,
            est.Apellido,
            est.Cargo,
            est.CI,
            est.Celular,
            est.Celfam,
            est.Correo,
            est.Genero,
            est.Direccion,
            est.Fech_Nac AS FechaNacimiento,
            est.Fech_Reg AS FechaRegistro,
            est.Foto,

            ins.IdInscripcion AS IdInscripcionActual,
            ins.Gestion AS GestionActual,

            c.Nombre AS CursoActual

        FROM estudiante AS est

        LEFT JOIN inscripcion AS ins 
            ON est.IdEst = ins.IdEst

        LEFT JOIN curso AS c 
            ON ins.IdCurso = c.IdCurso

        WHERE est.CI = '$ci'

        ORDER BY ins.Gestion DESC   -- 👈 clave para tomar la gestión vigente
        LIMIT 1
    ";

    $res = $BDD->query($sql);

    if ($res && $res->num_rows > 0) {
        $usuario = $res->fetch_assoc();

        // Si no tiene inscripción en ninguna gestión
        if (empty($usuario['IdInscripcionActual'])) {
            $usuario['IdInscripcionActual'] = null;
            $usuario['CursoActual'] = null;
            $usuario['GestionActual'] = null;
        }

        $data = ["resp" => true, "usuario" => $usuario];
    } else {
        $data = [
            "resp" => false,
            "msg" => "No se encontraron datos del estudiante"
        ];
    }

break;

case "generar_o_buscar_qr_estudiante":

  $IdEst = $_POST['IdEst'] ?? 0;
  $CI = $_POST['CI'] ?? '';
  $IdInscripcion = $_POST['IdInscripcion'] ?? 0;

  if(!$IdEst || !$CI || !$IdInscripcion){
     $data = ["resp"=>false, "msg"=>"Faltan datos"];
     break;
  }

  // 1) Ver si ya existe QR para esta inscripción
  $sql = "
    SELECT CodigoQR 
    FROM credenciales_qr
    WHERE IdInscripcion = '$IdInscripcion'
  ";

  $r = $BDD->query($sql);

  if($r && $r->num_rows > 0){
     $fila = $r->fetch_assoc();
     $data = ["resp"=>true, "CodigoQR"=>$fila['CodigoQR']];
     break;
  }

  // 2) Si no existe, crear uno nuevo
  $codigoQR = bin2hex(random_bytes(16));

  $sql2 = "
    INSERT INTO credenciales_qr
    (IdEst, CI, IdInscripcion, CodigoQR)
    VALUES ('$IdEst','$CI','$IdInscripcion','$codigoQR')
  ";

  $BDD->query($sql2);

  $data = ["resp"=>true, "CodigoQR"=>$codigoQR];

break;



	// Nuevo case para obtener las materias asignadas a un estudiante
case "materias":
    $ci = intval($_POST["ci"] ?? 0, 10);

    // Validar CI
    if (preg_match('/^[0-9]+$/', $ci)) {

        // Preparar la consulta segura
        $stmt = $BDD->prepare("
            SELECT c.Nombre AS Curso, m.Descripcion
            FROM estudiante e
            JOIN inscripcion i ON e.IdEst = i.IdEst
            JOIN maestro_materia_curso cm ON i.IdCurso = cm.IdCurso
            JOIN materias m ON cm.IdMateria = m.IdMateria
            JOIN curso c ON i.IdCurso = c.IdCurso
            WHERE e.CI = ? AND i.Gestion = YEAR(CURDATE())
        ");
        $stmt->bind_param("i", $ci); // CI es número entero
        $stmt->execute();
        $result = $stmt->get_result();

        $materias = [];
        $curso = '';

        while ($row = $result->fetch_assoc()) {
            $materias[] = $row['Descripcion'];
            $curso = $row['Curso']; // Todos los registros del mismo estudiante tienen el mismo curso
        }

        if (count($materias) > 0) {
            $data = [
                "resp" => true,
                "curso" => $curso,
                "materias" => $materias
            ];
        } else {
            $data = ["resp" => false, "msg" => "No se encontraron materias para este estudiante."];
        }

        $stmt->close();
    } else {
        $data = ["resp" => false, "msg" => "CI inválido."];
    }
    break;




    //CURSOOOOOOS
    case "cursos":
    // Consultar todos los cursos
    $query = "SELECT IdCurso, Nombre, Descripcion FROM curso";
    $cursosQuery = $BDD->query($query);

    $cursos = array();
    while ($curso = $cursosQuery->fetch_assoc()) {
        $cursos[] = array(
            "IdCurso" => $curso["IdCurso"],
            "Nombre" => $curso["Nombre"],
            "Descripcion" => $curso["Descripcion"]
        );
    }

    if (count($cursos) > 0) {
        $data = array("resp" => true, "cursos" => $cursos);
    } else {
        $data = array("resp" => false, "msg" => "No se encontraron cursos.");
    }
    break;



    case "cursos_cantidad":

$gestion = isset($_POST["Gestion"]) ? intval($_POST["Gestion"]) : date("Y");

$query = "
SELECT 
    c.IdCurso,
    c.Nombre,
    c.Descripcion,
    COUNT(ins.IdInscripcion) AS TotalEstudiantes
FROM curso c
LEFT JOIN inscripcion ins 
    ON ins.IdCurso = c.IdCurso 
    AND ins.Gestion = '$gestion'
GROUP BY c.IdCurso
ORDER BY c.Nombre ASC
";

$cursosQuery = $BDD->query($query);

$cursos = [];

if ($cursosQuery && $cursosQuery->num_rows > 0) {

    while ($curso = $cursosQuery->fetch_assoc()) {

        $cursos[] = [
            "IdCurso" => $curso["IdCurso"],
            "Nombre" => $curso["Nombre"],
            "Descripcion" => $curso["Descripcion"],
            "TotalEstudiantes" => $curso["TotalEstudiantes"]
        ];
    }

    $data = [
        "resp" => true,
        "cursos" => $cursos,
        "gestion" => $gestion
    ];

} else {

    $data = [
        "resp" => false,
        "msg" => "No se encontraron cursos."
    ];
}

break;


// ==========================
// MATERIAS CURSADAS DEL ESTUDIANTE
// ==========================
case "materias_cursadas_estudiante":

    // Recibir IdEst desde POST
    $IdEst = $_POST["IdEst"] ?? '';

    if (empty($IdEst)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "ID de estudiante no proporcionado"
        ]);
        exit;
    }

    // Preparar consulta usando IdEst (clave primaria)
    $stmt = $BDD->prepare("
        SELECT 
            c.Nombre AS Curso,
            m.Descripcion AS Materia
        FROM inscripcion i
        JOIN maestro_materia_curso cm ON i.IdCurso = cm.IdCurso
        JOIN materias m ON cm.IdMateria = m.IdMateria
        JOIN curso c ON i.IdCurso = c.IdCurso
        WHERE i.IdEst = ? 
          AND i.Gestion = YEAR(CURDATE())
    ");

    $stmt->bind_param("i", $IdEst);
    $stmt->execute();
    $result = $stmt->get_result();

    $materias = [];
    $curso = '';

    while ($row = $result->fetch_assoc()) {
        $materias[] = $row["Materia"];
        $curso = $row["Curso"];
    }

    if (!empty($materias)) {
        $data = [
            "resp" => true,
            "curso" => $curso,
            "materias" => $materias
        ];
    } else {
        $data = [
            "resp" => false, 
            "msg" => "No se encontraron materias para este estudiante."
        ];
    }

    echo json_encode($data);
    $stmt->close();
    exit;

break;

case "materias_estudiante":

    header('Content-Type: application/json; charset=utf-8');
    ob_clean();

    $IdEst  = $_POST["IdEst"] ?? '';
    $gestion = $_POST["gestion"] ?? '';

    if (empty($IdEst) || empty($gestion)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "IdEst o gestión no proporcionados"
        ]);
        exit;
    }

    $stmt = $BDD->prepare("
        SELECT DISTINCT
            c.Nombre AS Curso,
            m.IdMateria,
            m.Descripcion AS Materia
        FROM inscripcion i
        INNER JOIN maestro_materia_curso cm ON i.IdCurso = cm.IdCurso
        INNER JOIN materias m ON cm.IdMateria = m.IdMateria
        INNER JOIN curso c ON i.IdCurso = c.IdCurso
        WHERE i.IdEst = ?
          AND i.Gestion = ?
        ORDER BY m.Descripcion
    ");

    $stmt->bind_param("ii", $IdEst, $gestion);
    $stmt->execute();
    $res = $stmt->get_result();

    $materias = [];
    $curso = null;

    while ($row = $res->fetch_assoc()) {
        $materias[] = [
            "IdMateria" => $row["IdMateria"],
            "Nombre"    => $row["Materia"]
        ];
        $curso = $row["Curso"];
    }

    if ($materias) {
        echo json_encode([
            "resp" => true,
            "curso" => $curso,
            "materias" => $materias
        ], JSON_UNESCAPED_UNICODE);
    } else {
        echo json_encode([
            "resp" => false,
            "msg" => "No hay materias en esta gestión"
        ]);
    }

    $stmt->close();
    exit;

break;



case "curso":
    $ci = intval($_POST["ci"] ?? 0, 10); // base 10

    // Validar CI (solo números)
    if (preg_match('/^[0-9]+$/', $ci)) {

        // Preparar consulta segura
        $stmt = $BDD->prepare("
            SELECT c.IdCurso, c.Descripcion
            FROM estudiante e
            JOIN inscripcion i ON e.IdEst = i.IdEst
            JOIN curso c ON i.IdCurso = c.IdCurso
            WHERE e.CI = ? AND i.Gestion = YEAR(CURDATE())
            LIMIT 1
        ");
        $stmt->bind_param("i", $ci); // CI como entero
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result && $row = $result->fetch_assoc()) {
            $data = [
                "resp"   => true,
                "IdCurso"=> $row["IdCurso"],       // 👈 ahora sí mandas el ID
                "curso"  => $row["Descripcion"]
            ];
        } else {
            $data = ["resp" => false, "msg" => "Curso no encontrado."];
        }

        $stmt->close();
    } else {
        $data = ["resp" => false, "msg" => "CI inválido."];
    }
    break;


    //materias por curso notas secretaria 
    case "mostrar_materias_por_curso":
    $idCurso = $BDD->real_escape_string($_POST["IdCurso"]);
    $sql = "SELECT m.IdMateria, m.Descripcion 
            FROM maestro_materia_curso mmc
            INNER JOIN materias m ON mmc.IdMateria = m.IdMateria
            WHERE mmc.IdCurso = '$idCurso'";
    $res = $BDD->query($sql);
    $materias = [];
    while($row = $res->fetch_assoc()){
        $materias[] = $row;
    }
    echo json_encode(["resp"=>true, "materias"=>$materias]);
    break;






    case "insertarCurso":
    $id = $_POST["IdCurso"] ?? '';
    $nombre = $_POST["Nombre"] ?? '';
    $descripcion = $_POST["Descripcion"] ?? '';

    if (!empty($id) && !empty($nombre) && !empty($descripcion)) {
        // Preparar consulta segura
        $stmt = $BDD->prepare("INSERT INTO curso (IdCurso, Nombre, Descripcion) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $id, $nombre, $descripcion);

        if ($stmt->execute()) {
            $data = array("resp" => true, "msg" => "Curso insertado correctamente.");
        } else {
            $data = array("resp" => false, "msg" => "Error al insertar curso: " . $BDD->error);
        }
        $stmt->close();
    } else {
        $data = array("resp" => false, "msg" => "Todos los campos son obligatorios.");
    }
    break;

case "modificarCurso":
    $id = $_POST["IdCurso"] ?? '';
    $nombre = $_POST["Nombre"] ?? '';
    $descripcion = $_POST["Descripcion"] ?? '';

    if (!empty($id) && !empty($nombre) && !empty($descripcion)) {
        // Preparar consulta segura
        $stmt = $BDD->prepare("UPDATE curso SET Nombre = ?, Descripcion = ? WHERE IdCurso = ?");
        $stmt->bind_param("sss", $nombre, $descripcion, $id);

        if ($stmt->execute()) {
            $data = array("resp" => true, "msg" => "Curso modificado correctamente.");
        } else {
            $data = array("resp" => false, "msg" => "Error al modificar curso: " . $BDD->error);
        }
        $stmt->close();
    } else {
        $data = array("resp" => false, "msg" => "Todos los campos son obligatorios.");
    }
    break;


case "eliminarCurso":
    $id = $_POST["IdCurso"] ?? '';

    if (!empty($id)) {
        // Preparar consulta segura
        $stmt = $BDD->prepare("DELETE FROM curso WHERE IdCurso = ?");
        $stmt->bind_param("s", $id);

        if ($stmt->execute()) {
            $data = array("resp" => true, "msg" => "Curso eliminado correctamente.");
        } else {
            $data = array("resp" => false, "msg" => "Error al eliminar curso: " . $BDD->error);
        }

        $stmt->close();
    } else {
        $data = array("resp" => false, "msg" => "Debe seleccionar un curso para eliminar.");
    }

    // Nunca hacer otro echo aquí, el JSON se envía al final del archivo
    break;



case "cursos_maestro":

    $ci = $_POST["ci"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';

    if ($ci === '' || $idProfesor === '') {
        $data = ["resp" => false, "msg" => "Datos incompletos"];
        break;
    }

    $stmt = $BDD->prepare("
        SELECT DISTINCT 
            c.IdCurso,
            c.Nombre AS curso
        FROM profesor p
        INNER JOIN materias m ON p.IdMateria = m.IdMateria
        INNER JOIN maestro_materia_curso cm ON m.IdMateria = cm.IdMateria
        INNER JOIN curso c ON cm.IdCurso = c.IdCurso
        WHERE p.CI = ? AND p.IdProfesor = ?
        ORDER BY c.Nombre
    ");

    $stmt->bind_param("si", $ci, $idProfesor);
    $stmt->execute();
    $res = $stmt->get_result();

    $cursos = [];

    while ($fila = $res->fetch_assoc()) {
        $cursos[] = [
            "IdCurso" => $fila["IdCurso"],
            "Nombre"  => $fila["curso"]
        ];
    }

    if (count($cursos) > 0) {
        $data = [
            "resp"   => true,
            "cursos" => $cursos
        ];
    } else {
        $data = [
            "resp" => false,
            "msg"  => "No tiene cursos asignados"
        ];
    }

    $stmt->close();
break;



case "materia_profesor":

    $ci = $_POST["ci"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';

    if ($ci === '' || $idProfesor === '') {
        $data = ["resp" => false, "msg" => "Datos incompletos"];
        break;
    }

    $stmt = $BDD->prepare("
        SELECT m.Nombre AS materia
        FROM profesor p
        JOIN materias m ON p.IdMateria = m.IdMateria
        WHERE p.CI = ? AND p.IdProfesor = ?
        LIMIT 1
    ");

    // CI = string | IdProfesor = int
    $stmt->bind_param("si", $ci, $idProfesor);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $fila = $res->fetch_assoc()) {
        $data = [
            "resp"    => true,
            "materia" => $fila["materia"]
        ];
    } else {
        $data = [
            "resp" => false,
            "msg"  => "No se encontró la materia"
        ];
    }

    $stmt->close();
break;

case "materia_profesor_select":

    $ci         = $_POST["ci"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';

    if ($ci === '' || $idProfesor === '') {
        $data = ["resp" => false, "msg" => "Datos incompletos"];
        break;
    }

    $stmt = $BDD->prepare("
        SELECT 
            m.IdMateria,
            m.Descripcion
        FROM profesor p
        JOIN materias m ON p.IdMateria = m.IdMateria
        WHERE p.CI = ? AND p.IdProfesor = ?
        LIMIT 1
    ");

    $stmt->bind_param("si", $ci, $idProfesor);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($fila = $res->fetch_assoc()) {
        $data = [
            "resp"     => true,
            "materia"  => $fila
        ];
    } else {
        $data = [
            "resp" => false,
            "msg"  => "Materia no asignada"
        ];
    }

    $stmt->close();
break;


case "materia_maestro_curso":

    $ci         = $_POST["ci"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';
    $idCurso    = $_POST["IdCurso"] ?? '';

    if ($ci === '' || $idProfesor === '' || $idCurso === '') {
        $data = ["resp" => false, "msg" => "Datos incompletos"];
        break;
    }

    $stmt = $BDD->prepare("
        SELECT 
            m.IdMateria,
            m.Descripcion
        FROM profesor p
        JOIN materias m ON p.IdMateria = m.IdMateria
        JOIN curso c ON c.IdCurso = ?
        WHERE p.CI = ? AND p.IdProfesor = ?
        LIMIT 1
    ");

    $stmt->bind_param("isi", $idCurso, $ci, $idProfesor);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($fila = $res->fetch_assoc()) {
        $data = [
            "resp"     => true,
            "materia"  => $fila
        ];
    } else {
        $data = [
            "resp" => false,
            "msg"  => "Materia no asignada"
        ];
    }

    $stmt->close();
break;



case "insertar_estudiante":
    // Sanitizar entradas
    $nombre    = $BDD->real_escape_string($_POST["Nombre"]);
    $apellido  = $BDD->real_escape_string($_POST["Apellido"]);
    $ci        = $BDD->real_escape_string($_POST["CI"]);
    $correo    = $BDD->real_escape_string($_POST["Correo"]);
    $celular   = $BDD->real_escape_string($_POST["Celular"]);
    $celfam    = $BDD->real_escape_string($_POST["Celfam"]);
    $direccion = $BDD->real_escape_string($_POST["Direccion"]);
    $fech_nac  = $BDD->real_escape_string($_POST["Fech_Nac"]);
    $fech_reg  = $BDD->real_escape_string($_POST["Fech_Reg"]);
    $genero    = $BDD->real_escape_string($_POST["Genero"]);
    $cargo     = "Estudiante";

    // Validar CI obligatorio
    if(empty($ci)){
        $data = ["resp"=>false,"msg"=>"El campo CI es obligatorio"];
        break;
    }

    // Comprobar si ya existe CI
    $check = $BDD->query("SELECT CI FROM estudiante WHERE CI='$ci'");
    if($check && $check->num_rows>0){
        $data = ["resp"=>false,"msg"=>"Ya existe un estudiante con ese CI"];
        break;
    }

    // Manejar la foto con compresión y redimensionamiento
    $fotoNombre = '';
    $rutaCarpeta = 'api/fotosperfil/';
    if(!is_dir($rutaCarpeta)) mkdir($rutaCarpeta, 0777, true);

    if(isset($_FILES['Foto']) && $_FILES['Foto']['error'] === 0){
        $ext = strtolower(pathinfo($_FILES['Foto']['name'], PATHINFO_EXTENSION));
        $apellidoLimpio = preg_replace('/[^A-Za-z0-9]/','',$apellido);
        $nombreLimpio   = preg_replace('/[^A-Za-z0-9]/','',$nombre);
        $fotoNombre     = $ci . '_' . $apellidoLimpio . '_' . $nombreLimpio . '.' . $ext;
        $rutaDestino    = $rutaCarpeta . $fotoNombre;

        // Redimensionar y comprimir
        $maxWidth  = 400;
        $maxHeight = 400;
        $quality   = 85;

        if($ext === "jpg" || $ext === "jpeg") $img = imagecreatefromjpeg($_FILES['Foto']['tmp_name']);
        elseif($ext === "png") $img = imagecreatefrompng($_FILES['Foto']['tmp_name']);
        else $img = false;

        if($img){
            list($width, $height) = getimagesize($_FILES['Foto']['tmp_name']);
            $ratio = min($maxWidth/$width, $maxHeight/$height);
            $newWidth  = (int)($width * $ratio);
            $newHeight = (int)($height * $ratio);

            $tmpImg = imagecreatetruecolor($newWidth, $newHeight);
            if($ext === "png"){
                imagealphablending($tmpImg, false);
                imagesavealpha($tmpImg, true);
            }

            imagecopyresampled($tmpImg, $img, 0,0,0,0,$newWidth,$newHeight,$width,$height);

            if($ext === "jpg" || $ext === "jpeg") imagejpeg($tmpImg, $rutaDestino, $quality);
            elseif($ext === "png") imagepng($tmpImg, $rutaDestino, 6);

            imagedestroy($img);
            imagedestroy($tmpImg);
        }
    } else {
        // Imagen por defecto según género
        if($genero === "Masculino") $fotoNombre = "api/res/perfilM1.jpg";
        else if($genero === "Femenino") $fotoNombre = "api/res/perfilF1.jpg";
        else $fotoNombre = "api/res/perfilM1.jpg";
    }

    // Insertar estudiante en la base de datos
    $sql = "INSERT INTO estudiante 
            (Nombre, Apellido, Cargo, CI, Direccion, Celular, Celfam, Correo, Genero, Fech_Nac, Fech_Reg, Foto)
            VALUES
            ('$nombre','$apellido','$cargo','$ci','$direccion','$celular','$celfam','$correo','$genero','$fech_nac','$fech_reg','$fotoNombre')";

    if($BDD->query($sql)){
        $data = ["resp"=>true,"msg"=>"Estudiante insertado correctamente"];
    } else {
        $data = ["resp"=>false,"msg"=>"Error al insertar: ".$BDD->error];
    }
    break;

case "insertar_estudiantes_excel":
    require __DIR__ . '/../vendor/autoload.php'; // ✅ Ruta corregida

    $respuesta = ["resp" => false, "msg" => "No se pudo procesar el archivo"];

    if (isset($_FILES['excelFile'])) {
        $excelTmp = $_FILES['excelFile']['tmp_name'];

        try {
            $spreadsheet = \PhpOffice\PhpSpreadsheet\IOFactory::load($excelTmp);
            $sheet = $spreadsheet->getActiveSheet();
            $rows = $sheet->toArray();

            $insertados = 0;
            $errores = [];

            for ($i = 1; $i < count($rows); $i++) {
                $row = $rows[$i];
                $nombre    = $BDD->real_escape_string($row[0] ?? '');
                $apellido  = $BDD->real_escape_string($row[1] ?? '');
                $ci        = $BDD->real_escape_string($row[2] ?? '');
                $correo    = $BDD->real_escape_string($row[3] ?? '');
                $celular   = $BDD->real_escape_string($row[4] ?? '');
                $celfam    = $BDD->real_escape_string($row[5] ?? '');
                $direccion = $BDD->real_escape_string($row[6] ?? '');
                $fech_nac  = $BDD->real_escape_string($row[7] ?? '');
                $fech_reg  = $BDD->real_escape_string($row[8] ?? '');
                $genero    = $BDD->real_escape_string($row[9] ?? '');
                $cargo     = "Estudiante";

                if (empty($ci)) {
                    $errores[] = "Fila ".($i+1).": CI vacío";
                    continue;
                }

                // Verificar duplicados
                $check = $BDD->query("SELECT CI FROM estudiante WHERE CI = '$ci'");
                if ($check && $check->num_rows > 0) {
                    $errores[] = "Fila ".($i+1).": CI $ci ya existe";
                    continue;
                }

                // Foto vacía (sin imagen asignada)
                $fotoNombre = null;

                $sql = "INSERT INTO estudiante 
                        (Nombre, Apellido, Cargo, CI, Direccion, Celular, Celfam, Correo, Genero, Fech_Nac, Fech_Reg, Foto)
                        VALUES
                        ('$nombre', '$apellido', '$cargo', '$ci', '$direccion', '$celular', '$celfam', '$correo', '$genero', '$fech_nac', '$fech_reg', NULL)";

                if ($BDD->query($sql)) {
                    $insertados++;
                } else {
                    $errores[] = "Fila ".($i+1).": Error al insertar CI $ci - ".$BDD->error;
                }
            }

            $msg = "Estudiantes insertados: $insertados";
            if (!empty($errores)) {
                $msg .= ". Errores: ".implode("; ", $errores);
            }

            $respuesta = ["resp" => true, "msg" => $msg];

        } catch (\PhpOffice\PhpSpreadsheet\Reader\Exception $e) {
            $respuesta = ["resp" => false, "msg" => "Error al leer Excel: ".$e->getMessage()];
        }

    } else {
        $respuesta = ["resp" => false, "msg" => "No se recibió archivo Excel"];
    }

    $data = $respuesta;
    break;

case "insertar_profesores_excel":



    require __DIR__ . '/../vendor/autoload.php'; // ✅ Ruta corregida

    $respuesta = ["resp" => false, "msg" => "No se pudo procesar el archivo"];

    if (isset($_FILES['excelFile'])) {
        $excelTmp = $_FILES['excelFile']['tmp_name'];

        try {
            $spreadsheet = \PhpOffice\PhpSpreadsheet\IOFactory::load($excelTmp);
            $sheet = $spreadsheet->getActiveSheet();
            $rows = $sheet->toArray();

            $insertados = 0;
            $errores = [];

            for ($i = 1; $i < count($rows); $i++) {
                $row = $rows[$i];
                $nombre    = $BDD->real_escape_string($row[0] ?? '');
                $apellido  = $BDD->real_escape_string($row[1] ?? '');
                $ci        = $BDD->real_escape_string($row[2] ?? '');
                $correo    = $BDD->real_escape_string($row[3] ?? '');
                $celular   = $BDD->real_escape_string($row[4] ?? '');
                $celfam    = $BDD->real_escape_string($row[5] ?? '');
                $direccion = $BDD->real_escape_string($row[6] ?? '');
                $fech_nac  = $BDD->real_escape_string($row[7] ?? '');
                $fech_reg  = $BDD->real_escape_string($row[8] ?? '');
                $genero    = $BDD->real_escape_string($row[9] ?? '');
                $materiaNombre = $BDD->real_escape_string($row[10] ?? '');
                $cargo     = "Maestro";

                if (empty($ci)) {
                    $errores[] = "Fila ".($i+1).": CI vacío";
                    continue;
                }

                // Verificar duplicados
                $check = $BDD->query("SELECT CI FROM profesor WHERE CI = '$ci'");
                if ($check && $check->num_rows > 0) {
                    $errores[] = "Fila ".($i+1).": CI $ci ya existe";
                    continue;
                }

                // Buscar IdMateria según nombre de materia
                $idMateria = "NULL";
                if (!empty($materiaNombre)) {
                    $resMat = $BDD->query("SELECT IdMateria FROM materias WHERE Nombre = '$materiaNombre' LIMIT 1");
                    if ($resMat && $resMat->num_rows > 0) {
                        $idMateria = $resMat->fetch_assoc()['IdMateria'];
                    } else {
                        $errores[] = "Fila ".($i+1).": Materia '$materiaNombre' no encontrada";
                        continue;
                    }
                }

                // Contraseña por defecto encriptada
                $contrasena = password_hash('12345678', PASSWORD_DEFAULT);

                $sql = "INSERT INTO profesor 
                        (Nombre, Apellido, CI, Correo, Celular, Celfam, Direccion, Fech_Nac, Fech_Reg, Genero, Cargo, Contraseña, IdMateria)
                        VALUES
                        ('$nombre', '$apellido', '$ci', '$correo', '$celular', '$celfam', '$direccion', '$fech_nac', '$fech_reg', '$genero', '$cargo', '$contrasena', $idMateria)";

                if ($BDD->query($sql)) {
                    $insertados++;
                } else {
                    $errores[] = "Fila ".($i+1).": Error al insertar CI $ci - ".$BDD->error;
                }
            }

            $msg = "Maestros insertados: $insertados";
            if (!empty($errores)) {
                $msg .= ". Errores: ".implode("; ", $errores);
            }

            $respuesta = ["resp" => true, "msg" => $msg];

        } catch (\PhpOffice\PhpSpreadsheet\Reader\Exception $e) {
            $respuesta = ["resp" => false, "msg" => "Error al leer Excel: ".$e->getMessage()];
        }

    } else {
        $respuesta = ["resp" => false, "msg" => "No se recibió archivo Excel"];
    }

    $data = $respuesta;
    break;




case "modificar_estudiante":
    $idEst     = $BDD->real_escape_string($_POST["IdEst"]);
    $nombre    = $BDD->real_escape_string($_POST["Nombre"]);
    $apellido  = $BDD->real_escape_string($_POST["Apellido"]);
    $ci        = $BDD->real_escape_string($_POST["CI"]);
    $correo    = $BDD->real_escape_string($_POST["Correo"]);
    $celular   = $BDD->real_escape_string($_POST["Celular"]);
    $celfam    = $BDD->real_escape_string($_POST["Celfam"]);
    $direccion = $BDD->real_escape_string($_POST["Direccion"]);
    $fech_nac  = $BDD->real_escape_string($_POST["Fech_Nac"]);
    $fech_reg  = $BDD->real_escape_string($_POST["Fech_Reg"]);
    $genero    = $BDD->real_escape_string($_POST["Genero"]);

    if (empty($idEst)) {
        $data = ["resp" => false, "msg" => "El IdEst es obligatorio para modificar"];
        break;
    }

    if (empty($nombre) || empty($apellido)) {
        $data = ["resp" => false, "msg" => "Nombre y Apellido son obligatorios"];
        break;
    }

    $rutaCarpeta = 'fotosperfil/';
    if(!is_dir($rutaCarpeta)) mkdir($rutaCarpeta, 0777, true);

    $fotoNombre = '';
    if(isset($_FILES['Foto']) && $_FILES['Foto']['error'] === 0){
        $ext = strtolower(pathinfo($_FILES['Foto']['name'], PATHINFO_EXTENSION));
        $apellidoLimpio = preg_replace('/[^A-Za-z0-9]/','',$apellido);
        $nombreLimpio   = preg_replace('/[^A-Za-z0-9]/','',$nombre);
        $fotoNombre     = $ci . '_' . $apellidoLimpio . '_' . $nombreLimpio . '.' . $ext;
        $rutaDestino    = $rutaCarpeta . $fotoNombre;

        // Redimensionar y comprimir
        $maxWidth  = 400;
        $maxHeight = 400;
        $quality   = 85;

        if($ext === "jpg" || $ext === "jpeg") $img = imagecreatefromjpeg($_FILES['Foto']['tmp_name']);
        elseif($ext === "png") $img = imagecreatefrompng($_FILES['Foto']['tmp_name']);
        else $img = false;

        if($img){
            list($width, $height) = getimagesize($_FILES['Foto']['tmp_name']);
            $ratio = min($maxWidth/$width, $maxHeight/$height);
            $newWidth  = (int)($width * $ratio);
            $newHeight = (int)($height * $ratio);

            $tmpImg = imagecreatetruecolor($newWidth, $newHeight);
            if($ext === "png"){
                imagealphablending($tmpImg, false);
                imagesavealpha($tmpImg, true);
            }

            imagecopyresampled($tmpImg, $img, 0,0,0,0,$newWidth,$newHeight,$width,$height);

            if($ext === "jpg" || $ext === "jpeg") imagejpeg($tmpImg, $rutaDestino, $quality);
            elseif($ext === "png") imagepng($tmpImg, $rutaDestino, 6);

            imagedestroy($img);
            imagedestroy($tmpImg);
        }
    } else {
        // Mantener la foto actual si existe
        $resFoto = $BDD->query("SELECT Foto FROM estudiante WHERE IdEst='$idEst'");
        $rowFoto = $resFoto->fetch_assoc();
        if($rowFoto && !empty($rowFoto['Foto'])){
            $fotoNombre = $rowFoto['Foto'];
        } else {
            // Foto por defecto
            $fotoNombre = $genero === "Masculino" ? "perfilM1.jpg" : "perfilF1.jpg";
        }
    }

    $sql = "UPDATE estudiante SET 
                Nombre    = '$nombre',
                Apellido  = '$apellido',
                CI        = '$ci',
                Correo    = '$correo',
                Celular   = '$celular',
                Celfam    = '$celfam',
                Direccion = '$direccion',
                Fech_Nac  = '$fech_nac',
                Fech_Reg  = '$fech_reg',
                Genero    = '$genero',
                Foto      = '$fotoNombre'
            WHERE IdEst = '$idEst'";

    if ($BDD->query($sql)) {
        $data = ["resp" => true, "msg" => "Estudiante modificado correctamente"];
    } else {
        $data = ["resp" => false, "msg" => "Error al modificar: " . $BDD->error];
    }
    break;





// ELIMINAR ESTUDIANTE
case "eliminar_estudiante":
    $idEst = $BDD->real_escape_string($_POST["IdEst"]);

    if (empty($idEst)) {
        $data = ["resp" => false, "msg" => "El IdEst es obligatorio para eliminar"];
        break;
    }

    $sql = "DELETE FROM estudiante WHERE IdEst = '$idEst'";

    if ($BDD->query($sql)) {
        $data = ["resp" => true, "msg" => "Estudiante eliminado correctamente"];
    } else {
        $data = ["resp" => false, "msg" => "Error al eliminar: " . $BDD->error];
    }
    break;





//MOSTRAR ESTUDIANTES   
case "mostrar_estudiantes":

$query = "SELECT IdEst, Nombre, Apellido, Cargo, CI, Materias, Direccion, Celular, Celfam, Correo, Genero, Fech_Nac, Fech_Reg, Foto
          FROM estudiante
          ORDER BY TRIM(Apellido) ASC";

$resultado = $BDD->query($query);

$estudiantes = [];

if ($resultado && $resultado->num_rows > 0) {

    while ($row = $resultado->fetch_assoc()) {

        // Limpiar espacios al inicio y final
        $row["Nombre"] = trim($row["Nombre"]);
        $row["Apellido"] = trim($row["Apellido"]);

        $estudiantes[] = $row;
    }

    $data = [
        "resp" => true,
        "estudiantes" => $estudiantes
    ];

} else {

    $data = [
        "resp" => false,
        "msg" => "No se encontraron estudiantes"
    ];
}

break;


case "mostrar_estudiantes_unico":

    $ci    = $_POST["ci"] ?? '';
    $idEst = $_POST["IdEst"] ?? '';

    if ($ci === '' || $idEst === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI o IdEst no proporcionados"
        ]);
        exit;
    }

    $stmt = $BDD->prepare("
        SELECT IdEst, Nombre, Apellido, Cargo, CI, Materias, Direccion, 
               Celular, Celfam, Correo, Genero, Fech_Nac, Fech_Reg, Foto
        FROM estudiante
        WHERE CI = ? AND IdEst = ?
        LIMIT 1
    ");

    $stmt->bind_param("si", $ci, $idEst); // CI es string, IdEst es int
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $res->num_rows === 1) {
        $estudiante = $res->fetch_assoc();
        echo json_encode([
            "resp" => true,
            "estudiante" => $estudiante
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se encontró el estudiante"
        ]);
    }

    $stmt->close();
    exit;

break;


case "mostrar_profesor_unico":

    $ci         = $_POST["ci"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';

    // 🔹 Validación
    if ($ci === '' || $idProfesor === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI o IdProfesor no proporcionados"
        ]);
        exit;
    }

    // 🔹 Consulta preparada
    $stmt = $BDD->prepare("
        SELECT IdProfesor, Nombre, Apellido, CI, Correo, Cargo,
               Celular, Celfam, Direccion, Fech_Nac, Fech_Reg,
               Genero, IdMateria
        FROM profesor
        WHERE CI = ? AND IdProfesor = ?
        LIMIT 1
    ");

    // CI = string | IdProfesor = int
    $stmt->bind_param("si", $ci, $idProfesor);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $res->num_rows === 1) {
        $profesor = $res->fetch_assoc();

        // 🔒 Ocultar contraseña (si existe en la tabla)
        if (isset($profesor['Contraseña'])) {
            $profesor['PassAsteriscos'] = '********';
            unset($profesor['Contraseña']);
        }

        echo json_encode([
            "resp" => true,
            "profesor" => $profesor
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se encontró el profesor"
        ]);
    }

    $stmt->close();
    exit;

break;

case "mostrar_secretaria_unico":

    $ci           = $_POST["ci"] ?? '';
    $idSecretaria = $_POST["IdSecretaria"] ?? '';

    // 🔹 Validación
    if ($ci === '' || $idSecretaria === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI o IdSecretaria no proporcionados"
        ]);
        exit;
    }

    // 🔹 Consulta preparada (SEGURA)
    $stmt = $BDD->prepare("
        SELECT 
            IdSecretaria,
            Nombre,
            Apellido,
            Cargo,
            CI,
            Celular,
            Celfam,
            Correo,
            Direccion,
            Genero,
            Fech_Nac,
            Fech_Reg
        FROM secretaria
        WHERE CI = ? AND IdSecretaria = ?
        LIMIT 1
    ");

    // CI = string | IdSecretaria = int
    $stmt->bind_param("si", $ci, $idSecretaria);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $res->num_rows === 1) {
        $secretaria = $res->fetch_assoc();

        echo json_encode([
            "resp" => true,
            "secretaria" => $secretaria
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se encontró la secretaria"
        ]);
    }

    $stmt->close();
    exit;

break;


case "mostrar_lector_unico":

    $ci       = $_POST["ci"] ?? '';
    $idLector = $_POST["IdLector"] ?? '';

    // 🔹 Validación
    if ($ci === '' || $idLector === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI o IdLector no proporcionados"
        ]);
        exit;
    }

    // 🔹 Consulta preparada (SEGURA)
    $stmt = $BDD->prepare("
        SELECT 
            IdLector,
            Nombre,
            Apellido,
            Cargo,
            CI,
            Celular,
            Correo,
            Direccion,
            Genero,
            Fech_Nac,
            Fech_Reg,
            Foto
        FROM lector
        WHERE CI = ? AND IdLector = ?
        LIMIT 1
    ");

    // CI = string | IdLector = int
    $stmt->bind_param("si", $ci, $idLector);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $res->num_rows === 1) {
        $lector = $res->fetch_assoc();

        echo json_encode([
            "resp"  => true,
            "lector" => $lector
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se encontró el lector"
        ]);
    }

    $stmt->close();
    exit;

break;


case "mostrar_admin_unico":

    $ci      = $_POST["ci"] ?? '';
    $idAdmin = $_POST["IdAdmin"] ?? '';

    // 🔹 Validación
    if ($ci === '' || $idAdmin === '') {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI o IdAdmin no proporcionados"
        ]);
        exit;
    }

    // 🔹 Consulta preparada (SEGURA)
    $stmt = $BDD->prepare("
        SELECT 
            IdAdmin,
            Nombre,
            Apellido,
            Cargo,
            CI,
            Celular,
            Correo,
            Direccion,
            Genero,
            Fech_Nac,
            Fech_Reg
        FROM admin
        WHERE CI = ? AND IdAdmin = ?
        LIMIT 1
    ");

    // CI = string | IdAdmin = int
    $stmt->bind_param("si", $ci, $idAdmin);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($res && $res->num_rows === 1) {
        $admin = $res->fetch_assoc();

        echo json_encode([
            "resp"  => true,
            "admin" => $admin
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se encontró el admin"
        ]);
    }

    $stmt->close();
    exit;

break;




case "estudiantes_por_curso":

$idCurso = isset($_POST['IdCurso']) ? intval($_POST['IdCurso']) : 0;

// 🔹 Validar IdCurso
if ($idCurso <= 0) {
    $data = [
        "resp" => false,
        "msg" => "Debe especificar un IdCurso válido"
    ];
    break;
}

// 🔹 Consulta
$query = "
SELECT 
    ins.IdInscripcion,
    est.IdEst,
    est.Apellido,
    est.Nombre,
    est.CI,
    c.Nombre AS Curso,
    ins.Gestion
FROM inscripcion AS ins
INNER JOIN estudiante AS est ON est.IdEst = ins.IdEst
INNER JOIN curso AS c ON ins.IdCurso = c.IdCurso
WHERE ins.IdCurso = $idCurso
ORDER BY est.Apellido ASC, est.Nombre ASC
";

$resultado = $BDD->query($query);

// 🔹 Verificar resultados
if ($resultado && $resultado->num_rows > 0) {

    $estudiantes = [];

    while ($row = $resultado->fetch_assoc()) {
        $estudiantes[] = $row;
    }

    $data = [
        "resp" => true,
        "estudiantes" => $estudiantes
    ];

} else {

    $data = [
        "resp" => false,
        "msg" => "No se encontraron estudiantes para este curso"
    ];

}

break;
case "mostrar_estudiantes_curso":
    // 🔹 Obtener el IdCurso desde la petición (por POST o GET)
    $idCurso = isset($_POST['IdCurso']) ? intval($_POST['IdCurso']) : 0;

    // 🔹 Validar que se haya recibido un IdCurso válido
    if ($idCurso <= 0) {
        $data = [
            "resp" => false,
            "msg" => "Debe especificar un IdCurso válido"
        ];
        break;
    }

    // 🔹 Consulta SQL con JOIN y filtro por curso (ahora incluye IdInscripcion)
    $query = "
        SELECT 
            ins.IdInscripcion,
            est.IdEst,
            est.Nombre,
            est.Apellido,
            est.CI,
            c.Nombre AS Curso,
            ins.Gestion
        FROM inscripcion AS ins
        INNER JOIN estudiante AS est ON est.IdEst = ins.IdEst
        INNER JOIN curso AS c ON ins.IdCurso = c.IdCurso
        WHERE ins.IdCurso = $idCurso
        ORDER BY est.Apellido ASC, est.Nombre ASC
    ";

    $resultado = $BDD->query($query);

    // 🔹 Verificar resultados
    if ($resultado && $resultado->num_rows > 0) {
        $estudiantes = [];
        while ($row = $resultado->fetch_assoc()) {
            $estudiantes[] = $row;
        }
        $data = [
            "resp" => true,
            "estudiantes" => $estudiantes
        ];
    } else {
        $data = [
            "resp" => false,
            "msg" => "No se encontraron estudiantes para este curso"
        ];
    }
    break;


case "mostrar_estudiantes_curso_gestion_kardex":

    $idCurso = isset($_POST['IdCurso']) ? intval($_POST['IdCurso']) : 0;
    $gestion = isset($_POST['Gestion']) ? $_POST['Gestion'] : '';

    if ($idCurso <= 0 || $gestion === '' || $gestion === 'todas') {
        echo json_encode([
            "resp" => false,
            "msg"  => "Curso y gestión son obligatorios para cargar estudiantes"
        ]);
        exit;
    }

    $sql = "
        SELECT
            ins.IdInscripcion,
            est.IdEst,
            est.Apellido,
            est.Nombre,
            est.CI
        FROM inscripcion AS ins
        INNER JOIN estudiante AS est 
            ON est.IdEst = ins.IdEst
        WHERE ins.IdCurso = '$idCurso'
          AND ins.Gestion = '$gestion'
        ORDER BY est.Apellido ASC, est.Nombre ASC
    ";

    $res = $BDD->query($sql);
    $estudiantes = [];

    if ($res && $res->num_rows > 0) {
        while ($row = $res->fetch_assoc()) {
            $estudiantes[] = $row;
        }

        echo json_encode([
            "resp" => true,
            "estudiantes" => $estudiantes
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg" => "No hay estudiantes inscritos en esta gestión"
        ]);
    }

    exit;
break;



case "mostrar_estudiantes_curso_inscripcion":

    // 🔹 Obtener parámetros
    $idCurso = isset($_POST['IdCurso']) ? intval($_POST['IdCurso']) : 0;
    $filtro  = isset($_POST['Filtro']) ? $_POST['Filtro'] : "todos";
    $gestion = isset($_POST['Gestion']) ? $_POST['Gestion'] : "";   // 👈 AQUI SE LEE LA GESTIÓN

    // 🔹 Construcción dinámica de filtro por gestión
$filtroGestion = ($gestion !== "" && $gestion !== "todas")
    ? " AND ins.Gestion = '$gestion' "
    : "";

    // ==========================================================
    if ($idCurso > 0) {

        $query = "
            SELECT 
                ins.IdInscripcion,
                est.IdEst,
                est.Nombre,
                est.Apellido,
                est.CI,
                c.IdCurso,
                c.Nombre AS Curso,
                ins.Gestion,
                ins.FechReg AS Fecha,
                'Inscrito' AS Estado
            FROM inscripcion AS ins
            INNER JOIN estudiante AS est ON est.IdEst = ins.IdEst
            INNER JOIN curso AS c ON ins.IdCurso = c.IdCurso
            WHERE ins.IdCurso = $idCurso
            $filtroGestion  
            ORDER BY est.Apellido ASC, est.Nombre ASC
        ";

    } else {

        // ==========================================================
        // 🔹 2. CASO: Solo inscritos
        // ==========================================================
        if ($filtro === "inscritos") {

            $query = "
                SELECT 
                    ins.IdInscripcion,
                    est.IdEst,
                    est.Nombre,
                    est.Apellido,
                    est.CI,
                    c.IdCurso,
                    c.Nombre AS Curso,
                    ins.Gestion,
                    ins.FechReg AS Fecha,
                    'Inscrito' AS Estado
                FROM inscripcion AS ins
                INNER JOIN estudiante AS est ON est.IdEst = ins.IdEst
                INNER JOIN curso AS c ON ins.IdCurso = c.IdCurso
                WHERE 1=1
                $filtroGestion   -- 👈 APLICAR GESTIÓN
                ORDER BY est.Apellido ASC, est.Nombre ASC
            ";

        // ==========================================================
        // 🔹 3. CASO: No inscritos
        // ==========================================================
        } elseif ($filtro === "no_inscritos") {

            // *Los no inscritos no tienen gestión porque no están en inscripcion*
            $query = "
                SELECT 
                    est.IdEst,
                    est.Nombre,
                    est.Apellido,
                    est.CI,
                    NULL AS IdCurso,
                    NULL AS Curso,
                    NULL AS Gestion,
                    NULL AS Fecha,
                    NULL AS IdInscripcion,
                    'No inscrito' AS Estado
                FROM estudiante AS est
               WHERE est.IdEst NOT IN (
    SELECT IdEst FROM inscripcion WHERE Gestion = '$gestion'
)           ORDER BY est.Apellido ASC, est.Nombre ASC
            ";

        // ==========================================================
        // 🔹 4. CASO: TODOS (inscritos + no inscritos)
        // ==========================================================
        } else {

       $joinGestion = ($gestion !== "" && $gestion !== "todas")
    ? " AND ins.Gestion = '$gestion' "
    : "";

$query = "
    SELECT 
        est.IdEst,
        est.Nombre,
        est.Apellido,
        est.CI,
        c.IdCurso,
        c.Nombre AS Curso,
        ins.Gestion,
        ins.FechReg AS Fecha,
        ins.IdInscripcion,
        CASE 
            WHEN ins.IdInscripcion IS NULL THEN 'No inscrito' 
            ELSE 'Inscrito' 
        END AS Estado
    FROM estudiante AS est
    LEFT JOIN inscripcion AS ins 
        ON est.IdEst = ins.IdEst
        $joinGestion          -- ✅ AQUÍ VA LA GESTIÓN
    LEFT JOIN curso AS c 
        ON ins.IdCurso = c.IdCurso
    ORDER BY est.Apellido ASC, est.Nombre ASC
";

        }
    }

    // 🔹 Ejecutar consulta
    $resultado = $BDD->query($query);

    if ($resultado && $resultado->num_rows > 0) {
        $estudiantes = [];
        while ($row = $resultado->fetch_assoc()) {
            $estudiantes[] = $row;
        }
        $data = ["resp" => true, "estudiantes" => $estudiantes];
    } else {
        $data = ["resp" => false, "msg" => "No se encontraron estudiantes para este filtro"];
    }

    echo json_encode($data);
    exit;
break;

case "inscripcion_anio_siguiente":

    // 🔹 Obtener parámetros
    $gestionOrigen   = intval($_POST['GestionOrigen']   ?? '');
    $gestionDestino  = intval($_POST['GestionDestino']  ?? '');
    $cursoOrigen     = intval($_POST['IdCursoOrigen']  ?? 0);
    $cursoDestino    = intval($_POST['IdCursoDestino'] ?? 0);

    // 🔹 Validaciones básicas
    if (
        empty($gestionOrigen) ||
        empty($gestionDestino) ||
        $cursoOrigen <= 0 ||
        $cursoDestino <= 0
    ) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Datos incompletos para la inscripción del año siguiente"
        ]);
        exit;
    }

    // ==========================================================
    // 🔹 1. Obtener estudiantes INSCRITOS en gestión origen
    //     y NO inscritos en gestión destino
    // ==========================================================
    $query = "
        SELECT 
            ins.IdEst
        FROM inscripcion AS ins
        WHERE ins.Gestion = '$gestionOrigen'
          AND ins.IdCurso = $cursoOrigen
          AND ins.IdEst NOT IN (
              SELECT IdEst 
              FROM inscripcion 
              WHERE Gestion = '$gestionDestino'
          )
    ";

    $resultado = $BDD->query($query);

    if (!$resultado || $resultado->num_rows === 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "No hay estudiantes para promover a la gestión $gestionDestino"
        ]);
        exit;
    }

    // ==========================================================
    // 🔹 2. Insertar nuevas inscripciones
    // ==========================================================
    $insertados = 0;
    $estudiantes = [];

    while ($row = $resultado->fetch_assoc()) {

        $idEst = $row['IdEst'];

    $sqlInsert = "
    INSERT INTO inscripcion (IdEst, IdCurso, Gestion, FechReg)
    VALUES ($idEst, $cursoDestino, '$gestionDestino', CURDATE())
";

        if ($BDD->query($sqlInsert)) {
            $insertados++;
            $estudiantes[] = $idEst;
        }
    }

    // ==========================================================
    // 🔹 3. Respuesta final
    // ==========================================================
    echo json_encode([
        "resp"        => true,
        "msg"         => "Inscripción automática completada",
        "gestion"     => $gestionDestino,
        "total"       => $insertados,
        "estudiantes" => $estudiantes
    ]);
    exit;

break;



    
case "modificar_inscripciones":
    // 🔹 Obtener los datos enviados
    $input = json_decode(file_get_contents("php://input"), true);
    $modificaciones = isset($input['modificaciones']) ? $input['modificaciones'] : [];

    if (empty($modificaciones)) {
        $data = [
            "resp" => false,
            "msg"  => "No se enviaron datos para modificar"
        ];
        break;
    }

    $errores = [];
    foreach ($modificaciones as $mod) {
        $idEst   = isset($mod['IdEst']) ? intval($mod['IdEst']) : 0;
        $idCurso = isset($mod['IdCurso']) ? intval($mod['IdCurso']) : 0;
        $gestion = isset($mod['Gestion']) ? intval($mod['Gestion']) : 0;
        $fecha   = isset($mod['Fecha']) ? $mod['Fecha'] : date('Y-m-d');

        if ($idEst <= 0 || $idCurso <= 0 || $gestion <= 0) {
            $errores[] = "Datos incompletos para estudiante ID $idEst";
            continue;
        }

        // 🔹 Verificar si existe la inscripción
        $sqlCheck = "SELECT IdInscripcion FROM inscripcion WHERE IdEst = $idEst";
        $resCheck = $BDD->query($sqlCheck);

        if ($resCheck->num_rows > 0) {
            // 🔹 Actualizar inscripción existente
            $sqlUpdate = "UPDATE inscripcion 
                          SET IdCurso = $idCurso, Gestion = $gestion, FechReg = '$fecha'
                          WHERE IdEst = $idEst";
            if (!$BDD->query($sqlUpdate)) {
                $errores[] = "No se pudo actualizar al estudiante ID $idEst";
            }
        } else {
            // 🔹 Insertar nueva inscripción si no existía
            $sqlInsert = "INSERT INTO inscripcion (IdEst, IdCurso, Gestion, FechReg) 
                          VALUES ($idEst, $idCurso, $gestion, '$fecha')";
            if (!$BDD->query($sqlInsert)) {
                $errores[] = "No se pudo inscribir al estudiante ID $idEst";
            }
        }
    }

    if (empty($errores)) {
        $data = [
            "resp" => true,
            "msg"  => "Inscripciones modificadas correctamente"
        ];
    } else {
        $data = [
            "resp" => false,
            "msg"  => "Se presentaron errores",
            "errores" => $errores
        ];
    }
    break;

    case "insertar_inscripciones":
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    $response = ["resp" => false, "msg" => "Ocurrió un error"]; // default

    if (!isset($data['inscripciones']) || !is_array($data['inscripciones']) || count($data['inscripciones']) === 0) {
        $response = ["resp" => false, "msg" => "No se recibieron inscripciones válidas"];
        echo json_encode($response);
        exit;
    }

    $fechaCliente = isset($data['inscripciones'][0]['Fecha']) && !empty($data['inscripciones'][0]['Fecha'])
        ? $BDD->real_escape_string($data['inscripciones'][0]['Fecha'])
        : date("Y-m-d");

    $errores = [];

    foreach ($data['inscripciones'] as $ins) {
        $idEst = intval($ins['IdEst'] ?? 0);
        $idCurso = intval($ins['IdCurso'] ?? 0);
        $gestion = intval($ins['Gestion'] ?? date("Y"));
        $nombre = $BDD->real_escape_string($ins['Nombre'] ?? '');
        $apellido = $BDD->real_escape_string($ins['Apellido'] ?? '');
        $ci = $BDD->real_escape_string($ins['CI'] ?? '');

        $nombreCompleto = "{$nombre} {$apellido} (CI: {$ci})";

        if ($idEst <= 0 || $idCurso <= 0) {
            $errores[] = "Estudiante o curso inválido ($nombreCompleto)";
            continue;
        }

        $checkQuery = "SELECT IdInscripcion FROM inscripcion WHERE IdEst = '$idEst' AND IdCurso = '$idCurso' AND Gestion = '$gestion'";
        $checkRes = $BDD->query($checkQuery);
        if ($checkRes && $checkRes->num_rows > 0) {
            $errores[] = "El estudiante $nombreCompleto ya está inscrito en este curso";
            continue;
        }

        $insertQuery = "INSERT INTO inscripcion (IdEst, IdCurso, Gestion, FechReg) VALUES ('$idEst', '$idCurso', '$gestion', '$fechaCliente')";
        if (!$BDD->query($insertQuery)) {
            $errores[] = "Error al inscribir $nombreCompleto: " . $BDD->error;
        }
    }

    if (count($errores) === 0) {
        $response = ["resp" => true, "msg" => "Inscripciones realizadas correctamente"];
    } else {
        $response = ["resp" => false, "msg" => "Algunos errores ocurrieron", "errores" => $errores];
    }

    echo json_encode($response);
    exit; // 🔹 importante para que no haya salida adicional
break;


case "mostrar_estudiantes_notas_maestro":

    $idCurso     = intval($_POST["IdCurso"] ?? 0);
    $idMateria   = intval($_POST["IdMateria"] ?? 0);
    $idProfesor  = intval($_POST["IdProfesor"] ?? 0);
    $gestion     = intval($_POST["gestion"] ?? date("Y"));
    $orden       = $_POST["orden"] ?? "apellido_asc"; // 👈 NUEVO

    if (!$idCurso || !$idProfesor) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Datos incompletos"
        ]);
        exit;
    }

    // 🔐 VALIDACIÓN DE SEGURIDAD
    $check = $BDD->prepare("
        SELECT 1
        FROM maestro_materia_curso
        WHERE IdCurso = ?
          AND IdMateria = ?
          AND IdProfesor = ?
        LIMIT 1
    ");
    $check->bind_param("iii", $idCurso, $idMateria, $idProfesor);
    $check->execute();

    if ($check->get_result()->num_rows === 0) {
        echo json_encode([
            "resp" => false,
            "msg" => "Profesor no asignado a este curso/materia"
        ]);
        exit;
    }

    // 🔽 ORDENAMIENTO PERMITIDO (ANTI SQL INJECTION)
    $orderBy = "e.Apellido ASC, e.Nombre ASC"; // default

    switch ($orden) {
        case "apellido_asc":
            $orderBy = "e.Apellido ASC, e.Nombre ASC";
            break;

        case "apellido_desc":
            $orderBy = "e.Apellido DESC, e.Nombre ASC";
            break;

        case "nombre_asc":
            $orderBy = "e.Nombre ASC, e.Apellido ASC";
            break;

        case "nombre_desc":
            $orderBy = "e.Nombre DESC, e.Apellido ASC";
            break;
    }

    // 🟢 SQL PRINCIPAL
    $sql = "
        SELECT 
            e.IdEst,
            e.Nombre,
            TRIM(e.Apellido) AS Apellido,
            e.CI,
            c.Nombre AS Curso,

            CEIL(MAX(CASE WHEN p.Numero = 1 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre1,
            CEIL(MAX(CASE WHEN p.Numero = 2 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre2,
            CEIL(MAX(CASE WHEN p.Numero = 3 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre3,

            CEIL(ROUND(AVG(CASE WHEN p.Tipo = 'Trimestre' THEN n.Nota END),2)) AS PromedioFinal

        FROM estudiante e
        INNER JOIN inscripcion i ON e.IdEst = i.IdEst
        INNER JOIN curso c ON i.IdCurso = c.IdCurso

        LEFT JOIN notas n 
            ON n.IdInscripcion = i.IdInscripcion
           AND n.IdMateria = ?

        LEFT JOIN periodo p ON n.IdPeriodo = p.IdPeriodo

        WHERE i.IdCurso = ?
          AND i.Gestion = ?

        GROUP BY e.IdEst
        ORDER BY $orderBy
    ";

    $stmt = $BDD->prepare($sql);
    $stmt->bind_param(
        "iii",
        $idMateria,
        $idCurso,
        $gestion
    );

    $stmt->execute();
    $res = $stmt->get_result();

    $estudiantes = [];
    while ($row = $res->fetch_assoc()) {
        $estudiantes[] = $row;
    }

    echo json_encode([
        "resp" => true,
        "estudiantes" => $estudiantes
    ]);
    exit;
break;




  case "mostrar_estudiantes_notas":

    $idCurso   = intval($_POST["IdCurso"] ?? 0);
    $idMateria = intval($_POST["IdMateria"] ?? 0);
    $gestion   = intval($_POST["gestion"] ?? date("Y"));

    if (!$idCurso) {
        echo json_encode([
            "resp" => false,
            "msg"  => "IdCurso es obligatorio",
            "ruta" => ["mostrar_estudiantes_notas"]
        ]);
        exit;
    }

    // =========================
    // CON NOTAS
    // =========================
    if ($idMateria) {

        $sql = "
            SELECT 
                e.IdEst,
                e.Nombre,
                TRIM(e.Apellido) AS Apellido,
                e.CI,
                c.Nombre AS Curso,

                CEIL(MAX(CASE WHEN p.Numero = 1 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre1,
                CEIL(MAX(CASE WHEN p.Numero = 2 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre2,
                CEIL(MAX(CASE WHEN p.Numero = 3 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre3,

                CEIL(ROUND(AVG(CASE WHEN p.Tipo = 'Trimestre' THEN n.Nota END),2)) AS PromedioFinal

            FROM estudiante e
            INNER JOIN inscripcion i ON e.IdEst = i.IdEst
            INNER JOIN curso c ON i.IdCurso = c.IdCurso

            LEFT JOIN notas n 
                ON n.IdInscripcion = i.IdInscripcion
               AND n.IdMateria = ?

            LEFT JOIN periodo p ON n.IdPeriodo = p.IdPeriodo

            WHERE i.IdCurso = ?
              AND i.Gestion = ?

            GROUP BY e.IdEst
            ORDER BY
                SUBSTRING_INDEX(TRIM(e.Apellido), ' ', 1) COLLATE utf8mb4_spanish_ci ASC,
                TRIM(e.Apellido) COLLATE utf8mb4_spanish_ci ASC,
                e.Nombre COLLATE utf8mb4_spanish_ci ASC
        ";

        $stmt = $BDD->prepare($sql);
        $stmt->bind_param("iii", $idMateria, $idCurso, $gestion);
        $stmt->execute();
        $res = $stmt->get_result();

    }
    // =========================
    // SIN NOTAS
    // =========================
    else {

        $sql = "
            SELECT
                e.IdEst,
                e.Nombre,
                TRIM(e.Apellido) AS Apellido,
                e.CI,
                c.Nombre AS Curso
            FROM estudiante e
            INNER JOIN inscripcion i ON e.IdEst = i.IdEst
            INNER JOIN curso c ON i.IdCurso = c.IdCurso
            WHERE i.IdCurso = ?
              AND i.Gestion = ?
            ORDER BY
                SUBSTRING_INDEX(TRIM(e.Apellido), ' ', 1) COLLATE utf8mb4_spanish_ci ASC,
                TRIM(e.Apellido) COLLATE utf8mb4_spanish_ci ASC,
                e.Nombre COLLATE utf8mb4_spanish_ci ASC
        ";

        $stmt = $BDD->prepare($sql);
        $stmt->bind_param("ii", $idCurso, $gestion);
        $stmt->execute();
        $res = $stmt->get_result();
    }

    // =========================
    // RESPUESTA
    // =========================
    $estudiantes = [];
    while ($row = $res->fetch_assoc()) {
        $estudiantes[] = $row;
    }

    echo json_encode([
        "resp" => true,
        "estudiantes" => $estudiantes,
        "ruta" => ["mostrar_estudiantes_notas"]
    ]);
    exit;
break;




case "mostrar_kardex_estudiante_est":

    $ci        = $_POST["CI"] ?? '';
    $idEst     = intval($_POST["IdEst"] ?? 0);
    $gestion   = intval($_POST["gestion"] ?? date("Y"));
    $idMateria = intval($_POST["IdMateria"] ?? 0);

    if (empty($ci) || $idEst === 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI e IdEst son obligatorios",
            "ruta" => ["mostrar_kardex_estudiante_est"]
        ]);
        exit;
    }

    // ========================
    // Consulta principal
    // ========================
    $sql = "
        SELECT 
            k.IdKardex,
            e.IdEst,
            e.Apellido,
            e.Nombre,
            e.CI,
            c.Nombre AS Curso,
            m.Descripcion AS Materia,
            CONCAT(p.Nombre, ' ', p.Apellido) AS Profesor,
            DATE_FORMAT(k.Fecha, '%d/%m/%Y') AS Fecha,
            k.Detalle AS Observacion
        FROM kardex k
        INNER JOIN inscripcion i ON k.IdInscripcion = i.IdInscripcion
        INNER JOIN estudiante e ON i.IdEst = e.IdEst
        INNER JOIN curso c ON i.IdCurso = c.IdCurso
        INNER JOIN materias m ON k.IdMateria = m.IdMateria
        INNER JOIN profesor p ON k.IdProfesor = p.IdProfesor
        WHERE e.CI = ?
          AND e.IdEst = ?
          AND ( ? = 0 OR k.IdMateria = ? )
          AND YEAR(k.Fecha) = ?
        ORDER BY k.Fecha DESC
    ";

    $stmt = $BDD->prepare($sql);
    $stmt->bind_param(
        "siiii",
        $ci,
        $idEst,
        $idMateria,
        $idMateria,
        $gestion
    );

    $stmt->execute();
    $res = $stmt->get_result();
    $kardex = $res->fetch_all(MYSQLI_ASSOC);

    if (!$kardex) {
        echo json_encode([
            "resp"   => false,
            "msg"    => "Oh 😅, al parecer no tienes registros de kardex para esta gestión.",
            "ruta"   => ["mostrar_kardex_estudiante_est"]
        ]);
        exit;
    }

    echo json_encode([
        "resp"   => true,
        "kardex" => $kardex,
        "ruta"   => ["mostrar_kardex_estudiante_est"]
    ]);
    exit;

break;


case "mostrar_notas_estudiante_est":

    $ci        = $_POST["CI"] ?? '';
    $idEst     = intval($_POST["IdEst"] ?? 0);
    $gestion   = intval($_POST["gestion"] ?? date("Y"));
    $idMateria = intval($_POST["IdMateria"] ?? 0);

    if (empty($ci) || !$idEst) {
        echo json_encode([
            "resp" => false,
            "msg"  => "CI e IdEst son obligatorios"
        ]);
        exit;
    }

    $sql = "
        SELECT 
            m.Descripcion AS MateriaDescripcion,
            m.Nombre AS MateriaNombre,
            c.Nombre AS Curso,

            CEIL(MAX(CASE WHEN p.Numero = 1 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre1,
            CEIL(MAX(CASE WHEN p.Numero = 2 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre2,
            CEIL(MAX(CASE WHEN p.Numero = 3 AND p.Tipo = 'Trimestre' THEN n.Nota END)) AS Trimestre3,

            CEIL(ROUND(AVG(CASE WHEN p.Tipo = 'Trimestre' THEN n.Nota END), 2)) AS PromedioFinal,

            CONCAT(
                pr.Nombre,
                ' ',
                TRIM(pr.Apellido)
            ) AS Profesor

        FROM estudiante e
        INNER JOIN inscripcion i ON e.IdEst = i.IdEst
        INNER JOIN curso c ON i.IdCurso = c.IdCurso

        LEFT JOIN notas n 
            ON n.IdInscripcion = i.IdInscripcion

        LEFT JOIN periodo p 
            ON n.IdPeriodo = p.IdPeriodo

        LEFT JOIN materias m 
            ON n.IdMateria = m.IdMateria

        LEFT JOIN maestro_materia_curso mmc 
            ON mmc.IdCurso = i.IdCurso
           AND mmc.IdMateria = m.IdMateria

        LEFT JOIN profesor pr 
            ON mmc.IdProfesor = pr.IdProfesor

        WHERE e.CI = ?
          AND e.IdEst = ?
          AND i.Gestion = ?
          AND ( ? = 0 OR m.IdMateria = ? )

        GROUP BY 
            m.IdMateria,
            m.Descripcion,
            m.Nombre,
            c.Nombre,
            pr.Nombre,
            pr.Apellido

        ORDER BY
            m.Descripcion COLLATE utf8mb4_spanish_ci ASC
    ";

    $stmt = $BDD->prepare($sql);
    $stmt->bind_param("siiii", $ci, $idEst, $gestion, $idMateria, $idMateria);
    $stmt->execute();

    $res = $stmt->get_result();
    $notas = $res->fetch_all(MYSQLI_ASSOC);

    echo json_encode([
        "resp"  => true,
        "notas" => $notas
    ]);
    exit;
break;


case "registrar_asistencia_qr":

date_default_timezone_set("America/La_Paz");

$codigoQR  = $BDD->real_escape_string($_POST["codigoQR"] ?? '');
$modo      = $BDD->real_escape_string($_POST["modo"] ?? ''); // ENTRADA o SALIDA
$idUsuario = intval($_POST["IdUsuario"] ?? 0); // lector, profe o secretaria

$fecha = date("Y-m-d");
$hora  = date("H:i:s");

if (empty($codigoQR) || empty($modo)) {
  echo json_encode([
    "resp" => false,
    "msg"  => "Faltan parámetros obligatorios"
  ]);
  exit;
}

// ==============================
// 1️⃣ Verificar QR válido
// ==============================
$sqlQR = "
SELECT IdEst, IdInscripcion
FROM credenciales_qr
WHERE CodigoQR = '$codigoQR'
AND Estado = 'ACTIVO'
LIMIT 1
";

$resQR = $BDD->query($sqlQR);

if (!$resQR || $resQR->num_rows === 0) {
  echo json_encode([
    "resp" => false,
    "titulo" => "QR inválido",
    "msg" => "Este código QR no está registrado o está inactivo."
  ]);
  exit;
}

$datosQR = $resQR->fetch_assoc();
$idEst   = $datosQR["IdEst"];

// ==============================
// 2️⃣ Consultar registros de HOY
// ==============================
$sqlHoy = "
SELECT 
SUM(Tipo = 'ENTRADA') AS entradas,
SUM(Tipo = 'SALIDA') AS salidas,
MAX(CASE WHEN Tipo = 'ENTRADA' THEN Hora END) AS horaEntrada,
MAX(CASE WHEN Tipo = 'SALIDA' THEN Hora END) AS horaSalida
FROM registro_qr
WHERE CodigoQR = '$codigoQR'
AND Fecha = '$fecha'
";

$resHoy = $BDD->query($sqlHoy);

$entradas = 0;
$salidas = 0;
$horaEntrada = null;
$horaSalida = null;

if ($resHoy && $resHoy->num_rows > 0) {
  $fila = $resHoy->fetch_assoc();
  $entradas = $fila["entradas"];
  $salidas = $fila["salidas"];
  $horaEntrada = $fila["horaEntrada"];
  $horaSalida = $fila["horaSalida"];
}

// ==============================
// 3️⃣ Fecha bonita
// ==============================
setlocale(LC_TIME, 'es_ES.UTF-8', 'Spanish');
$fechaFormateada = strftime("%A %d de %B %Y", strtotime($fecha));

// ==============================
// 👉 CASO ENTRADA
// ==============================
if ($modo === "ENTRADA") {

  // Ya tiene entrada + salida
  if ($entradas >= 1 && $salidas >= 1) {
    echo json_encode([
      "resp" => false,
      "titulo" => "Asistencia completa",
      "msg" => "El estudiante ya tiene registrada la <b>entrada a las $horaEntrada</b> y la <b>salida a las $horaSalida</b> del día <b>$fechaFormateada</b>."
    ]);
    exit;
  }

  // Ya tiene entrada
  if ($entradas >= 1) {
    echo json_encode([
      "resp" => false,
      "titulo" => "Entrada ya registrada",
      "msg" => "Este estudiante ya registró su entrada hoy a las <b>$horaEntrada</b>."
    ]);
    exit;
  }

  // Registrar entrada
  $sqlIns = "
  INSERT INTO registro_qr
  (IdEst, CodigoQR, Fecha, Hora, Tipo, Origen, IdUsuario)
  VALUES
  ('$idEst', '$codigoQR', '$fecha', '$hora', 'ENTRADA', 'LECTOR_QR', '$idUsuario')
  ";

  $BDD->query($sqlIns);

  echo json_encode([
    "resp" => true,
    "titulo" => "Entrada registrada",
    "msg" => "Entrada marcada hoy a las <b>$hora</b>",
    "estado" => "✅ ENTRADA REGISTRADA",
    "hora" => $hora
  ]);
  exit;
}

// ==============================
// 👉 CASO SALIDA
// ==============================
if ($modo === "SALIDA") {

  // Ya tiene entrada + salida
  if ($entradas >= 1 && $salidas >= 1) {
    echo json_encode([
      "resp" => false,
      "titulo" => "Asistencia completa",
      "msg" => "El estudiante ya tiene registrada la <b>entrada a las $horaEntrada</b> y la <b>salida a las $horaSalida</b> del día <b>$fechaFormateada</b>."
    ]);
    exit;
  }

  // No tiene entrada
  if ($entradas == 0) {
    echo json_encode([
      "resp" => false,
      "titulo" => "Sin entrada",
      "msg" => "Debe registrar entrada antes de marcar salida."
    ]);
    exit;
  }

  // Ya tiene salida
  if ($salidas >= 1) {
    echo json_encode([
      "resp" => false,
      "titulo" => "Salida ya registrada",
      "msg" => "Este estudiante ya registró su salida hoy a las <b>$horaSalida</b>."
    ]);
    exit;
  }

  // Registrar salida
  $sqlIns = "
  INSERT INTO registro_qr
  (IdEst, CodigoQR, Fecha, Hora, Tipo, Origen, IdUsuario)
  VALUES
  ('$idEst', '$codigoQR', '$fecha', '$hora', 'SALIDA', 'LECTOR_QR', '$idUsuario')
  ";

  $BDD->query($sqlIns);

  echo json_encode([
    "resp" => true,
    "titulo" => "Salida registrada",
    "msg" => "Salida marcada a las <b>$hora</b>",
    "estado" => "📤 SALIDA REGISTRADA",
    "hora" => $hora
  ]);
  exit;
}

break;


case "asistencia_estudiante_secretaria":

date_default_timezone_set("America/La_Paz");

$idEst   = intval($_POST["IdEst"] ?? 0);
$mes     = intval($_POST["mes"] ?? -1);
$gestion = intval($_POST["gestion"] ?? 0);

if ($idEst <= 0 || $mes < 0 || $gestion <= 0) {
  echo json_encode([
    "resp" => false,
    "msg"  => "Parámetros incompletos"
  ]);
  exit;
}

// ==============================
// 1️⃣ Rango del mes
// ==============================
$mesReal = $mes + 1; // JS manda 0-11
$fechaInicio = date("Y-m-01", strtotime("$gestion-$mesReal-01"));
$fechaFin    = date("Y-m-t", strtotime($fechaInicio));

// ==============================
// 2️⃣ Consulta agrupada
// ==============================
$sql = "
SELECT 
  Fecha,
  MAX(CASE WHEN Tipo = 'ENTRADA' THEN Hora END) AS horaEntrada,
  MAX(CASE WHEN Tipo = 'SALIDA' THEN Hora END) AS horaSalida
FROM registro_qr
WHERE IdEst = '$idEst'
AND Fecha BETWEEN '$fechaInicio' AND '$fechaFin'
GROUP BY Fecha
ORDER BY Fecha ASC
";

$res = $BDD->query($sql);

$asistencias = [];

if ($res && $res->num_rows > 0) {
  while ($row = $res->fetch_assoc()) {
    $asistencias[] = [
      "fecha"   => $row["Fecha"],
      "entrada" => $row["horaEntrada"],
      "salida"  => $row["horaSalida"]
    ];
  }
}

echo json_encode([
  "resp" => true,
  "gestion" => $gestion,
  "mes" => $mes,
  "data" => $asistencias
]);

exit;

break;


case "asistencia_general_estudiante":

date_default_timezone_set("America/La_Paz");

$ci      = $BDD->real_escape_string($_POST["CI"] ?? '');
$idEst   = intval($_POST["IdEst"] ?? 0);
$mes     = intval($_POST["mes"] ?? -1);
$gestion = intval($_POST["gestion"] ?? 0);

if (empty($ci) || $idEst <= 0 || $mes < 0 || $gestion <= 0) {
  echo json_encode([
    "resp" => false,
    "msg"  => "Parámetros incompletos"
  ]);
  exit;
}

// ==============================
// 1️⃣ Validar estudiante
// ==============================
$sqlValidar = "
SELECT IdEst 
FROM estudiante
WHERE CI = '$ci'
AND IdEst = '$idEst'
LIMIT 1
";

$resValidar = $BDD->query($sqlValidar);

if (!$resValidar || $resValidar->num_rows === 0) {
  echo json_encode([
    "resp" => false,
    "msg" => "Estudiante no válido"
  ]);
  exit;
}

// ==============================
// 2️⃣ Rango del mes
// ==============================
$mesReal = $mes + 1; // JS manda 0-11
$fechaInicio = date("Y-m-01", strtotime("$gestion-$mesReal-01"));
$fechaFin    = date("Y-m-t", strtotime($fechaInicio));

// ==============================
// 3️⃣ Consulta agrupada
// ==============================
$sql = "
SELECT 
  Fecha,
  MAX(CASE WHEN Tipo = 'ENTRADA' THEN Hora END) AS horaEntrada,
  MAX(CASE WHEN Tipo = 'SALIDA' THEN Hora END) AS horaSalida
FROM registro_qr
WHERE IdEst = '$idEst'
AND Fecha BETWEEN '$fechaInicio' AND '$fechaFin'
GROUP BY Fecha
ORDER BY Fecha ASC
";

$res = $BDD->query($sql);

$asistencias = [];

if ($res && $res->num_rows > 0) {
  while ($row = $res->fetch_assoc()) {
    $asistencias[] = [
      "fecha"   => $row["Fecha"],
      "entrada" => $row["horaEntrada"],
      "salida"  => $row["horaSalida"]
    ];
  }
}

echo json_encode([
  "resp" => true,
  "gestion" => $gestion,
  "mes" => $mes,
  "data" => $asistencias
]);

exit;

break;




case "listar_asistencia_hoy":

date_default_timezone_set("America/La_Paz");

$fecha = date("Y-m-d");

$sql = "
SELECT 
  r.IdRegistro,
  r.IdEst,

  -- 🔥 Nombre + Apellido en una sola columna
  CONCAT(e.Nombre, ' ', e.Apellido) AS Estudiante,

  r.CodigoQR,
  r.Fecha,
  r.Hora,
  r.Tipo,
  r.Origen,
  r.IdUsuario

FROM registro_qr r
INNER JOIN estudiante e 
  ON r.IdEst = e.IdEst

WHERE r.Fecha = '$fecha'

-- ✅ MÁS RECIENTE ARRIBA (21:10 primero, 08:00 último)
ORDER BY r.Hora DESC
";

$res = $BDD->query($sql);

if (!$res) {
  echo json_encode([
    "resp" => false,
    "msg"  => "Error al consultar registros de hoy"
  ]);
  exit;   // 🔥 IMPORTANTE
}

$datos = [];

while ($fila = $res->fetch_assoc()) {
  $datos[] = $fila;
}

echo json_encode([
  "resp" => true,
  "fecha" => $fecha,
  "total" => count($datos),
  "registros" => $datos
]);

exit;   // 🔥 CLAVE PARA QUE NO IMPRIMA OTRO JSON
break;





case "insertar_asistencias_dia_unico":

    // 📥 Recibir datos desde el front
    $idCurso      = $BDD->real_escape_string($_POST["IdCurso"] ?? '');
    $idMateria    = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
    $fecha        = $BDD->real_escape_string($_POST["Fecha"] ?? '');
    $gestion      = intval($_POST["Gestion"] ?? 0);
    $asistencias  = $_POST["asistencias"] ?? [];

    // 🔎 Validar parámetros
    if (empty($idCurso) || empty($idMateria) || empty($fecha) || $gestion <= 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Faltan parámetros obligatorios",
            "debug" => [
                "IdCurso"   => $idCurso,
                "IdMateria" => $idMateria,
                "Fecha"     => $fecha,
                "Gestion"   => $gestion
            ]
        ]);
        exit;
    }

    if (!is_array($asistencias) || count($asistencias) === 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se enviaron asistencias"
        ]);
        exit;
    }

    $errores = [];
    $procesados = 0;

    foreach ($asistencias as $a) {
        $idEst   = $BDD->real_escape_string($a["IdEst"] ?? '');
        $estado  = $BDD->real_escape_string($a["Estado"] ?? 'Sin Registro');

        if (empty($idEst)) {
            $errores[] = "Falta IdEst en un registro";
            continue;
        }

        // 🔎 Buscar inscripción del estudiante en la gestión actual
        $sqlIns = "SELECT IdInscripcion 
                   FROM inscripcion 
                   WHERE IdEst = '$idEst' 
                     AND IdCurso = '$idCurso'
                     AND Gestion = '$gestion'
                   LIMIT 1";
        $resIns = $BDD->query($sqlIns);

        if (!$resIns || $resIns->num_rows === 0) {
            $errores[] = "No se encontró inscripción para estudiante $idEst en gestión $gestion y curso $idCurso";
            continue;
        }

        $idInscripcion = $resIns->fetch_assoc()["IdInscripcion"];

        // 🔎 Verificar si ya existe asistencia para esa fecha
        $sqlChk = "SELECT IdAsistencia FROM asistencia 
                   WHERE IdEst = '$idEst' 
                     AND IdCurso = '$idCurso'
                     AND IdMateria = '$idMateria'
                     AND fecha = '$fecha'
                   LIMIT 1";
        $resChk = $BDD->query($sqlChk);

        if ($resChk && $resChk->num_rows > 0) {
            // UPDATE
            $idAsistencia = $resChk->fetch_assoc()["IdAsistencia"];
            $sqlUpd = "UPDATE asistencia 
                       SET estado = '$estado' 
                       WHERE IdAsistencia = '$idAsistencia'";
            if ($BDD->query($sqlUpd)) {
                $procesados++;
            } else {
                $errores[] = "Error al actualizar asistencia ($idEst): " . $BDD->error;
            }
        } else {
            // INSERT
            $sqlInsAsistencia = "INSERT INTO asistencia (IdEst, IdCurso, IdMateria, fecha, estado)
                                 VALUES ('$idEst', '$idCurso', '$idMateria', '$fecha', '$estado')";
            if ($BDD->query($sqlInsAsistencia)) {
                $procesados++;
            } else {
                $errores[] = "Error al insertar asistencia ($idEst): " . $BDD->error;
            }
        }
    }

    echo json_encode([
        "resp"      => $procesados > 0,
        "msg"       => "Asistencias procesadas: $procesados",
        "errores"   => $errores
    ]);
    exit;
break;





case "mostrar_estudiantes_asistencia":
    $idCurso = $BDD->real_escape_string($_POST["IdCurso"] ?? '');
    $idMateria = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
    $gestion = intval($_POST["gestion"] ?? date("Y"));
    $mes = intval($_POST["mes"] ?? 0);
    $fechaInicio = $BDD->real_escape_string($_POST["fechaInicio"] ?? '');
    $fechaFin = $BDD->real_escape_string($_POST["fechaFin"] ?? '');

    if (empty($idCurso) || empty($idMateria)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "IdCurso e IdMateria son obligatorios",
            "ruta" => ["mostrar_estudiantes_asistencia"]
        ]);
        exit;
    }

    // 🔹 Filtro de fechas dinámico
    $filtroFecha = "YEAR(a.fecha) = '$gestion'";
    if ($mes > 0) {
        $filtroFecha .= " AND MONTH(a.fecha) = '$mes'";
    }
    if (!empty($fechaInicio) && !empty($fechaFin)) {
        $filtroFecha = "a.fecha BETWEEN '$fechaInicio' AND '$fechaFin'";
    }

    $sql = "
       SELECT 
        e.IdEst,
        e.Nombre,
        e.Apellido,
        e.CI,
        c.Nombre AS Curso,
        a.fecha,
        a.estado
    FROM estudiante e
    INNER JOIN inscripcion i ON e.IdEst = i.IdEst
    INNER JOIN curso c ON i.IdCurso = c.IdCurso
    INNER JOIN maestro_materia_curso mmc 
        ON mmc.IdCurso = i.IdCurso 
       AND mmc.IdMateria = '$idMateria'
    LEFT JOIN asistencia a 
        ON a.IdEst = e.IdEst
       AND a.IdCurso = '$idCurso'
       AND a.IdMateria = '$idMateria'
       AND $filtroFecha
    WHERE i.IdCurso = '$idCurso'
      AND i.Gestion = '$gestion'
    ORDER BY e.Apellido ASC, e.Nombre ASC, a.fecha ASC
    ";

    $res = $BDD->query($sql);

    $estudiantes = [];
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            $idEst = $row["IdEst"];
            if (!isset($estudiantes[$idEst])) {
                $estudiantes[$idEst] = [
                    "IdEst" => $row["IdEst"],
                    "Nombre" => $row["Nombre"],
                    "Apellido" => $row["Apellido"],
                    "CI" => $row["CI"],
                    "Curso" => $row["Curso"],
                    "Asistencias" => []
                ];
            }
            if (!empty($row["fecha"])) {
                $estudiantes[$idEst]["Asistencias"][$row["fecha"]] = $row["estado"];
            }
        }
    }

    echo json_encode([
        "resp" => true,
        "estudiantes" => array_values($estudiantes),
        "ruta" => ["mostrar_estudiantes_asistencia"]
    ]);
    exit;
break;

case "mostrar_asistencia_estudiante_mes":

    $idEst     = $BDD->real_escape_string($_POST["IdEst"] ?? '');
    $idMateria = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
    $gestion   = intval($_POST["gestion"] ?? date("Y"));
    $mes       = intval($_POST["mes"] ?? 0);

    if (empty($idEst) || empty($idMateria)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "IdEst e IdMateria son obligatorios",
            "ruta" => ["mostrar_asistencia_estudiante_mes"]
        ]);
        exit;
    }

    // 🔹 Filtro de fechas (SIEMPRE mensual)
    $filtroFecha = "YEAR(a.fecha) = '$gestion'";
    if ($mes > 0) {
        $filtroFecha .= " AND MONTH(a.fecha) = '$mes'";
    }

    /*
      🔹 Flujo:
      estudiante → inscripcion → curso → asistencia
    */

    $sql = "
        SELECT 
            e.IdEst,
            e.Nombre,
            e.Apellido,
            a.fecha,
            a.estado
        FROM estudiante e
        INNER JOIN inscripcion i 
            ON e.IdEst = i.IdEst
        INNER JOIN maestro_materia_curso mmc
            ON mmc.IdCurso = i.IdCurso
           AND mmc.IdMateria = '$idMateria'
        LEFT JOIN asistencia a
            ON a.IdEst = e.IdEst
           AND a.IdMateria = '$idMateria'
           AND $filtroFecha
        WHERE e.IdEst = '$idEst'
          AND i.Gestion = '$gestion'
        ORDER BY a.fecha ASC
    ";

    $res = $BDD->query($sql);

    $asistencias = [];
    $estudiante = null;

    if ($res && $res->num_rows > 0) {
        while ($row = $res->fetch_assoc()) {

            if ($estudiante === null) {
                $estudiante = [
                    "IdEst"    => $row["IdEst"],
                    "Nombre"   => $row["Nombre"],
                    "Apellido" => $row["Apellido"]
                ];
            }

            if (!empty($row["fecha"])) {
                $asistencias[$row["fecha"]] = $row["estado"];
            }
        }
    }
$hayAsistencia = count($asistencias) > 0;

    echo json_encode([
        "resp" => true,
        "estudiante" => $estudiante,
        "asistencias" => $asistencias,
            "hayAsistencia" => $hayAsistencia,
        "ruta" => ["mostrar_asistencia_estudiante_mes"]
    ]);
    exit;

break;



case "cargar_asistencias_dia_unico":
    $idCurso   = intval($_POST["IdCurso"] ?? '');
    $idMateria = intval($_POST["IdMateria"] ?? '');
    $fecha     = $BDD->real_escape_string($_POST["Fecha"] ?? '');
    $gestion   = intval($_POST["Gestion"] ?? date("Y"));

    if (empty($idCurso) || empty($idMateria) || empty($fecha)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "IdCurso, IdMateria y Fecha son obligatorios",
            "ruta" => ["cargar_asistencias_dia_unico"]
        ]);
        exit;
    }

    // 🔹 Consulta
    $sql = "
       SELECT 
        e.IdEst,
        e.Nombre,
        e.Apellido,
        e.CI,
        c.Nombre AS Curso,
        a.estado
       FROM estudiante e
       INNER JOIN inscripcion i ON e.IdEst = i.IdEst
       INNER JOIN curso c ON i.IdCurso = c.IdCurso
       INNER JOIN maestro_materia_curso mmc 
           ON mmc.IdCurso = i.IdCurso 
          AND mmc.IdMateria = '$idMateria'
       LEFT JOIN asistencia a 
           ON a.IdEst = e.IdEst
          AND a.IdCurso = '$idCurso'
          AND a.IdMateria = '$idMateria'
          AND a.fecha = '$fecha'
       WHERE i.IdCurso = '$idCurso'
         AND i.Gestion = '$gestion'
       ORDER BY e.Apellido ASC, e.Nombre ASC
    ";

    $res = $BDD->query($sql);

    $estudiantes = [];
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            $estudiantes[] = [
                "IdEst" => $row["IdEst"],
                "Nombre" => $row["Nombre"],
                "Apellido" => $row["Apellido"],
                "CI" => $row["CI"],
                "Curso" => $row["Curso"],
                "Estado" => $row["estado"] ?? "Sin Registro"
            ];
        }
    }

    echo json_encode([
        "resp" => true,
        "estudiantes" => $estudiantes,
        "fecha" => $fecha,
        "ruta" => ["cargar_asistencias_dia_unico"]
    ]);
    exit;
break;





case "insertar_nota":
    $json = json_decode(file_get_contents("php://input"), true);

    $idCurso   = $BDD->real_escape_string($json["IdCurso"] ?? '');
    $idMateria = $BDD->real_escape_string($json["IdMateria"] ?? '');
    $notas     = $json["notas"] ?? [];

    if (empty($idCurso) || empty($idMateria) || empty($notas)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Faltan parámetros obligatorios (IdCurso, IdMateria o notas).",
            "ruta" => ["insertar_nota"]
        ]);
        exit;
    }

    $gestionActual = date("Y");

    // Obtener los periodos de la gestión actual
    $periodos = [];
    $resPer = $BDD->query("
        SELECT IdPeriodo, Numero
        FROM periodo 
        WHERE Tipo='Trimestre' AND Gestion='$gestionActual'
    ");
    while ($row = $resPer->fetch_assoc()) {
        $periodos[(int)$row['Numero']] = $row['IdPeriodo'];
    }

    $insertados = 0;
    foreach ($notas as $n) {
        $idIns = $BDD->real_escape_string($n["IdInscripcion"] ?? '');

        if (!$idIns) continue;

        // Trimestre 1
        if (isset($n["Nota1"]) && $n["Nota1"] !== "" && isset($periodos[1])) {
            $nota = (int)$n["Nota1"];
            $idPeriodo = $periodos[1];
            $BDD->query("
                INSERT INTO notas (IdInscripcion, IdMateria, IdPeriodo, Gestion, Nota)
                VALUES ('$idIns', '$idMateria', '$idPeriodo', '$gestionActual', '$nota')
                ON DUPLICATE KEY UPDATE Nota = VALUES(Nota)
            ");
            $insertados++;
        }

        // Trimestre 2
        if (isset($n["Nota2"]) && $n["Nota2"] !== "" && isset($periodos[2])) {
            $nota = (int)$n["Nota2"];
            $idPeriodo = $periodos[2];
            $BDD->query("
                INSERT INTO notas (IdInscripcion, IdMateria, IdPeriodo, Gestion, Nota)
                VALUES ('$idIns', '$idMateria', '$idPeriodo', '$gestionActual', '$nota')
                ON DUPLICATE KEY UPDATE Nota = VALUES(Nota)
            ");
            $insertados++;
        }

        // Trimestre 3
        if (isset($n["Nota3"]) && $n["Nota3"] !== "" && isset($periodos[3])) {
            $nota = (int)$n["Nota3"];
            $idPeriodo = $periodos[3];
            $BDD->query("
                INSERT INTO notas (IdInscripcion, IdMateria, IdPeriodo, Gestion, Nota)
                VALUES ('$idIns', '$idMateria', '$idPeriodo', '$gestionActual', '$nota')
                ON DUPLICATE KEY UPDATE Nota = VALUES(Nota)
            ");
            $insertados++;
        }
    }

    echo json_encode([
        "resp" => true,
        "msg"  => "Notas guardadas/actualizadas correctamente ($insertados registros)."
    ]);
    exit;
break;



  case "periodos":
    // Consultar todos los periodos
    $query = "SELECT IdPeriodo, Nombre, Numero, Gestion, Tipo FROM periodo";
    $periodosQuery = $BDD->query($query);

    $periodos = array();
    while ($periodo = $periodosQuery->fetch_assoc()) {
        $periodos[] = array(
            "IdPeriodo"   => $periodo["IdPeriodo"],
            "Nombre"      => $periodo["Nombre"],
            "Numero"      => $periodo["Numero"],
            "Gestion" => $periodo["Gestion"],
            "Tipo"        => $periodo["Tipo"]
        );
    }

    if (count($periodos) > 0) {
        $data = array("resp" => true, "periodos" => $periodos);
    } else {
        $data = array("resp" => false, "msg" => "No se encontraron periodos.");
    }
    break;

case "insertar_varias_notas":

    // 📥 Recibir datos desde el front
    $idMateria = intval($_POST["IdMateria"] ?? 0);
    $idPeriodo = intval($_POST["IdPeriodo"] ?? 0);
    $gestion   = intval($_POST["Gestion"] ?? 0);
    $notas     = $_POST["notas"] ?? [];

    // 🔎 Validar parámetros
    if ($idMateria <= 0 || $idPeriodo <= 0 || $gestion <= 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Faltan parámetros obligatorios",
            "debug" => [
                "IdMateria" => $idMateria,
                "IdPeriodo" => $idPeriodo,
                "Gestion"   => $gestion
            ]
        ]);
        exit;
    }

    if (!is_array($notas) || count($notas) === 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se enviaron notas"
        ]);
        exit;
    }

    $errores = [];
    $insertados = 0;

    foreach ($notas as $n) {
        $idEst = $BDD->real_escape_string($n["IdEst"] ?? '');
        $nota  = (isset($n["Nota"]) && $n["Nota"] !== '') ? round(floatval($n["Nota"])) : null; // 🔹 redondear

        if (empty($idEst)) {
            $errores[] = "Falta IdEst en un registro";
            continue;
        }

        // 🔎 Buscar inscripción del estudiante en la gestión actual
        $sqlIns = "SELECT IdInscripcion
                   FROM inscripcion
                   WHERE IdEst = '$idEst'
                     AND Gestion = '$gestion'
                   LIMIT 1";
        $resIns = $BDD->query($sqlIns);

        if (!$resIns || $resIns->num_rows === 0) {
            $errores[] = "No se encontró inscripción para estudiante $idEst en gestión $gestion";
            continue;
        }

        $idInscripcion = $resIns->fetch_assoc()["IdInscripcion"];

        // 🔎 Verificar si ya existe nota para ese periodo + materia
        $sqlChk = "SELECT IdNotas FROM notas 
                   WHERE IdInscripcion = '$idInscripcion' 
                     AND IdMateria = '$idMateria' 
                     AND IdPeriodo = '$idPeriodo'
                   LIMIT 1";
        $resChk = $BDD->query($sqlChk);

        $notaDB = ($nota === null) ? "NULL" : "'$nota'"; // 🔹 manejar NULL

        if ($resChk && $resChk->num_rows > 0) {
            // UPDATE
            $idNota = $resChk->fetch_assoc()["IdNotas"];
            $sqlUpd = "UPDATE notas 
                       SET Nota = $notaDB
                       WHERE IdNotas = '$idNota'";
            if ($BDD->query($sqlUpd)) {
                $insertados++;
            } else {
                $errores[] = "Error al actualizar nota ($idEst): " . $BDD->error;
            }
        } else {
            // INSERT
            $sqlInsNota = "INSERT INTO notas (IdInscripcion, IdMateria, IdPeriodo, Nota) 
                           VALUES ('$idInscripcion', '$idMateria', '$idPeriodo', $notaDB)";
            if ($BDD->query($sqlInsNota)) {
                $insertados++;
            } else {
                $errores[] = "Error al insertar nota ($idEst): " . $BDD->error;
            }
        }
    }

    echo json_encode([
        "resp"  => $insertados > 0,
        "msg"   => "Notas procesadas: $insertados",
        "errores" => $errores
    ]);
    exit;
break;


case "insertar_varias_asistencias":

    // 📥 Recibir datos desde el front
    $idCurso   = intval($_POST["IdCurso"] ?? 0);
    $idPeriodo = intval($_POST["IdPeriodo"] ?? 0); // puedes usarlo para identificar la semana o trimestre
    $gestion   = intval($_POST["Gestion"] ?? 0);
    $asistencias = $_POST["asistencias"] ?? [];

    // 🔎 Validar parámetros
    if ($idCurso <= 0 || $idPeriodo <= 0 || $gestion <= 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Faltan parámetros obligatorios",
            "debug" => [
                "IdCurso"   => $idCurso,
                "IdPeriodo" => $idPeriodo,
                "Gestion"   => $gestion
            ]
        ]);
        exit;
    }

    if (!is_array($asistencias) || count($asistencias) === 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se enviaron asistencias"
        ]);
        exit;
    }

    $errores = [];
    $insertados = 0;

    // 📅 Fecha actual (puedes reemplazarla si envías la fecha desde JS)
    $fechaActual = date("Y-m-d");

    foreach ($asistencias as $a) {
        $idEst  = $BDD->real_escape_string($a["IdEst"] ?? '');
        $estado = $BDD->real_escape_string($a["Estado"] ?? '');

        if (empty($idEst) || $estado === '') {
            $errores[] = "Falta IdEst o Estado en un registro";
            continue;
        }

        // 🔎 Buscar materia según el curso (opcional, si tu sistema asocia asistencias por materia)
        // Si no aplica materia, puedes dejarlo como NULL
        $idMateria = isset($a["IdMateria"]) ? intval($a["IdMateria"]) : "NULL";

        // 🔎 Verificar si ya existe asistencia para el mismo estudiante, curso y fecha
        $sqlChk = "SELECT IdAsistencia 
                   FROM asistencia 
                   WHERE IdEst = '$idEst' 
                     AND IdCurso = '$idCurso' 
                     AND Fecha = '$fechaActual'
                   LIMIT 1";
        $resChk = $BDD->query($sqlChk);

        if ($resChk && $resChk->num_rows > 0) {
            // 🔁 UPDATE (actualiza estado si ya existe)
            $idAsistencia = $resChk->fetch_assoc()["IdAsistencia"];
            $sqlUpd = "UPDATE asistencia 
                       SET Estado = '$estado'
                       WHERE IdAsistencia = '$idAsistencia'";
            if ($BDD->query($sqlUpd)) {
                $insertados++;
            } else {
                $errores[] = "Error al actualizar asistencia ($idEst): " . $BDD->error;
            }
        } else {
            // ➕ INSERT (nueva asistencia)
            $sqlIns = "INSERT INTO asistencia (IdEst, IdMateria, IdCurso, Fecha, Estado)
                       VALUES ('$idEst', $idMateria, '$idCurso', '$fechaActual', '$estado')";
            if ($BDD->query($sqlIns)) {
                $insertados++;
            } else {
                $errores[] = "Error al insertar asistencia ($idEst): " . $BDD->error;
            }
        }
    }

    // 📤 Respuesta final
    echo json_encode([
        "resp"  => $insertados > 0,
        "msg"   => "Asistencias procesadas: $insertados",
        "errores" => $errores
    ]);
    exit;

break;




     // ================= INSERTAR PROFESOR =================
    case "insertar_profesor":
        // Sanitizar entradas para evitar inyección
        $nombre     = $BDD->real_escape_string($_POST["Nombre"]);
        $apellido   = $BDD->real_escape_string($_POST["Apellido"]);
        $ci         = $BDD->real_escape_string($_POST["CI"]);
        $contrasena = $BDD->real_escape_string($_POST["Contrasena"]);
        $correo     = $BDD->real_escape_string($_POST["Correo"]);
        $cargo      = $BDD->real_escape_string($_POST["Cargo"]);
        $celular    = $BDD->real_escape_string($_POST["Celular"]);
        $celfam     = $BDD->real_escape_string($_POST["Celfam"]);
        $direccion  = $BDD->real_escape_string($_POST["Direccion"]);
        $fech_nac   = $BDD->real_escape_string($_POST["Fech_Nac"]);
        $fech_reg   = $BDD->real_escape_string($_POST["Fech_Reg"]);
        $genero     = $BDD->real_escape_string($_POST["Genero"]);
        $idMateria  = $BDD->real_escape_string($_POST["IdMateria"]);

        // Validar CI obligatorio
        if (empty($ci)) {
            $data = ["resp" => false, "msg" => "El campo CI es obligatorio"];
            break;
        }

        // Comprobar si ya existe CI
        $check = $BDD->query("SELECT CI FROM profesor WHERE CI = '$ci'");
        if ($check && $check->num_rows > 0) {
            $data = ["resp" => false, "msg" => "Ya existe un profesor con ese CI"];
            break;
        }

        // Insertar profesor
        $sql = "INSERT INTO profesor 
                (Nombre, Apellido, CI, Contraseña, Correo, Cargo, Celular, Celfam, Direccion, Fech_Nac, Fech_Reg, Genero, IdMateria)
                VALUES 
                ('$nombre', '$apellido', '$ci', '$contrasena', '$correo', '$cargo', '$celular', '$celfam', '$direccion', '$fech_nac', '$fech_reg', '$genero', '$idMateria')";

        if ($BDD->query($sql)) {
            $data = ["resp" => true, "msg" => "Profesor insertado correctamente"];
        } else {
            $data = ["resp" => false, "msg" => "Error al insertar: " . $BDD->error];
        }
        break;

        // MODIFICAR PROFESOR
case "modificar_profesor":
    $idProfesor = $BDD->real_escape_string($_POST["IdProfesor"]);
    $nombre     = $BDD->real_escape_string($_POST["Nombre"]);
    $apellido   = $BDD->real_escape_string($_POST["Apellido"]);
    $ci         = $BDD->real_escape_string($_POST["CI"]);
    $contrasena = $BDD->real_escape_string($_POST["Contrasena"]);
    $correo     = $BDD->real_escape_string($_POST["Correo"]);
    $cargo      = $BDD->real_escape_string($_POST["Cargo"]);
    $celular    = $BDD->real_escape_string($_POST["Celular"]);
    $celfam     = $BDD->real_escape_string($_POST["Celfam"]);
    $direccion  = $BDD->real_escape_string($_POST["Direccion"]);
    $fech_nac   = $BDD->real_escape_string($_POST["Fech_Nac"]);
    $fech_reg   = $BDD->real_escape_string($_POST["Fech_Reg"]);
    $genero     = $BDD->real_escape_string($_POST["Genero"]);
    $idMateria  = $BDD->real_escape_string($_POST["IdMateria"]);

    if (empty($idProfesor)) {
        $data = ["resp" => false, "msg" => "El IdProfesor es obligatorio para modificar"];
        break;
    }

    $sql = "UPDATE profesor SET 
                Nombre     = '$nombre',
                Apellido   = '$apellido',
                CI         = '$ci',
                Contraseña = '$contrasena',
                Correo     = '$correo',
                Cargo      = '$cargo',
                Celular    = '$celular',
                Celfam     = '$celfam',
                Direccion  = '$direccion',
                Fech_Nac   = '$fech_nac',
                Fech_Reg   = '$fech_reg',
                Genero     = '$genero',
                IdMateria  = '$idMateria'
            WHERE IdProfesor = '$idProfesor'";

    if ($BDD->query($sql)) {
        $data = ["resp" => true, "msg" => "Profesor modificado correctamente"];
    } else {
        $data = ["resp" => false, "msg" => "Error al modificar: " . $BDD->error];
    }
    break;



// ELIMINAR PROFESOR
case "eliminar_profesor":
    $idProfesor = $BDD->real_escape_string($_POST["IdProfesor"]);

    if (empty($idProfesor)) {
        $data = ["resp" => false, "msg" => "El IdProfesor es obligatorio para eliminar"];
        break;
    }

    $sql = "DELETE FROM profesor WHERE IdProfesor = '$idProfesor'";

    if ($BDD->query($sql)) {
        $data = ["resp" => true, "msg" => "Profesor eliminado correctamente"];
    } else {
        $data = ["resp" => false, "msg" => "Error al eliminar: " . $BDD->error];
    }
    break;



//MOSTRAR PROFESORES

case "mostrar_profesores":
    $query = "SELECT IdProfesor, Nombre, Apellido, CI, Contraseña, Correo, Cargo, Celular, Celfam, Direccion, Fech_Nac, Fech_Reg, Genero, IdMateria
              FROM profesor";
    $resultado = $BDD->query($query);

    $profesores = [];
    if ($resultado && $resultado->num_rows > 0) {
        while ($row = $resultado->fetch_assoc()) {

            // ======= Contraseña en asteriscos =======
            // Opción 1: hash (no reversible) -> siempre 8 asteriscos
            $row['PassAsteriscos'] = '********';

            // Opción 2: encriptación reversible (ejemplo con AES)
            /*
            $key = "mi_clave_secreta";
            $iv  = "1234567890123456";
            $passDesencriptada = openssl_decrypt($row['Contrasena'], 'AES-128-CBC', $key, 0, $iv);
            $row['PassAsteriscos'] = str_repeat('*', strlen($passDesencriptada));
            */

            $profesores[] = $row;
        }
        $data = [
            "resp" => true,
            "profesores" => $profesores
        ];
    } else {
        $data = [
            "resp" => false,
            "msg" => "No se encontraron profesores"
        ];
    }
    break;


//MOSTRAR ESCANERES 



    case "mostrar_escaneres":
    $query = "SELECT IdLector, Nombre, Apellido, CI, Contraseña, Correo, Cargo, Celular,  Direccion, Fech_Nac, Fech_Reg, Genero
              FROM lector";
    $resultado = $BDD->query($query);

    $profesores = [];
    if ($resultado && $resultado->num_rows > 0) {
        while ($row = $resultado->fetch_assoc()) {

            // ======= Contraseña en asteriscos =======
            // Opción 1: hash (no reversible) -> siempre 8 asteriscos
            $row['PassAsteriscos'] = '********';

            // Opción 2: encriptación reversible (ejemplo con AES)
            /*
            $key = "mi_clave_secreta";
            $iv  = "1234567890123456";
            $passDesencriptada = openssl_decrypt($row['Contrasena'], 'AES-128-CBC', $key, 0, $iv);
            $row['PassAsteriscos'] = str_repeat('*', strlen($passDesencriptada));
            */

            $profesores[] = $row;
        }
        $data = [
            "resp" => true,
            "profesores" => $profesores
        ];
    } else {
        $data = [
            "resp" => false,
            "msg" => "No se encontraron profesores"
        ];
    }
    break;

case "insertar_escaneres":

$Nombre     = $BDD->real_escape_string($_POST["Nombre"] ?? '');
$Apellido   = $BDD->real_escape_string($_POST["Apellido"] ?? '');
$CI         = $BDD->real_escape_string($_POST["CI"] ?? '');
$Contrasena = $BDD->real_escape_string($_POST["Contrasena"] ?? '');
$Correo     = $BDD->real_escape_string($_POST["Correo"] ?? '');
$Celular    = $BDD->real_escape_string($_POST["Celular"] ?? '');
$Direccion  = $BDD->real_escape_string($_POST["Direccion"] ?? '');
$Fech_Nac   = $BDD->real_escape_string($_POST["Fech_Nac"] ?? '');
$Fech_Reg   = $BDD->real_escape_string($_POST["Fech_Reg"] ?? '');
$Genero     = $BDD->real_escape_string($_POST["Genero"] ?? '');

$Cargo = "Lector"; // siempre lector

$fotoNombre = null;

// =======================
// SUBIR FOTO
// =======================
if(isset($_FILES["Foto"]) && $_FILES["Foto"]["error"] == 0){

    $carpeta = "uploads/lectores/";

    if(!file_exists($carpeta)){
        mkdir($carpeta,0777,true);
    }

    $extension = pathinfo($_FILES["Foto"]["name"], PATHINFO_EXTENSION);
    $fotoNombre = uniqid().".".$extension;

    move_uploaded_file($_FILES["Foto"]["tmp_name"], $carpeta.$fotoNombre);
}

// =======================
// INSERTAR
// =======================
$query = "INSERT INTO lector
(Nombre, Apellido, CI, Contraseña, Correo, Cargo, Celular, Direccion, Fech_Nac, Fech_Reg, Genero, Foto)
VALUES
('$Nombre','$Apellido','$CI','$Contrasena','$Correo','$Cargo','$Celular','$Direccion','$Fech_Nac','$Fech_Reg','$Genero','$fotoNombre')";

$resultado = $BDD->query($query);

if($resultado){

    $data = [
        "resp" => true,
        "msg" => "Lector registrado correctamente"
    ];

}else{

    $data = [
        "resp" => false,
        "msg" => "Error al registrar lector"
    ];
}

break;




case "modificar_escaneres":

$IdLector   = $BDD->real_escape_string($_POST["IdLector"] ?? '');

$Nombre     = $BDD->real_escape_string($_POST["Nombre"] ?? '');
$Apellido   = $BDD->real_escape_string($_POST["Apellido"] ?? '');
$CI         = $BDD->real_escape_string($_POST["CI"] ?? '');
$Contrasena = $BDD->real_escape_string($_POST["Contrasena"] ?? '');
$Correo     = $BDD->real_escape_string($_POST["Correo"] ?? '');
$Celular    = $BDD->real_escape_string($_POST["Celular"] ?? '');
$Direccion  = $BDD->real_escape_string($_POST["Direccion"] ?? '');
$Fech_Nac   = $BDD->real_escape_string($_POST["Fech_Nac"] ?? '');
$Fech_Reg   = $BDD->real_escape_string($_POST["Fech_Reg"] ?? '');
$Genero     = $BDD->real_escape_string($_POST["Genero"] ?? '');

$Cargo = "Lector";

$fotoSQL = "";

// =======================
// SUBIR FOTO NUEVA (opcional)
// =======================
if(isset($_FILES["Foto"]) && $_FILES["Foto"]["error"] == 0){

    $carpeta = "uploads/lectores/";

    if(!file_exists($carpeta)){
        mkdir($carpeta,0777,true);
    }

    $extension = pathinfo($_FILES["Foto"]["name"], PATHINFO_EXTENSION);
    $fotoNombre = uniqid().".".$extension;

    move_uploaded_file($_FILES["Foto"]["tmp_name"], $carpeta.$fotoNombre);

    $fotoSQL = ", Foto='$fotoNombre'";
}

// =======================
// UPDATE
// =======================
$query = "UPDATE lector SET
Nombre='$Nombre',
Apellido='$Apellido',
CI='$CI',
Contraseña='$Contrasena',
Correo='$Correo',
Cargo='$Cargo',
Celular='$Celular',
Direccion='$Direccion',
Fech_Nac='$Fech_Nac',
Fech_Reg='$Fech_Reg',
Genero='$Genero'
$fotoSQL
WHERE IdLector='$IdLector'";

$resultado = $BDD->query($query);

if($resultado){

    $data = [
        "resp" => true,
        "msg" => "Lector actualizado correctamente"
    ];

}else{

    $data = [
        "resp" => false,
        "msg" => "Error al actualizar lector"
    ];
}

break;




case "eliminar_escaner":

$IdLector = $BDD->real_escape_string($_POST["IdLector"] ?? '');

if(empty($IdLector)){
    $data = [
        "resp" => false,
        "msg" => "ID de lector no válido"
    ];
    break;
}

// ==========================
// OBTENER FOTO
// ==========================
$queryFoto = "SELECT Foto FROM lector WHERE IdLector='$IdLector'";
$resFoto = $BDD->query($queryFoto);

if($resFoto && $resFoto->num_rows > 0){

    $row = $resFoto->fetch_assoc();
    $foto = $row["Foto"];

    if($foto){
        $ruta = "uploads/lectores/".$foto;
        if(file_exists($ruta)){
            unlink($ruta); // eliminar archivo
        }
    }
}

// ==========================
// ELIMINAR REGISTRO
// ==========================
$query = "DELETE FROM lector WHERE IdLector='$IdLector'";
$resultado = $BDD->query($query);

if($resultado){

    $data = [
        "resp" => true,
        "msg" => "Lector eliminado correctamente"
    ];

}else{

    $data = [
        "resp" => false,
        "msg" => "Error al eliminar lector"
    ];

}

break;


    //materias


    case "materiassecre":
    // Consultar todas las materias
    $query = "SELECT IdMateria, Nombre, Descripcion FROM materias"; // Ajusta el nombre de la tabla si es distinto
    $materiasQuery = $BDD->query($query);

    $materias = array();
    while ($materia = $materiasQuery->fetch_assoc()) {
        $materias[] = array(
            "IdMateria" => $materia["IdMateria"],
            "Nombre" => $materia["Nombre"],
            "Descripcion" => $materia["Descripcion"]
        );
    }

    if (count($materias) > 0) {
        $data = array("resp" => true, "materias" => $materias);
    } else {
        $data = array("resp" => false, "msg" => "No se encontraron materias.");
    }
    break;

case "insertarMateria":
    $id = $_POST["IdMateria"] ?? '';
    $nombre = $_POST["Nombre"] ?? '';
    $descripcion = $_POST["Descripcion"] ?? '';

    if (!empty($id) && !empty($nombre) && !empty($descripcion)) {
        // Preparar consulta segura
        $stmt = $BDD->prepare("INSERT INTO materias (IdMateria, Nombre, Descripcion) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $id, $nombre, $descripcion);

        if ($stmt->execute()) {
            $data = array("resp" => true, "msg" => "Materia insertada correctamente.");
        } else {
            $data = array("resp" => false, "msg" => "Error al insertar materia: " . $BDD->error);
        }

        $stmt->close();
    } else {
        $data = array("resp" => false, "msg" => "Todos los campos son obligatorios.");
    }
    break;


    // ================== Modificar Materia ==================
    case "modificarMateria":
        $id = $_POST["IdMateria"] ?? '';
        $nombre = $_POST["Nombre"] ?? '';
        $descripcion = $_POST["Descripcion"] ?? '';

        if (!empty($id) && !empty($nombre) && !empty($descripcion)) {
            $stmt = $BDD->prepare("UPDATE materias SET Nombre = ?, Descripcion = ? WHERE IdMateria = ?");
            $stmt->bind_param("sss", $nombre, $descripcion, $id);
            $data = ($stmt->execute())
                ? ["resp" => true, "msg" => "Materia modificada correctamente"]
                : ["resp" => false, "msg" => "Error al modificar materia: " . $BDD->error];
            $stmt->close();
        } else {
            $data = ["resp" => false, "msg" => "Todos los campos son obligatorios"];
        }
        break;
    

// ================== Eliminar Materia ==================
case "eliminarMateria":
    $id = $_POST["IdMateria"] ?? '';

    if (!empty($id)) {
        $stmt = $BDD->prepare("DELETE FROM materias WHERE IdMateria = ?");
        $stmt->bind_param("s", $id);

        if ($stmt->execute()) {
            $data = array("resp" => true, "msg" => "Materia eliminada correctamente.");
        } else {
            $data = array("resp" => false, "msg" => "Error al eliminar materia: " . $BDD->error);
        }
        $stmt->close();
    } else {
        $data = array("resp" => false, "msg" => "Debe seleccionar una materia para eliminar.");
    }
    break;



case "mostrar_relaciones":

    $idCurso = $_POST["IdCurso"] ?? '';
    $gestion = $_POST["Gestion"] ?? date("Y"); // default año actual

    if (empty($idCurso)) {
        echo json_encode([
            "resp" => false,
            "msg" => "IdCurso es obligatorio"
        ]);
        exit;
    }

    // 🔒 FORZAR FILTRO POR GESTIÓN
    $query = "
        SELECT 
            mmc.IdProfesor,
            mmc.Gestion,
            m.IdMateria,
            m.Descripcion AS Materia,
            CONCAT(p.Nombre, ' ', p.Apellido) AS Profesor
        FROM maestro_materia_curso mmc
        INNER JOIN materias m ON mmc.IdMateria = m.IdMateria
        INNER JOIN profesor p ON mmc.IdProfesor = p.IdProfesor
        WHERE mmc.IdCurso = '$idCurso'
          AND mmc.Gestion = '$gestion'
        ORDER BY m.Descripcion ASC
    ";

    $resultado = $BDD->query($query);

    $relaciones = [];

    while ($row = $resultado->fetch_assoc()) {
        $relaciones[] = $row;
    }

    echo json_encode([
        "resp" => true,
        "relaciones" => $relaciones,
        "gestion" => $gestion
    ]);
    exit;


case "mostrar_profesores_por_materia":
    $idMateria = $_POST["IdMateria"] ?? '';

    if (!empty($idMateria)) {
        $query = "
            SELECT 
                IdProfesor,
                Nombre,
                Apellido
            FROM profesor
            WHERE IdMateria = '$idMateria'
            ORDER BY Nombre ASC
        ";

        $resultado = $BDD->query($query);

        if ($resultado && $resultado->num_rows > 0) {
            $profesores = [];
            while ($row = $resultado->fetch_assoc()) {
                $profesores[] = $row;
            }

            $data = [
                "resp" => true,
                "profesores" => $profesores
            ];
        } else {
            $data = [
                "resp" => false,
                "msg" => "No hay profesores para esta materia"
            ];
        }
    } else {
        $data = [
            "resp" => false,
            "msg" => "IdMateria es obligatorio"
        ];
    }
break;


case "mostrar_relaciones_estudiante":

    $idEst = $_POST["IdEst"] ?? '';

    if (!empty($idEst)) {

        /*
          🔹 Flujo lógico:
          estudiante → inscripcion → curso → maestro_materia_curso
        */

        $query = "
            SELECT DISTINCT
                mmc.IdProfesor,
                m.IdMateria,
                m.Descripcion AS Materia,
                CONCAT(p.Nombre, ' ', p.Apellido) AS Profesor
            FROM inscripcion i
            INNER JOIN maestro_materia_curso mmc ON i.IdCurso = mmc.IdCurso
            INNER JOIN materias m ON mmc.IdMateria = m.IdMateria
            INNER JOIN profesor p ON mmc.IdProfesor = p.IdProfesor
            WHERE i.IdEst = '$idEst'
            ORDER BY m.Descripcion ASC
        ";

        $resultado = $BDD->query($query);

        $relaciones = [];

        if ($resultado && $resultado->num_rows > 0) {
            while ($row = $resultado->fetch_assoc()) {
                $relaciones[] = $row;
            }

            $data = [
                "resp" => true,
                "relaciones" => $relaciones
            ];
        } else {
            $data = [
                "resp" => false,
                "msg" => "El estudiante no tiene materias asignadas"
            ];
        }

    } else {
        $data = [
            "resp" => false,
            "msg" => "IdEst es obligatorio"
        ];
    }

break;



case "eliminar_relacion":

    $idCurso = $_POST["IdCurso"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';
    $idMateria = $_POST["IdMateria"] ?? '';
    $gestion = $_POST["Gestion"] ?? date("Y");

    if (!$idCurso || !$idProfesor || !$idMateria) {
        echo json_encode([
            "resp" => false,
            "msg" => "Datos incompletos"
        ]);
        exit;
    }

    // 🔍 Verificar que exista la relación antes de eliminar
    $check = $BDD->query("
        SELECT 1 FROM maestro_materia_curso
        WHERE IdCurso='$idCurso'
          AND IdMateria='$idMateria'
          AND IdProfesor='$idProfesor'
          AND Gestion='$gestion'
    ");

    if (!$check || $check->num_rows == 0) {
        echo json_encode([
            "resp" => false,
            "msg" => "⚠️ No existe esta relación en la gestión $gestion"
        ]);
        exit;
    }

    // 🗑️ Eliminar relación
    $BDD->query("
        DELETE FROM maestro_materia_curso
        WHERE IdCurso='$idCurso'
          AND IdMateria='$idMateria'
          AND IdProfesor='$idProfesor'
          AND Gestion='$gestion'
    ");

    echo json_encode([
        "resp" => true,
        "msg" => "🗑️ Relación eliminada correctamente en la gestión $gestion"
    ]);
    exit;


case "insertar_relacion":

    $idCurso = $_POST["IdCurso"] ?? '';
    $idProfesor = $_POST["IdProfesor"] ?? '';
    $idMateria = $_POST["IdMateria"] ?? '';
    $gestion = $_POST["Gestion"] ?? date("Y");

    if (!$idCurso || !$idProfesor || !$idMateria) {
        echo json_encode([
            "resp" => false,
            "msg" => "Datos incompletos"
        ]);
        exit;
    }

    // 🔒 evitar duplicados
    $check = $BDD->query("
        SELECT 1 FROM maestro_materia_curso
        WHERE IdCurso='$idCurso'
          AND IdMateria='$idMateria'
          AND IdProfesor='$idProfesor'
          AND Gestion='$gestion'
    ");

    if ($check && $check->num_rows > 0) {
        echo json_encode([
            "resp" => false,
            "msg" => "⚠️ Ya existe esta relación en la gestión $gestion"
        ]);
        exit;
    }

    // insertar
    $BDD->query("
        INSERT INTO maestro_materia_curso
        (IdMateria, IdCurso, IdProfesor, Gestion)
        VALUES ('$idMateria','$idCurso','$idProfesor','$gestion')
    ");

    echo json_encode([
        "resp" => true,
        "msg" => "Materia asignada correctamente para la gestión $gestion"
    ]);
    exit;

case "insertar_periodo":
    // Sanitizar entradas
    $nombre  = $BDD->real_escape_string($_POST["Nombre"]);
    $numero  = $BDD->real_escape_string($_POST["Numero"]);
    $gestion = $BDD->real_escape_string($_POST["Gestion"]);
    $tipo    = $BDD->real_escape_string($_POST["Tipo"]);

    // Validar campos obligatorios
    if (empty($nombre) || empty($numero) || empty($gestion) || empty($tipo)) {
        $data = ["resp" => false, "msg" => "⚠️ Todos los campos son obligatorios"];
        break;
    }

    // Comprobar si ya existe el mismo periodo (ej: mismo Numero + Gestion + Tipo)
    $check = $BDD->query("SELECT * FROM periodo WHERE Numero = '$numero' AND Gestion = '$gestion' AND Tipo = '$tipo'");
    if ($check && $check->num_rows > 0) {
        $data = ["resp" => false, "msg" => "⚠️ Ya existe un periodo con ese Número, Gestión y Tipo"];
        break;
    }

    // Insertar periodo
    $sql = "INSERT INTO periodo (Nombre, Numero, Gestion, Tipo)
            VALUES ('$nombre', '$numero', '$gestion', '$tipo')";

    if ($BDD->query($sql)) {
        $data = ["resp" => true, "msg" => "✅ Periodo insertado correctamente"];
    } else {
        $data = ["resp" => false, "msg" => "❌ Error al insertar: " . $BDD->error];
    }
    break;

case "modificar_periodo":
    $idPeriodo = $BDD->real_escape_string($_POST["IdPeriodo"]);
    $nombre    = $BDD->real_escape_string($_POST["Nombre"]);
    $numero    = $BDD->real_escape_string($_POST["Numero"]);
    $gestion   = $BDD->real_escape_string($_POST["Gestion"]);
    $tipo      = $BDD->real_escape_string($_POST["Tipo"]);

    if (empty($idPeriodo)) {
        $data = ["resp" => false, "msg" => "El IdPeriodo es obligatorio para modificar"];
        break;
    }

    $sql = "UPDATE periodo SET 
                Nombre  = '$nombre',
                Numero  = '$numero',
                Gestion = '$gestion',
                Tipo    = '$tipo'
            WHERE IdPeriodo = '$idPeriodo'";

    if ($BDD->query($sql)) {
        $data = ["resp" => true, "msg" => "Periodo modificado correctamente"];
    } else {
        $data = ["resp" => false, "msg" => "Error al modificar: " . $BDD->error];
    }
    break;


case "eliminar_periodo":
    $idPeriodo = $BDD->real_escape_string($_POST["IdPeriodo"]);

    if (empty($idPeriodo)) {
        $data = ["resp" => false, "msg" => "El IdPeriodo es obligatorio para eliminar"];
        break;
    }

    $sql = "DELETE FROM periodo WHERE IdPeriodo = '$idPeriodo'";

    if ($BDD->query($sql)) {
        if ($BDD->affected_rows > 0) {
            $data = ["resp" => true, "msg" => "Periodo eliminado correctamente"];
        } else {
            $data = ["resp" => false, "msg" => "No se encontró un periodo con ese IdPeriodo"];
        }
    } else {
        $data = ["resp" => false, "msg" => "Error al eliminar: " . $BDD->error];
    }
    break;


    //KARDEX 

   case "mostrar_kardex_estudiante":

$idCurso   = $BDD->real_escape_string($_POST["IdCurso"] ?? '');
$idMateria = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
$gestion   = $_POST["Gestion"] ?? 'todas'; // año o "todas"

if (empty($idCurso)) {
    echo json_encode([
        "resp" => false,
        "msg"  => "IdCurso es obligatorio",
        "ruta" => ["mostrar_kardex_estudiante"]
    ]);
    exit;
}

$sql = "
SELECT 
    k.IdKardex,
    e.IdEst,
    e.Apellido,
    e.Nombre,
    e.CI,
    c.Nombre AS Curso,
    m.Descripcion AS Materia,
    CONCAT(p.Nombre,' ',p.Apellido) AS Profesor,
    k.Fecha,
    k.Detalle AS Observacion
FROM kardex k
INNER JOIN inscripcion i ON k.IdInscripcion = i.IdInscripcion
INNER JOIN estudiante e ON i.IdEst = e.IdEst
INNER JOIN curso c ON i.IdCurso = c.IdCurso
INNER JOIN materias m ON k.IdMateria = m.IdMateria
INNER JOIN profesor p ON k.IdProfesor = p.IdProfesor
WHERE i.IdCurso = '$idCurso'
";

/* FILTRO POR AÑO DESDE FECHA */
if ($gestion !== 'todas' && is_numeric($gestion)) {
    $gestion = intval($gestion);
    $sql .= " AND YEAR(k.Fecha) = '$gestion'";
}

/* FILTRO POR MATERIA */
if (!empty($idMateria) && is_numeric($idMateria)) {
    $sql .= " AND k.IdMateria = '$idMateria'";
}

$sql .= " ORDER BY e.Apellido ASC, e.Nombre ASC, k.Fecha DESC";

$res = $BDD->query($sql);
$kardex = [];

if ($res) {
    while ($row = $res->fetch_assoc()) {
        $kardex[] = $row;
    }
}

echo json_encode([
    "resp"   => true,
    "kardex" => $kardex,
    "ruta"   => ["mostrar_kardex_estudiante"]
]);
exit;

break;


    case "modificar_kardex":
    $idKardex = $BDD->real_escape_string($_POST["IdKardex"] ?? '');
    $detalle  = $BDD->real_escape_string($_POST["Detalle"] ?? '');
    $fecha    = $BDD->real_escape_string($_POST["Fecha"] ?? '');

    // 🔹 Validar datos requeridos
    if (empty($idKardex) || empty($detalle) || empty($fecha)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Todos los campos son obligatorios",
            "ruta" => ["modificar_kardex"]
        ]);
        exit;
    }

    // 🔹 Verificar existencia del registro
    $check = $BDD->query("SELECT IdKardex FROM kardex WHERE IdKardex = '$idKardex'");
    if ($check->num_rows === 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "El registro no existe en la base de datos",
            "ruta" => ["modificar_kardex"]
        ]);
        exit;
    }

    // 🔹 Ejecutar actualización
    $sql = "
        UPDATE kardex 
        SET 
            Detalle = '$detalle',
            Fecha = '$fecha'
        WHERE IdKardex = '$idKardex'
    ";

    if ($BDD->query($sql)) {
        echo json_encode([
            "resp" => true,
            "msg"  => "Registro modificado correctamente",
            "ruta" => ["modificar_kardex"]
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "Error al modificar el registro: " . $BDD->error,
            "ruta" => ["modificar_kardex"]
        ]);
    }
    exit;
break;

    
    



    case "insertar_kardex":

    $idProfesor    = $BDD->real_escape_string($_POST["IdProfesor"] ?? '');
    $idInscripcion = $BDD->real_escape_string($_POST["IdInscripcion"] ?? '');
    $idCurso       = $BDD->real_escape_string($_POST["IdCurso"] ?? '');
    $idMateria     = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
    $fecha         = $BDD->real_escape_string($_POST["Fecha"] ?? date("Y-m-d"));
    $detalle       = $BDD->real_escape_string(trim($_POST["Detalle"] ?? ''));

    // Validación de campos obligatorios
    if (empty($idProfesor) || empty($idInscripcion) || empty($idCurso) || empty($idMateria) || empty($detalle)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Faltan datos obligatorios",
            "ruta" => ["insertar_kardex"]
        ]);
        exit;
    }

    // Insertar registro en la tabla kardex
    $sql = "
        INSERT INTO kardex (IdProfesor, IdInscripcion, IdCurso, IdMateria, Fecha, Detalle)
        VALUES ('$idProfesor', '$idInscripcion', '$idCurso', '$idMateria', '$fecha', '$detalle')
    ";

    if ($BDD->query($sql)) {
        echo json_encode([
            "resp" => true,
            "msg"  => "Kardex registrado correctamente",
            "ruta" => ["insertar_kardex"]
        ]);
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "Error al registrar el kardex: " . $BDD->error,
            "ruta" => ["insertar_kardex"]
        ]);
    }
    exit;
break;


case "obtener_estadisticas_globales":

$gestion = intval($_POST["Gestion"] ?? date("Y"));

/* ================================
   1. TOP 5 ESTUDIANTES PROMEDIO
================================ */
$sqlTopEstudiantes = "
SELECT e.IdEst,
       CONCAT(e.Nombre,' ',e.Apellido) AS estudiante,
       ROUND(AVG(n.Nota),2) AS promedio
FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN estudiante e ON e.IdEst = i.IdEst
WHERE i.Gestion = '$gestion'
GROUP BY e.IdEst
ORDER BY promedio DESC
LIMIT 5
";
$topEstudiantes = $BDD->query($sqlTopEstudiantes)->fetch_all(MYSQLI_ASSOC);


/* ================================
   2. TOP 5 CURSOS PROMEDIO
================================ */
$sqlTopCursos = "
SELECT c.IdCurso,
       c.Nombre AS curso,
       ROUND(AVG(n.Nota),2) AS promedio
FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN curso c ON c.IdCurso = i.IdCurso
WHERE i.Gestion = '$gestion'
GROUP BY c.IdCurso
ORDER BY promedio DESC
LIMIT 5
";
$topCursos = $BDD->query($sqlTopCursos)->fetch_all(MYSQLI_ASSOC);


/* ================================
   3. PROMEDIO POR TRIMESTRE
   (para gráfico lineal)
================================ */
$sqlPromedioTrimestre = "

SELECT 
    c.Nombre AS curso,
    p.Numero AS trimestre,
    ROUND(AVG(n.Nota),2) AS promedio

FROM notas n

INNER JOIN inscripcion i 
ON i.IdInscripcion = n.IdInscripcion

INNER JOIN curso c 
ON c.IdCurso = i.IdCurso

INNER JOIN periodo p 
ON p.IdPeriodo = n.IdPeriodo

WHERE i.Gestion = '$gestion'
AND p.Tipo = 'Trimestre'

GROUP BY c.IdCurso, p.Numero
ORDER BY c.Nombre, p.Numero

";
$promedioTrimestre = $BDD->query($sqlPromedioTrimestre)->fetch_all(MYSQLI_ASSOC);


/* ================================
   4. TOP 5 ESTUDIANTES ASISTENCIA
================================ */
$sqlAsistenciaEst = "
SELECT e.IdEst,
       CONCAT(e.Nombre,' ',e.Apellido) AS estudiante,
       SUM(CASE WHEN a.estado='P' THEN 1 ELSE 0 END) AS presentes,
       SUM(CASE WHEN a.estado='F' THEN 1 ELSE 0 END) AS faltas
FROM asistencia a
INNER JOIN estudiante e ON e.IdEst = a.IdEst
WHERE YEAR(a.fecha) = '$gestion'
GROUP BY e.IdEst
ORDER BY presentes DESC
LIMIT 5
";
$topAsistenciaEst = $BDD->query($sqlAsistenciaEst)->fetch_all(MYSQLI_ASSOC);


/* ================================
   5. TOP 5 CURSOS ASISTENCIA
================================ */
$sqlAsistenciaCurso = "
SELECT c.IdCurso,
       c.Nombre AS curso,
       SUM(CASE WHEN a.estado='P' THEN 1 ELSE 0 END) AS presentes
FROM asistencia a
INNER JOIN inscripcion i ON i.IdEst = a.IdEst
INNER JOIN curso c ON c.IdCurso = i.IdCurso
WHERE i.Gestion = '$gestion'
GROUP BY c.IdCurso
ORDER BY presentes DESC
LIMIT 5
";
$topAsistenciaCurso = $BDD->query($sqlAsistenciaCurso)->fetch_all(MYSQLI_ASSOC);


/* ================================
   6. TOP 5 ESTUDIANTES KARDEX
================================ */
$sqlKardexEst = "
SELECT e.IdEst,
       CONCAT(e.Nombre,' ',e.Apellido) AS estudiante,
       COUNT(k.IdKardex) AS registros
FROM kardex k
INNER JOIN inscripcion i ON i.IdInscripcion = k.IdInscripcion
INNER JOIN estudiante e ON e.IdEst = i.IdEst
WHERE i.Gestion = '$gestion'
GROUP BY e.IdEst
ORDER BY registros ASC
LIMIT 5
";
$topKardexEst = $BDD->query($sqlKardexEst)->fetch_all(MYSQLI_ASSOC);


/* ================================
   7. TOP 5 CURSOS KARDEX
================================ */
$sqlKardexCurso = "
SELECT c.IdCurso,
       c.Nombre AS curso,
       COUNT(k.IdKardex) AS registros
FROM kardex k
INNER JOIN curso c ON c.IdCurso = k.IdCurso
WHERE YEAR(k.Fecha) = '$gestion'
GROUP BY c.IdCurso
ORDER BY registros ASC
LIMIT 5
";
$topKardexCurso = $BDD->query($sqlKardexCurso)->fetch_all(MYSQLI_ASSOC);


/* ================================
   8. TOTAL ESTUDIANTES
================================ */
$sqlTotalEstudiantes = "
SELECT COUNT(*) AS total_estudiantes
FROM inscripcion
WHERE Gestion = '$gestion'
";
$totalEstudiantes = $BDD->query($sqlTotalEstudiantes)->fetch_assoc()["total_estudiantes"] ?? 0;


/* ================================
   RESPUESTA
================================ */
echo json_encode([
    "resp" => true,

    "totales" => [
        "total_estudiantes" => intval($totalEstudiantes)
    ],

    "top_estudiantes_promedio" => $topEstudiantes,
    "top_cursos_promedio" => $topCursos,

    "promedio_trimestre" => $promedioTrimestre,

    "top_estudiantes_asistencia" => $topAsistenciaEst,
    "top_cursos_asistencia" => $topAsistenciaCurso,

    "top_estudiantes_kardex" => $topKardexEst,
    "top_cursos_kardex" => $topKardexCurso,

    "ruta" => ["obtener_estadisticas_globales"]
]);

exit;
break;



case "obtener_notas_trimestre_cursos":

$gestion = intval($_POST["Gestion"] ?? date("Y"));

$sql = "

SELECT 
    c.IdCurso,
    c.Nombre AS curso,
    p.Numero AS trimestre,
    ROUND(AVG(n.Nota),2) AS promedio

FROM notas n

INNER JOIN inscripcion i 
ON i.IdInscripcion = n.IdInscripcion

INNER JOIN curso c 
ON c.IdCurso = i.IdCurso

INNER JOIN periodo p 
ON p.IdPeriodo = n.IdPeriodo

WHERE i.Gestion = '$gestion'
AND p.Tipo = 'Trimestre'

GROUP BY c.IdCurso, p.Numero

UNION ALL

/* PROMEDIO FINAL */

SELECT 
    c.IdCurso,
    c.Nombre AS curso,
    4 AS trimestre,

    ROUND(
        (
            COALESCE(AVG(CASE WHEN p.Numero = 1 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero = 2 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero = 3 THEN n.Nota END),0)
        ) / 3
    ,2) AS promedio

FROM notas n

INNER JOIN inscripcion i 
ON i.IdInscripcion = n.IdInscripcion

INNER JOIN curso c 
ON c.IdCurso = i.IdCurso

INNER JOIN periodo p 
ON p.IdPeriodo = n.IdPeriodo

WHERE i.Gestion = '$gestion'
AND p.Tipo = 'Trimestre'

GROUP BY c.IdCurso

ORDER BY curso, trimestre

";

$result = $BDD->query($sql);

$datos = [];

if ($result && $result->num_rows > 0) {

while ($row = $result->fetch_assoc()) {

$datos[] = [
"id_curso" => $row["IdCurso"],
"curso" => $row["curso"],
"trimestre" => intval($row["trimestre"]),
"promedio" => floatval($row["promedio"])
];

}

}

echo json_encode([
"resp" => true,
"datos" => $datos,
"ruta" => ["obtener_notas_trimestre_cursos"]
]);

exit;

break;


case "mejor_estudiante_por_curso":

$gestion = intval($_POST["Gestion"] ?? date("Y"));

$sql = "

SELECT *
FROM (

    SELECT 

        e.IdEst,
        e.Nombre AS estudiante,
        c.IdCurso,
        c.Nombre AS curso,

        ROUND(AVG(CASE WHEN p.Numero=1 THEN n.Nota END),2) AS t1,
        ROUND(AVG(CASE WHEN p.Numero=2 THEN n.Nota END),2) AS t2,
        ROUND(AVG(CASE WHEN p.Numero=3 THEN n.Nota END),2) AS t3,

        ROUND(
        (
            COALESCE(AVG(CASE WHEN p.Numero=1 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero=2 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero=3 THEN n.Nota END),0)
        ) / 3
        ,2) AS promedio,

        ROW_NUMBER() OVER(
            PARTITION BY c.IdCurso 
            ORDER BY 
            (
                COALESCE(AVG(CASE WHEN p.Numero=1 THEN n.Nota END),0) +
                COALESCE(AVG(CASE WHEN p.Numero=2 THEN n.Nota END),0) +
                COALESCE(AVG(CASE WHEN p.Numero=3 THEN n.Nota END),0)
            ) / 3 DESC
        ) AS posicion

    FROM notas n

    INNER JOIN inscripcion i 
    ON i.IdInscripcion = n.IdInscripcion

    INNER JOIN estudiante e 
    ON e.IdEst = i.IdEst

    INNER JOIN curso c 
    ON c.IdCurso = i.IdCurso

    INNER JOIN periodo p 
    ON p.IdPeriodo = n.IdPeriodo

    WHERE i.Gestion = '$gestion'
    AND p.Tipo = 'Trimestre'

    GROUP BY e.IdEst, c.IdCurso

) ranking

WHERE posicion = 1

ORDER BY curso

";

$result = $BDD->query($sql);

$datos = [];

if($result && $result->num_rows > 0){

while($row = $result->fetch_assoc()){

$datos[] = [

"id_estudiante" => $row["IdEst"],
"estudiante" => $row["estudiante"],
"id_curso" => $row["IdCurso"],
"curso" => $row["curso"],

"t1" => floatval($row["t1"] ?? 0),
"t2" => floatval($row["t2"] ?? 0),
"t3" => floatval($row["t3"] ?? 0),

"promedio" => floatval($row["promedio"])

];

}

}

echo json_encode([
"resp"=>true,
"datos"=>$datos,
"ruta"=>["mejor_estudiante_por_curso"]
]);

exit;

break;


case "dashboard_academico":

$gestion = intval($_POST["Gestion"] ?? date("Y"));

/* ================================
   1. TOP 5 CURSOS PROMEDIO
================================ */
$sqlTopCursos = "
SELECT 
    c.IdCurso,
    c.Nombre AS curso,
    ROUND(AVG(n.Nota),2) AS promedio
FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN curso c ON c.IdCurso = i.IdCurso
WHERE i.Gestion = '$gestion'
GROUP BY c.IdCurso
ORDER BY promedio DESC
";

$topCursos = $BDD->query($sqlTopCursos)->fetch_all(MYSQLI_ASSOC);

/* ================================
   2. TOP 5 ESTUDIANTES PROMEDIO
================================ */
$sqlTopEstudiantes = "
SELECT 
    e.IdEst,
    CONCAT(e.Nombre,' ',e.Apellido) AS estudiante,
    c.Nombre AS curso,
    ROUND(AVG(n.Nota),2) AS promedio
FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN estudiante e ON e.IdEst = i.IdEst
INNER JOIN curso c ON c.IdCurso = i.IdCurso
WHERE i.Gestion = '$gestion'
GROUP BY e.IdEst
ORDER BY promedio DESC
LIMIT 5
";
$topEstudiantes = $BDD->query($sqlTopEstudiantes)->fetch_all(MYSQLI_ASSOC);


/* ================================
   3. PROMEDIO POR TRIMESTRE
================================ */

$sqlPromedioTrimestre = "
SELECT 
    c.IdCurso,
    c.Nombre AS curso,
    p.Numero AS trimestre,
    ROUND(AVG(n.Nota),2) AS promedio

FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN curso c ON c.IdCurso = i.IdCurso
INNER JOIN periodo p ON p.IdPeriodo = n.IdPeriodo

WHERE i.Gestion = '$gestion'
AND p.Tipo = 'Trimestre'

GROUP BY c.IdCurso, p.Numero

UNION ALL

SELECT 
    c.IdCurso,
    c.Nombre AS curso,
    4 AS trimestre,
    ROUND(
        (
            COALESCE(AVG(CASE WHEN p.Numero = 1 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero = 2 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero = 3 THEN n.Nota END),0)
        ) / 3
    ,2) AS promedio

FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN curso c ON c.IdCurso = i.IdCurso
INNER JOIN periodo p ON p.IdPeriodo = n.IdPeriodo

WHERE i.Gestion = '$gestion'
AND p.Tipo = 'Trimestre'

GROUP BY c.IdCurso

ORDER BY promedio DESC
";

$promedioTrimestre = $BDD->query($sqlPromedioTrimestre)->fetch_all(MYSQLI_ASSOC);


/* ================================
   4. MEJOR ESTUDIANTE POR CURSO
   ORDENADO SEGÚN PROMEDIO DEL CURSO
================================ */

$sqlMejorEstudiante = "

SELECT *
FROM (

    SELECT 

        e.IdEst,
        CONCAT(e.Nombre,' ',e.Apellido) AS estudiante,

        c.IdCurso,
        c.Nombre AS curso,

        ROUND(AVG(CASE WHEN p.Numero=1 THEN n.Nota END),2) AS t1,
        ROUND(AVG(CASE WHEN p.Numero=2 THEN n.Nota END),2) AS t2,
        ROUND(AVG(CASE WHEN p.Numero=3 THEN n.Nota END),2) AS t3,

        ROUND(
        (
            COALESCE(AVG(CASE WHEN p.Numero=1 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero=2 THEN n.Nota END),0) +
            COALESCE(AVG(CASE WHEN p.Numero=3 THEN n.Nota END),0)
        ) / 3
        ,2) AS promedio,

        ROW_NUMBER() OVER(
            PARTITION BY c.IdCurso 
            ORDER BY 
            (
                COALESCE(AVG(CASE WHEN p.Numero=1 THEN n.Nota END),0) +
                COALESCE(AVG(CASE WHEN p.Numero=2 THEN n.Nota END),0) +
                COALESCE(AVG(CASE WHEN p.Numero=3 THEN n.Nota END),0)
            ) / 3 DESC
        ) AS posicion

    FROM notas n
    INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
    INNER JOIN estudiante e ON e.IdEst = i.IdEst
    INNER JOIN curso c ON c.IdCurso = i.IdCurso
    INNER JOIN periodo p ON p.IdPeriodo = n.IdPeriodo

    WHERE i.Gestion = '$gestion'
    AND p.Tipo = 'Trimestre'

    GROUP BY e.IdEst, c.IdCurso

) ranking

INNER JOIN (

    SELECT 
        c.IdCurso,
        ROUND(AVG(n.Nota),2) AS promedio_curso
    FROM notas n
    INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
    INNER JOIN curso c ON c.IdCurso = i.IdCurso
    WHERE i.Gestion = '$gestion'
    GROUP BY c.IdCurso

) cursos_promedio ON cursos_promedio.IdCurso = ranking.IdCurso

WHERE posicion = 1

ORDER BY cursos_promedio.promedio_curso DESC

";

$mejorEstudiante = $BDD->query($sqlMejorEstudiante)->fetch_all(MYSQLI_ASSOC);


/* ================================
   5. TOTAL ESTUDIANTES
================================ */

$sqlTotalEstudiantes = "
SELECT COUNT(*) AS total_estudiantes
FROM inscripcion
WHERE Gestion = '$gestion'
";

$totalEstudiantes = $BDD->query($sqlTotalEstudiantes)->fetch_assoc()["total_estudiantes"] ?? 0;

$sqlKardexCursos = "

SELECT 
    CASE 
        WHEN total_registros = 0 
        THEN GROUP_CONCAT(curso SEPARATOR ', ')
        ELSE curso
    END AS curso,
    total_registros

FROM (

    SELECT 
        c.IdCurso,
        c.Nombre AS curso,
        COUNT(k.IdKardex) AS total_registros

    FROM curso c

    LEFT JOIN kardex k 
        ON k.IdCurso = c.IdCurso
        AND YEAR(k.Fecha) = '$gestion'

    GROUP BY c.IdCurso

) t

GROUP BY total_registros

ORDER BY total_registros ASC

";

$kardexCursos = $BDD->query($sqlKardexCursos)->fetch_all(MYSQLI_ASSOC);

/* ================================
   6. ASISTENCIAS POR CURSO
================================ */

/* ================================
   6. ASISTENCIAS DETALLADAS POR CURSO
================================ */

$sqlAsistenciasCursos = "

SELECT 
    c.IdCurso,
    c.Nombre AS curso,

    SUM(CASE WHEN a.estado = 'P' THEN 1 ELSE 0 END) AS presentes,
    SUM(CASE WHEN a.estado = 'F' THEN 1 ELSE 0 END) AS faltas,
    SUM(CASE WHEN a.estado = 'L' THEN 1 ELSE 0 END) AS licencias,
    SUM(CASE WHEN a.estado = 'A' THEN 1 ELSE 0 END) AS atrasos,

    SUM(CASE WHEN a.estado IN ('P','L') THEN 1 ELSE 0 END) AS total_asistencia

FROM curso c

INNER JOIN inscripcion i 
    ON i.IdCurso = c.IdCurso
    AND i.Gestion = '$gestion'

LEFT JOIN asistencia a 
    ON a.IdEst = i.IdEst

GROUP BY c.IdCurso

ORDER BY total_asistencia DESC

";

$asistenciasCursos = $BDD->query($sqlAsistenciasCursos)->fetch_all(MYSQLI_ASSOC);


/* ================================
   7. CANTIDAD DE ESTUDIANTES POR CURSO
================================ */

$sqlEstudiantesCurso = "

SELECT 
    c.IdCurso,
    c.Nombre AS curso,
    COUNT(i.IdEst) AS total_estudiantes

FROM curso c

INNER JOIN inscripcion i 
    ON i.IdCurso = c.IdCurso
    AND i.Gestion = '$gestion'

GROUP BY c.IdCurso

ORDER BY total_estudiantes DESC

";

$estudiantesCurso = $BDD->query($sqlEstudiantesCurso)->fetch_all(MYSQLI_ASSOC);


/* ================================
   TOTAL ESTUDIANTES COLEGIO
================================ */

$sqlTotalEstudiantesColegio = "

SELECT COUNT(*) AS total_estudiantes

FROM inscripcion

WHERE Gestion = '$gestion'

";

$totalEstudiantesColegio = $BDD->query($sqlTotalEstudiantesColegio)->fetch_assoc()["total_estudiantes"] ?? 0;


/* ================================
   PROMEDIO GENERAL COLEGIO
================================ */

$sqlPromedioColegio = "

SELECT ROUND(AVG(Nota),2) AS promedio_colegio

FROM notas n
INNER JOIN inscripcion i 
ON i.IdInscripcion = n.IdInscripcion

WHERE i.Gestion = '$gestion'

";

$promedioColegio = $BDD->query($sqlPromedioColegio)->fetch_assoc()["promedio_colegio"] ?? 0;


/* ================================
   TOTAL ASISTENCIAS COLEGIO
================================ */

$sqlTotalAsistencias = "

SELECT 

SUM(CASE WHEN a.estado = 'P' THEN 1 ELSE 0 END) AS presentes,
SUM(CASE WHEN a.estado = 'F' THEN 1 ELSE 0 END) AS faltas,
SUM(CASE WHEN a.estado = 'L' THEN 1 ELSE 0 END) AS licencias,
SUM(CASE WHEN a.estado = 'A' THEN 1 ELSE 0 END) AS atrasos,

SUM(CASE WHEN a.estado IN ('P','L') THEN 1 ELSE 0 END) AS total_asistencia

FROM asistencia a

INNER JOIN inscripcion i 
ON i.IdEst = a.IdEst
AND i.Gestion = '$gestion'

";

$totalAsistenciasColegio = $BDD->query($sqlTotalAsistencias)->fetch_assoc();

/* ================================
   RESPUESTA FINAL
================================ */

echo json_encode([

"resp" => true,

"totales" => [
    "total_estudiantes" => intval($totalEstudiantes),
    "total_estudiantes_colegio" => intval($totalEstudiantesColegio),
    "promedio_colegio" => floatval($promedioColegio)
],

"asistencias_totales_colegio" => [
    "presentes" => intval($totalAsistenciasColegio["presentes"] ?? 0),
    "faltas" => intval($totalAsistenciasColegio["faltas"] ?? 0),
    "licencias" => intval($totalAsistenciasColegio["licencias"] ?? 0),
    "atrasos" => intval($totalAsistenciasColegio["atrasos"] ?? 0),
    "total_asistencia" => intval($totalAsistenciasColegio["total_asistencia"] ?? 0)
],

"top_estudiantes_promedio" => $topEstudiantes,
"top_cursos_promedio" => $topCursos,
"promedio_trimestre" => $promedioTrimestre,
"mejor_estudiante_curso" => $mejorEstudiante,
"kardex_cursos" => $kardexCursos,
"asistencias_cursos" => $asistenciasCursos,
"estudiantes_curso" => $estudiantesCurso,

"ruta" => ["dashboard_academico"]

]);
exit;
break;





    case "obtener_estadisticas_estudiantes":
    $idCurso = $BDD->real_escape_string($_POST["IdCurso"] ?? '');
    $idMateria = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
    $gestion = intval($_POST["Gestion"] ?? date("Y"));

    if (empty($idCurso) || empty($idMateria)) {
        echo json_encode([
            "resp" => false,
            "msg" => "Debe seleccionar curso y materia",
            "ruta" => ["obtener_estadisticas_estudiantes"]
        ]);
        exit;
    }

    // 🔹 Total de estudiantes inscritos en el curso
    $sqlTotal = "
        SELECT COUNT(*) AS total_estudiantes
        FROM inscripcion
        WHERE IdCurso = '$idCurso' AND Gestion = '$gestion'
    ";
    $total = $BDD->query($sqlTotal)->fetch_assoc()["total_estudiantes"] ?? 0;

    // 🔹 Promedio general de notas por curso y materia
    $sqlPromedio = "
        SELECT ROUND(AVG(n.Nota),2) AS promedio_general
        FROM notas n
        INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
        WHERE i.IdCurso = '$idCurso' AND n.IdMateria = '$idMateria' AND i.Gestion = '$gestion'
    ";
    $promedio = $BDD->query($sqlPromedio)->fetch_assoc()["promedio_general"] ?? 0;

    // 🔹 Asistencias (Presentes / Faltas)
    $sqlAsistencia = "
        SELECT 
            SUM(CASE WHEN estado = 'P' THEN 1 ELSE 0 END) AS presentes,
            SUM(CASE WHEN estado = 'F' THEN 1 ELSE 0 END) AS faltas
        FROM asistencia a
        INNER JOIN inscripcion i ON i.IdEst = a.IdEst
        WHERE i.IdCurso = '$idCurso' AND a.IdMateria = '$idMateria' AND i.Gestion = '$gestion'
    ";
    $asis = $BDD->query($sqlAsistencia)->fetch_assoc();

    // 🔹 Kardex (registros de actividades)
    $sqlKardex = "
        SELECT COUNT(*) AS total_registros
        FROM kardex
        WHERE IdCurso = '$idCurso' AND IdMateria = '$idMateria'
    ";

    $kardex = $BDD->query($sqlKardex)->fetch_assoc()["total_registros"] ?? 0;

    /* ================================
   TOTAL ASISTENCIAS COLEGIO
================================ */

$sqlTotalAsistencias = "

SELECT 

SUM(CASE WHEN estado = 'P' THEN 1 ELSE 0 END) AS presentes,
SUM(CASE WHEN estado = 'F' THEN 1 ELSE 0 END) AS faltas,
SUM(CASE WHEN estado = 'L' THEN 1 ELSE 0 END) AS licencias,
SUM(CASE WHEN estado = 'A' THEN 1 ELSE 0 END) AS atrasos

FROM asistencia

WHERE YEAR(Fecha) = '$gestion'

";

$totalAsistenciasColegio = $BDD->query($sqlTotalAsistencias)->fetch_assoc();



    echo json_encode([
        "resp" => true,
        "estadisticas" => [
            "total_estudiantes" => intval($total),
            "promedio_general" => floatval($promedio),
            "presentes" => intval($asis["presentes"] ?? 0),
            "faltas" => intval($asis["faltas"] ?? 0),
            "total_kardex" => intval($kardex)
        ],
        "ruta" => ["obtener_estadisticas_estudiantes"]
    ]);
    exit;
break;



case "dashboard_cursos":

$gestion = intval($_POST["Gestion"] ?? date("Y"));

/* =========================
   PROMEDIO FINAL POR CURSO
========================= */

$sqlCursos = "
SELECT 
    c.Nombre AS curso,
    ROUND(AVG(n.Nota),2) AS promedio
FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN curso c ON c.IdCurso = i.IdCurso
WHERE i.Gestion = '$gestion'
GROUP BY c.Nombre
ORDER BY promedio DESC
";

$resCursos = $BDD->query($sqlCursos);

$topCursos = [];

while($row = $resCursos->fetch_assoc()){

    $topCursos[] = [
        "curso" => $row["curso"],
        "promedio" => floatval($row["promedio"])
    ];

}


/* =========================
   PROMEDIOS POR TRIMESTRE
========================= */

$sqlTrimestre = "
SELECT 
    c.Nombre AS curso,
    n.Trimestre AS trimestre,
    ROUND(AVG(n.Nota),2) AS promedio
FROM notas n
INNER JOIN inscripcion i ON i.IdInscripcion = n.IdInscripcion
INNER JOIN curso c ON c.IdCurso = i.IdCurso
WHERE i.Gestion = '$gestion'
GROUP BY c.Nombre,n.Trimestre
ORDER BY c.Nombre,n.Trimestre
";

$resTri = $BDD->query($sqlTrimestre);

$notasTrimestre = [];

while($row = $resTri->fetch_assoc()){

    $notasTrimestre[] = [
        "curso" => $row["curso"],
        "trimestre" => intval($row["trimestre"]),
        "promedio" => floatval($row["promedio"])
    ];

}


/* =========================
   MEJOR ESTUDIANTE POR CURSO
========================= */

$sqlMejor = "
SELECT 
    e.NombreCompleto AS estudiante,
    c.NombreCurso AS curso,

    ROUND(AVG(CASE WHEN n.Trimestre = 1 THEN n.Nota END),2) AS t1,
    ROUND(AVG(CASE WHEN n.Trimestre = 2 THEN n.Nota END),2) AS t2,
    ROUND(AVG(CASE WHEN n.Trimestre = 3 THEN n.Nota END),2) AS t3,

    ROUND(AVG(n.Nota),2) AS promedio

FROM estudiantes e

INNER JOIN inscripcion i 
    ON i.IdEst = e.IdEst

INNER JOIN cursos c 
    ON c.IdCurso = i.IdCurso

INNER JOIN notas n 
    ON n.IdInscripcion = i.IdInscripcion

WHERE i.Gestion = '$gestion'

GROUP BY e.IdEst,c.NombreCurso
ORDER BY c.NombreCurso,promedio DESC
";

$resMejor = $BDD->query($sqlMejor);

$mejores = [];

while($row = $resMejor->fetch_assoc()){

    $mejores[] = [

        "estudiante" => $row["estudiante"],
        "curso" => $row["curso"],

        "t1" => floatval($row["t1"]),
        "t2" => floatval($row["t2"]),
        "t3" => floatval($row["t3"]),

        "promedio" => floatval($row["promedio"])

    ];

}


/* =========================
   RESPUESTA
========================= */

echo json_encode([

    "resp" => true,

    "top_cursos_promedio" => $topCursos,

    "notas_trimestre" => $notasTrimestre,

    "mejor_estudiante_curso" => $mejores,

    "ruta" => ["dashboard_cursos"]

]);

exit;

break;

case "obtener_ranking_cursos":
    $idMateria = $BDD->real_escape_string($_POST["IdMateria"] ?? '');
    $gestion = intval($_POST["Gestion"] ?? date("Y"));

    if (empty($idMateria)) {
        echo json_encode([
            "resp" => false,
            "msg"  => "Debe seleccionar una materia",
            "ruta" => ["obtener_ranking_cursos"]
        ]);
        exit;
    }

    // Ranking por curso
    $sql = "
        SELECT 
            c.IdCurso,
            c.NombreCurso,

            -- Promedio de notas
            ROUND(AVG(n.Nota), 2) AS promedio_curso,

            -- Porcentaje de asistencia
            SUM(CASE WHEN a.estado = 'P' THEN 1 ELSE 0 END) AS total_presentes,
            SUM(CASE WHEN a.estado = 'F' THEN 1 ELSE 0 END) AS total_faltas,
            ROUND(
                (SUM(CASE WHEN a.estado = 'P' THEN 1 ELSE 0 END) /
                NULLIF((SUM(CASE WHEN a.estado IN ('P','F') THEN 1 ELSE 0 END)), 0)) * 100
            ,2) AS porcentaje_asistencia,

            -- Total de registros kardex
            (SELECT COUNT(*) 
             FROM kardex k 
             WHERE k.IdCurso = c.IdCurso AND k.IdMateria = '$idMateria') AS total_kardex

        FROM curso c
        INNER JOIN inscripcion i ON i.IdCurso = c.IdCurso AND i.Gestion = '$gestion'
        LEFT JOIN notas n ON n.IdInscripcion = i.IdInscripcion AND n.IdMateria = '$idMateria'
        LEFT JOIN asistencia a ON a.IdEst = i.IdEst AND a.IdMateria = '$idMateria'
        GROUP BY c.IdCurso, c.NombreCurso
        ORDER BY promedio_curso DESC
    ";

    $result = $BDD->query($sql);

    $ranking = [];
    if ($result && $result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $ranking[] = [
                "id_curso" => $row["IdCurso"],
                "curso" => $row["NombreCurso"],
                "promedio" => floatval($row["promedio_curso"]),
                "asistencia" => floatval($row["porcentaje_asistencia"]),
                "presentes" => intval($row["total_presentes"]),
                "faltas" => intval($row["total_faltas"]),
                "kardex" => intval($row["total_kardex"])
            ];
        }
    }

    echo json_encode([
        "resp" => true,
        "ranking" => $ranking,
        "ruta" => ["obtener_ranking_cursos"]
    ]);
    exit;
break;


case "eliminar_inscripcion":
    // 🔹 Verificar si se envió el ID de inscripción
    if (!isset($_POST['IdInscripcion']) || empty($_POST['IdInscripcion'])) {
        echo json_encode(["resp" => false, "mensaje" => "No se recibió el ID de inscripción."]);
        exit; // <- detiene todo el script aquí
    }

    $idInscripcion = intval($_POST['IdInscripcion']);

    // 🔹 Verificar si existe la inscripción antes de eliminar
    $verificar = $BDD->query("SELECT * FROM inscripcion WHERE IdInscripcion = $idInscripcion");
    if ($verificar->num_rows == 0) {
        echo json_encode(["resp" => false, "mensaje" => "La inscripción no existe o ya fue eliminada."]);
        exit;
    }

    // 🔹 Eliminar inscripción
    $sql = "DELETE FROM inscripcion WHERE IdInscripcion = $idInscripcion";
    if ($BDD->query($sql)) {
        echo json_encode(["resp" => true, "mensaje" => "Inscripción eliminada correctamente."]);
        exit;
    } else {
        echo json_encode(["resp" => false, "mensaje" => "Error al eliminar la inscripción."]);
        exit;
    }
break;


case "eliminar_inscripciones_curso":
    // 🔹 Verificar si se enviaron los parámetros
    if (!isset($_POST['IdCurso']) || empty($_POST['IdCurso']) || 
        !isset($_POST['Gestion']) || empty($_POST['Gestion'])) {
        echo json_encode([
            "resp" => false,
            "msg"  => "No se recibieron los datos necesarios."
        ]);
        exit;
    }

    $idCurso = intval($_POST['IdCurso']);
    $gestion = intval($_POST['Gestion']);

    // 🔹 Verificar si hay inscripciones para ese curso y gestión
    $verificar = $BDD->query("SELECT COUNT(*) as total FROM inscripcion WHERE IdCurso = $idCurso AND Gestion = '$gestion'");
    $row = $verificar->fetch_assoc();

    if ($row['total'] == 0) {
        echo json_encode([
            "resp" => false,
            "msg"  => "No hay inscripciones para eliminar en este curso y gestión."
        ]);
        exit;
    }

    // 🔹 Eliminar todas las inscripciones del curso en esa gestión
    $sql = "DELETE FROM inscripcion WHERE IdCurso = $idCurso AND Gestion = '$gestion'";
    if ($BDD->query($sql)) {
        echo json_encode([
            "resp"  => true,
            "msg"   => "Todas las inscripciones del curso fueron eliminadas correctamente.",
            "total" => $row['total']
        ]);
        exit;
    } else {
        echo json_encode([
            "resp" => false,
            "msg"  => "Error al eliminar las inscripciones del curso."
        ]);
        exit;
    }
break;


case "mostrar_inscripciones_fecha":
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    // 🔹 Tomar la fecha enviada desde el cliente
 $fecha = isset($data['fecha']) ? $BDD->real_escape_string($data['fecha']) : '';


    $response = ["resp" => false, "msg" => "Fecha inválida"];

    if (!empty($fecha)) {
        // 🔹 Consulta: unir inscripcion con estudiante y curso
        $sql = "
            SELECT 
                CONCAT(est.Nombre, ' ', est.Apellido) AS Estudiante,
                est.CI,
                c.Nombre AS Curso,
                ins.Gestion,
                ins.FechReg AS Fecha,
                'Inscrito' AS Estado
            FROM inscripcion AS ins
            INNER JOIN estudiante AS est ON ins.IdEst = est.IdEst
            LEFT JOIN curso AS c ON ins.IdCurso = c.IdCurso
            WHERE ins.FechReg = '$fecha'
            ORDER BY est.Apellido ASC, est.Nombre ASC
        ";

        $res = $BDD->query($sql);

        if ($res && $res->num_rows > 0) {
            $inscripciones = [];
            while ($row = $res->fetch_assoc()) {
                $inscripciones[] = $row;
            }
            $response = ["resp" => true, "inscripciones" => $inscripciones];
        } else {
            $response = ["resp" => false, "msg" => "No se encontraron inscripciones para esa fecha"];
        }
    }

    echo json_encode($response);
    exit;
break;


case "mostrar_estudiantes_fecha":
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    // 🔹 Tomar la fecha enviada desde el cliente
    $fecha = isset($data['fecha']) ? $BDD->real_escape_string($data['fecha']) : '';

    $response = ["resp" => false, "msg" => "Fecha inválida"];

    if (!empty($fecha)) {
        // 🔹 Consulta: seleccionar estudiantes según la fecha de registro
        $sql = "
            SELECT 
                IdEst,
                CONCAT(Nombre, ' ', Apellido) AS Estudiante,
                Cargo,
                CI,
                Direccion,
                Celular,
                Celfam,
                Correo,
                Fech_Nac AS FechaNacimiento,
                Fech_Reg AS FechaRegistro,
                Genero,
                Foto
            FROM estudiante
            WHERE Fech_Reg = '$fecha'
            ORDER BY Apellido ASC, Nombre ASC
        ";

        $res = $BDD->query($sql);

        if ($res && $res->num_rows > 0) {
            $estudiantes = [];
            while ($row = $res->fetch_assoc()) {
                $estudiantes[] = $row;
            }
            $response = ["resp" => true, "estudiantes" => $estudiantes];
        } else {
            $response = ["resp" => false, "msg" => "No se encontraron estudiantes registrados en esa fecha"];
        }
    }

    echo json_encode($response);
    exit;
break;


case "mostrar_estudiante_credencial":

    $idEst = isset($_POST['IdEst']) ? intval($_POST['IdEst']) : 0;
    $idIns = isset($_POST['IdInscripcion']) ? intval($_POST['IdInscripcion']) : 0;

    if ($idEst <= 0 && $idIns <= 0) {
        echo json_encode(["resp" => false, "msg" => "Faltan parámetros"]);
        exit;
    }

    // ============================
    // Construcción dinámica
    // ============================
    if ($idIns > 0) {
        $filtro = "ins.IdInscripcion = $idIns";
    } else {
        $filtro = "est.IdEst = $idEst";
    }

    // ============================
    // CONSULTA COMPLETA
    // ============================
    $sql = "
        SELECT 
            est.IdEst,
            est.Nombre,
            est.Apellido,
            est.CI,
            est.Direccion,
            est.Celular,
            est.Celfam,
            est.Correo,
            est.Genero,
            est.Foto,
            est.Fech_Nac AS FechaNacimiento,
            est.Fech_Reg AS FechaRegistro,

            ins.IdInscripcion,
            ins.Gestion,
            ins.FechReg AS FechaInscripcion,

            c.IdCurso,
            c.Nombre AS Curso

        FROM estudiante est
        LEFT JOIN inscripcion ins ON ins.IdEst = est.IdEst
        LEFT JOIN curso c ON c.IdCurso = ins.IdCurso
        WHERE $filtro
        ORDER BY ins.Gestion DESC
        LIMIT 1
    ";

    $res = $BDD->query($sql);

    if ($res && $res->num_rows > 0) {
        $fila = $res->fetch_assoc();
        echo json_encode(["resp" => true, "estudiante" => $fila]);
    } else {
        echo json_encode(["resp" => false, "msg" => "No se encontró información"]);
    }

    exit;
break;

case "gestiones_estudiante":
    header('Content-Type: application/json; charset=utf-8');
    ob_clean();

    $ci = isset($_POST['CI']) ? trim($_POST['CI']) : '';
    $idEst = isset($_POST['IdEst']) ? intval($_POST['IdEst']) : 0;

    if (empty($ci) || $idEst <= 0) {
        echo json_encode([
            "resp" => false,
            "msg" => "CI o IdEst inválidos."
        ]);
        exit;
    }

    $anioActual = (int)date("Y");
    $gestiones = [];
    $cursosPorGestion = [];

    // 🔹 Obtener gestiones
    $sqlGestiones = "
        SELECT DISTINCT i.Gestion
        FROM inscripcion i
        INNER JOIN estudiante e ON i.IdEst = e.IdEst
        WHERE e.CI = '".$BDD->real_escape_string($ci)."'
          AND e.IdEst = ".$idEst."
        ORDER BY i.Gestion DESC
    ";

    $resGest = $BDD->query($sqlGestiones);

    if ($resGest && $resGest->num_rows > 0) {
        while ($row = $resGest->fetch_assoc()) {
            $gestiones[] = (int)$row["Gestion"];
        }

        // 🔹 Obtener curso (DESCRIPCIÓN) por gestión
        $sqlCursos = "
            SELECT i.Gestion, c.Descripcion
            FROM inscripcion i
            INNER JOIN estudiante e ON i.IdEst = e.IdEst
            INNER JOIN curso c ON i.IdCurso = c.IdCurso
            WHERE e.CI = '".$BDD->real_escape_string($ci)."'
              AND e.IdEst = ".$idEst."
        ";

        $resCursos = $BDD->query($sqlCursos);

        if ($resCursos) {
            while ($row = $resCursos->fetch_assoc()) {
                $cursosPorGestion[(string)$row["Gestion"]] = $row["Descripcion"];
            }
        }

        // 🔹 Determinar gestión activa
        if (in_array($anioActual, $gestiones)) {
            $gestionActiva = $anioActual;
        } else {
            $gestionActiva = null;
            foreach ($gestiones as $g) {
                if ($g <= $anioActual) {
                    $gestionActiva = $g;
                    break;
                }
            }
            if ($gestionActiva === null) {
                $gestionActiva = min($gestiones);
            }
        }

        echo json_encode([
            "resp" => true,
            "gestiones" => $gestiones,
            "gestion_activa" => (string)$gestionActiva,
            "cursos_por_gestion" => $cursosPorGestion
        ], JSON_UNESCAPED_UNICODE);

    } else {
        echo json_encode([
            "resp" => false,
            "msg" => "No se encontraron gestiones."
        ]);
    }

    ob_end_flush();
    exit;
break;



case "gestiones":
    header('Content-Type: application/json; charset=utf-8');
    ob_clean();

    $gestiones = [];
    $sql = "SELECT DISTINCT Gestion FROM inscripcion ORDER BY Gestion DESC";
    $res = $BDD->query($sql);

    if ($res && $res->num_rows > 0) {
        while ($row = $res->fetch_assoc()) {
            $gestiones[] = (string)$row["Gestion"];
        }
        $ultimaGestion = $gestiones[0] ?? null;
        echo json_encode([
            "resp" => true,
            "gestiones" => $gestiones,
            "ultima" => $ultimaGestion
        ], JSON_UNESCAPED_UNICODE);
    } else {
        echo json_encode(["resp" => false, "msg" => "No se encontraron gestiones"]);
    }

    ob_end_flush();
    exit; // ⬅️ IMPORTANTE: detiene el script
break;

case "gestiones_inscripcion":
    header('Content-Type: application/json; charset=utf-8');
    ob_clean();

    $gestiones = [];

    $anioActual = (int)date("Y");

    // 6 años anteriores
    for ($i = 1; $i <= 6; $i++) {
        $gestiones[] = (string)($anioActual - $i);
    }

    // Año actual
    $gestiones[] = (string)$anioActual;

    // Años futuros
    $gestiones[] = (string)($anioActual + 1);
    $gestiones[] = (string)($anioActual + 2);

    // Orden descendente (igual que la API original)
    rsort($gestiones, SORT_NUMERIC);

    echo json_encode([
        "resp" => true,
        "gestiones" => $gestiones,
        "ultima" => (string)$anioActual
    ], JSON_UNESCAPED_UNICODE);

    ob_end_flush();
    exit; // ⬅️ IMPORTANTE
break;





case "mostrar_inscripcion_detalle":
    header('Content-Type: application/json');

    $ci = isset($_POST['CI']) ? trim($_POST['CI']) : '';
$gestion = isset($_POST['Gestion']) ? trim($_POST['Gestion']) : '';


if (empty($ci) || empty($gestion)) {
    echo json_encode([
        "resp" => false,
        "msg" => "CI o Gestión no enviados."
    ]);
    exit;
}

    if (empty($ci)) {
        echo json_encode([
            "resp" => false,
            "msg" => "El número de C.I. no fue enviado o es inválido."
        ]);
        exit;
    }

    // 🔹 Consulta principal del estudiante + inscripción
$sql = "
    SELECT 
        e.IdEst,
        e.Nombre,
        e.Apellido,
        e.CI,
        e.Correo,
        e.Cargo,
        e.Celfam,
        e.Celular,
        e.Direccion,
        e.Fech_Nac,
        e.Fech_Reg AS FechaRegistro,
        CONCAT('api/fotosperfil/', e.Foto) AS Foto,
        e.Genero,
        i.IdInscripcion,
        i.Gestion,
        i.FechReg AS FechaInscripcion,
        c.IdCurso,
        c.Descripcion AS CursoDescripcion
    FROM inscripcion i
    INNER JOIN estudiante e ON i.IdEst = e.IdEst
    INNER JOIN curso c ON i.IdCurso = c.IdCurso
    WHERE e.CI = '".$BDD->real_escape_string($ci)."'
      AND i.Gestion = '".$BDD->real_escape_string($gestion)."'
    LIMIT 1
";



    $res = $BDD->query($sql);

    if ($res && $res->num_rows > 0) {
        $estudiante = $res->fetch_assoc();

        // 🔹 Obtener materias del curso del estudiante
  // 🔹 Obtener materias + profesor asignado
$idCurso = $estudiante['IdCurso'];

$sqlMaterias = "
    SELECT 
        m.IdMateria,
        m.Descripcion AS Materia,
        mmc.IdProfesor,
        CONCAT(p.Nombre, ' ', p.Apellido) AS Profesor
    FROM maestro_materia_curso mmc
    INNER JOIN materias m ON mmc.IdMateria = m.IdMateria
    LEFT JOIN profesor p ON mmc.IdProfesor = p.IdProfesor
    WHERE mmc.IdCurso = '".$BDD->real_escape_string($idCurso)."'
    ORDER BY m.Descripcion ASC
";

$resMaterias = $BDD->query($sqlMaterias);
$materias = [];
while ($row = $resMaterias->fetch_assoc()) {
    $materias[] = $row;
}

$estudiante['Materias'] = $materias;


        echo json_encode([
            "resp" => true,
            "estudiante" => $estudiante
        ]);
        exit;
    } else {
        echo json_encode([
            "resp" => false,
            "msg" => "No se encontró ninguna inscripción para el estudiante seleccionado."
        ]);
        exit;
    }
    break;




}
echo json_encode($data);
exit;
?>