
function cargarestudiante(){
let TK=`


<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Librerías base -->
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>


    <section class="d-flex">
      <!-- Menú a la izquierda -->
      <div class="bg-info text-white p-3 shadow menu-lateral d-none d-lg-block" style="height: 100vh;">
        <ul class="list-unstyled">
      
         <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="control.html">
                <img src="api/res/es.png" alt="Maestro">
                <span>Cuenta</span>
            </a>
          </li>
  <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" onclick="notasestudiante()">
                <img src="api/res/notas.png" alt="Notas">
                <span>Notas</span>
            </a>
          </li>


  <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" onclick="asistenciageneralestudiante()">
                <img src="api/res/qr.png" alt="Asistencia">
                <span>Entradas Salidas</span>
            </a>
          </li>

          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" onclick="asistenciaestudianteunico()">
                <img src="api/res/asistencia.png" alt="Asistencia">
                <span>Asistencia</span>
            </a>
          </li>



          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="kardexestudiante()">
               <img src="api/res/kardex.png" alt="Kardex">
               <span>Kardex</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="comunicadosestudiante()">
                <img src="api/res/comu.png" alt="Comunicados">
                <span>Comunicados</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="inicio.html">
                <img src="api/res/cerrar.png" alt="Cerrar">
                <span>Cerrar</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Contenido principal (NO SE MUEVE) -->
      <div class="contenido flex-grow-1 p-3">
      
        <!-- Navbar superior -->
        <section class="bg-white shadow p-3 navbar-superior">
          <div class="d-flex justify-content-end align-items-center">
            <img src="api/res/est.png" alt="Maestro" style="width: 30px; height: 30px; margin-right: 10px;">
<div class="info-estudiante">
  <span id="nombrescompletos">Cargando..</span>
  <span class="separador">|</span>
  <span id="curso"></span>
</div>


    <button class="navbar-toggler d-lg-none border-0 bg-info rounded-circle p-2"
        data-bs-toggle="offcanvas"
        data-bs-target="#menuMovil">
  ☰ 
</button>
          </div>

  
        </section>






  <div id="contenido-maestro ">
  <div class="container-fluid">
  <div class="row">
    <!-- Columna izquierda: Información -->
<div class="col-lg-8" id="contenido-maestro">
  <br><br>
  
  <!-- Título centrado -->
  <div class="text-center mb-4">
    <h2 class="mt-3 titu display-5">Bienvenido</h2>
  </div>

  <!-- Foto y cards de nombre/apellido en fila -->
  <div class="row align-items-start ">
    <!-- Foto perfil -->
    <div class="col-md-2">
      <img id="fotoPerfil" src="api/res/perfilM1.jpg" alt="Foto de perfil" class="shadow perfil-img mb-3" >
    </div>
  <div class="col-md-4 ">
      <div class="card shadow h-100 mb-3">
            <div class="card-body">
              <h6 class="text-muted"><i class="bi bi-person"></i> Nombres:</h6>
              <h5 id="nombre1">Cargando...</h5>
            </div>
          </div>
      <div class="card shadow h-100 mb-3">
            <div class="card-body">
              <h6 class="text-muted"><i class="bi bi-person"></i> Apellido:</h6>
              <h5 id="apellidos">Cargando...</h5>
            </div>
          </div>
    </div>



    <!-- Cards Nombre y Apellido apilados -->
    <div class="col-md-6">
      <div class="row">
        <div class="col-12 mb-3">
          <div class="card shadow h-100">
            <div class="card-body">
              <h6 class="text-muted"><i class="bi bi-person"></i> Cargo:</h6>
              <h5 id="cargo">Cargando...</h5>
            </div>
          </div>
        </div>

        <div class="col-12 mb-3">
          <div class="card shadow h-100">
            <div class="card-body">
              <h6 class="text-muted"><i class="bi bi-person-badge"></i> Carnet de Identidad:</h6>
              <h5 id="ci">Cargando...</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Resto de cards en filas como antes -->
  <div class="row">
   

    <!-- Cargo -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-briefcase"></i> Correo Electronico:</h6>
          <h5 id="correo">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Género -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-gender-ambiguous"></i> Género:</h6>
          <h5 id="genero">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Celular Personal -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-phone"></i> Celular Personal:</h6>
          <h5 id="celular">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Celular Familiar -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-telephone"></i> Celular de un Familiar:</h6>
          <h5 id="celfam">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Fecha de Nacimiento -->
    <div class="col-md-3 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-calendar-heart"></i> Fecha de Nacimiento:</h6>
          <h5 id="fechn">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Fecha de Registro -->
    <div class="col-md-3 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-calendar-check"></i> Fecha de Registro:</h6>
          <h5 id="fechr">Cargando...</h5>
        </div>
      </div>
    </div>
<!--Curso-->
       <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-calendar-check"></i> Curso actual:</h6>
          <h5 id="curso1">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Dirección -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-geo-alt"></i> Dirección:</h6>
          <h5 id="direccion">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Materias -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
         <h6 class="text-muted"><i class="bi bi-journal-text"></i> Materias:</h6>

<div id="materias" class="materias-grid">
  <div class="list-group-item">Cargando materias...</div>
</div>

        </div>
      </div>
    </div>



<button class="btn btn-info" onclick="generarCredencialEstudiante()">Generar Credencial</button>

  </div>
</div>


    <!-- Columna derecha: Imagen -->
    <div class="col-lg-4 d-flex align-items-center justify-content-center imagen-s">
      <img src="api/res/211.png" class="img-fluid rounded " alt="Imagen Estudiante" style="max-height: 500px;">
    </div>
  </div>
</div>



   </section>




<!-- MENÚ MÓVIL -->
<div class="offcanvas offcanvas-start glassy-blue rounded-end-5 d-lg-none"
     tabindex="-1"
     id="menuMovil">

  <!-- HEADER -->
  <div class="offcanvas-header flex-column text-center border-bottom border-info-subtle position-relative">
    <h5 class="offcanvas-title-modern mb-1">Menú del Estudiante</h5>
    <p class="small text-light opacity-75 mb-2">Accesos rápidos</p>

    <button type="button"
            class="btn-close btn-close-white position-absolute end-0 me-3 mt-2"
            data-bs-dismiss="offcanvas">
    </button>
  </div>

  <!-- BODY -->
  <div class="offcanvas-body d-flex flex-column justify-content-between">

    <!-- LINKS -->
    <ul class="navbar-nav fs-5">
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           href="control.html">
          <i class="bi bi-person-circle"></i>
          <span>Cuenta</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="notasestudiante(); bootstrap.Offcanvas.getInstance(menuMovil).hide();" href="#" data-bs-dismiss="offcanvas"
>
          <i class="bi bi-journal-text"></i>
          <span>Notas</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="asistenciaestudianteunico(); bootstrap.Offcanvas.getInstance(menuMovil).hide();" data-bs-dismiss="offcanvas">
          <i class="bi bi-calendar-check-fill"></i>
          <span>Asistencia</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="asistenciageneralestudiante(); bootstrap.Offcanvas.getInstance(menuMovil).hide();" data-bs-dismiss="offcanvas">
          <i class="bi bi-calendar-check-fill"></i>
          <span>Entradas Salidas</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="kardexestudiante();" data-bs-dismiss="offcanvas">
          <i class="bi bi-archive-fill"></i>
          <span>Kardex</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="comunicadosestudiante()" data-bs-dismiss="offcanvas">
          <i class="bi bi-megaphone-fill"></i>
          <span>Comunicados</span>
        </a>
      </li>

      <li class="nav-item mt-3 pt-3 border-top border-info-subtle">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 text-danger"
           href="inicio.html">
          <i class="bi bi-box-arrow-right"></i>
          <span>Cerrar sesión</span>
        </a>
      </li>
    </ul>

    <!-- FOOTER -->
    <div class="offcanvas-footer text-center mt-4">
      <img src="api/res/logo1.png"
           alt="Logo"
           class="offcanvas-logo mb-2" style="width:7rem">
      <h6 class="text-info fw-semibold mb-1">Unidad Educativa</h6>
      <p class="small text-secondary mb-0">Walter Alpire Durán</p>
    </div>

  </div>
</div>


<style>
/* OFFCANVAS GLASS */
.glassy-blue {
  background: linear-gradient(135deg, rgba(13,110,253,0.35), rgba(0,0,0,0.65));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-right: 1px solid rgba(255,255,255,0.15);
}

/* TÍTULO */
.offcanvas-title-modern {
  font-weight: 700;
  letter-spacing: 0.5px;
}

/* LINKS */
.off-link2 {
  padding: 0.75rem 1rem;
  border-radius: 14px;
  color: #fff;
  transition: all 0.3s ease;
}

/* ICONOS */
.off-link2 i {
  background: rgba(255,255,255,0.15);
  padding: 10px;
  border-radius: 50%;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

/* HOVER */
.off-link2:hover {
  background: rgba(255,255,255,0.15);
  transform: translateX(6px);
}

.off-link2:hover i {
  background: rgba(13,110,253,0.8);
}

/* LINK ACTIVO */
.off-link2.active {
  background: rgba(13,110,253,0.9);
  box-shadow: 0 0 12px rgba(13,110,253,0.6);
}

/* CERRAR SESIÓN */
.off-link2.text-danger:hover {
  background: rgba(220,53,69,0.15);
}

/* FOOTER */
.offcanvas-footer {
  opacity: 0.9;
}

.offcanvas-logo {
  filter: drop-shadow(0 0 6px rgba(255,255,255,0.3));
}


@media (max-width: 767px) {
  #fotoPerfil {
    display: block;
    margin-left: auto;
    margin-right: auto;
  }
}


@media (max-width: 991px) {
  .navbar-superior .d-flex {
    justify-content: center !important;
    gap: 10px;

  }
}

.info-estudiante {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
}


@media (max-width: 991px) {
  .info-estudiante {
    background: #e9ecef;
    padding: 6px 12px;
    border-radius: 999px; /* forma de etiqueta */
    font-size: 0.9rem;
    gap: 6px;
    white-space: nowrap;

    display: flex;
    align-items: center;
    justify-content: center;
  }
}


.materias-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* dos columnas */
  gap: 0; /* sin espacio entre celdas */
  border: 1px solid #dee2e6; 
  border-radius: 8px;
  overflow: hidden;
}

.materias-grid .list-group-item {
  border: none; 
  border-bottom: 1px solid #dee2e6;
  padding: 8px 12px;
  background: #fff;
  transition: background 0.2s;
}

/* Estilo hover tipo list-group */
.materias-grid .list-group-item:hover {
  background: #f1f1f1;
}

/* Quitar la línea inferior al último ítem */
.materias-grid .list-group-item:last-child {
  border-bottom: none;
}



  .menu-izquierdo-celeste {
  position: relative;
  z-index: 9999; /* asegura que esté al frente de todo */
}

.titu {
  color: #007bff;
  animation: fadeInDown 1s ease forwards;
  letter-spacing: 4px; /* Ajusta este valor a tu gusto */
}

.perfil-img {
  width: 100%;
  max-width: 200px;
  height:13rem;

  border-radius: 10%;
 object-fit: cover;
  box-shadow: 0 5px 15px rgba(0, 191, 255, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  display: inline-block; /* para que el margin auto funcione si necesitas */

}

.perfil-img:hover {

  transform: translateY(-5px);
  /* Sombra celeste para el resaltado */
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.6);
  /* Opcional: un pequeño brillo */
  filter: drop-shadow(0 0 6px rgba(0, 123, 255, 0.7));
}



.card {
  border-radius: 15px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  /* Opcional: sombra sutil inicial */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card:hover {
  transform: translateY(-5px);
  /* Sombra celeste para el resaltado */
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.6);
  /* Opcional: un pequeño brillo */
  filter: drop-shadow(0 0 6px rgba(0, 123, 255, 0.7));
}


.titulo-bienvenida {
  font-weight: bold;
  color: #333;
}






  

</style>

`;

document.querySelectorAll(".off-link2").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".off-link2").forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

    document.getElementById('C1').innerHTML = TK;




    // Si también deseas mostrar otros datos, como el cargo, puedes hacerlo así:
    let userCargo = localStorage.getItem('user_cargo'); // "Maestro"







    if (userCargo) {
        document.getElementById('cargo').innerText = userCargo;



    } 
    else {
        document.getElementById('cargo').innerText = "No disponible";

       // document.getElementById('materiasz').innerText = userMateria;


    }

    let userID = localStorage.getItem('IdEst'); //estudiante IdEst





let userCI = localStorage.getItem('user_ci');
if (userCI) {
    document.getElementById('ci').innerText = userCI;
} else {
    document.getElementById('ci').innerText = "CI no disponible";
}


if (userID && userCI) {
    obtenerDatosEstudiante(userID, userCI);
} else {
    console.error("No hay ID o CI del estudiante en localStorage");
}


if (userID) {
   fetch("api/materias_cursadas_estudiante", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ IdEst: userID }) // ⚡ aquí estaba el error
    })


    .then(response => response.json())
    .then(data => {
        let materiasList = document.getElementById('materias');
        materiasList.innerHTML = '';

        // Mostrar curso si está disponible
        if (data.resp && data.curso) {
            document.getElementById('curso').innerText = ` ${data.curso}`;
            document.getElementById('curso1').innerText = ` ${data.curso}`;

        }

        if (data.resp && data.materias && data.materias.length > 0) {
            data.materias.forEach(materia => {
                let li = document.createElement('li');
                li.classList.add('list-group-item');
                li.innerText = materia;
                materiasList.appendChild(li);
            });
        } else {
            materiasList.innerHTML = '<li class="list-group-item">No tienes materias asignadas.</li>';
        }
    })
    .catch(error => {
        console.error("Error al obtener las materias:", error);
        document.getElementById('materias').innerHTML = '<li class="list-group-item">Error al cargar las materias.</li>';
    });

} else {
    document.getElementById('materias').innerHTML = '<li class="list-group-item">ID de estudiante no disponible.</li>';
}



async function obtenerDatosEstudiante(userID, userCI) {
    fetch('api/mostrar_estudiantes_unico', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ IdEst: userID, ci: userCI })
    })
    .then(res => res.json())
    .then(data => {
        if (!data.resp) return console.error(data.msg);

        const estudiante = data.estudiante;

        // Llenar info textual
        document.getElementById('nombre1').innerText = estudiante.Nombre;
        document.getElementById('apellidos').innerText = estudiante.Apellido;
        document.getElementById('nombrescompletos').innerText = estudiante.Nombre + ' ' + estudiante.Apellido;
        document.getElementById('correo').innerText = estudiante.Correo;
        document.getElementById('genero').innerText = estudiante.Genero;
        document.getElementById('celular').innerText = estudiante.Celular;
        document.getElementById('celfam').innerText = estudiante.Celfam;
        document.getElementById('fechn').innerText = estudiante.Fech_Nac;
        document.getElementById('fechr').innerText = estudiante.Fech_Reg;
        document.getElementById('direccion').innerText = estudiante.Direccion;

// Carpeta donde están tus fotos de perfil
const carpetaFotos = "api/api/fotosperfil/";

// Foto por defecto según género
let fotoPorDefecto = "api/res/perfilM1.jpg"; // Masculino por defecto
if (estudiante.Genero && estudiante.Genero.toLowerCase() === "femenino") {
    fotoPorDefecto = "api/res/perfilF1.jpg";
}

// Asignar la foto al div
document.getElementById('fotoPerfil').src = estudiante.Foto 
    ? carpetaFotos + estudiante.Foto + "?t=" + new Date().getTime()
    : fotoPorDefecto;

        // Materias
        cargarMateriasEstudiante(userID);

    })
    .catch(err => console.error("Error al obtener datos del estudiante:", err));
}







}


// Nueva función para mostrar la tabla de notas
function notasestudiante() {



    let userCI = localStorage.getItem('user_ci');
    let userID = localStorage.getItem('IdEst'); //estudiante IdEst

    let tablaNotas = `
 
      <br><br>

<div class="mt-4 container-fluid">

  <h4 class="mb-4 titu text-center">Notas de Estudiante</h4>

  <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 px-2">

<div class="d-flex gap-2 flex-wrap">

  <select id="selectGestion"
          class="form-select rounded-3 select-desactivado select-responsive">
    <option selected>Gestión</option>
  </select>

  <select id="selectMateria"
          class="form-select rounded-3 select-desactivado select-responsive">
    <option selected>Materia</option>
  </select>


</div>

  </div>

  <br>

  <!-- 🔥 TABLA A ANCHO COMPLETO -->
  <div class="table-responsive px-1 px-md-3">
    <table class="table table-bordered text-center tabla-notas w-100">
      <thead class="thead-dark" id="tabla-head"></thead>
      <tbody id="tabla-estudiantes-body">
        <tr><td colspan="99">Cargando estudiantes...</td></tr>
      </tbody>
    </table>
  </div>

  <br>

  <div class="d-flex justify-content-between align-items-center px-2">
    <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2"
            onclick="imprimirNotasPDF();">
      <img src="api/res/imprimir.png" style="width:24px">
      Imprimir
    </button>

    <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2"
            onclick="insertarNotasTablaSwal()">
      <img src="api/res/guardar.png" style="height:24px">
      Registrar
    </button>
  </div>

</div>


      <style>
        .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2rem; }
        .table thead th { background-color:#198754; color:white; vertical-align:middle; }
        .btn-animado {
          transition: all .3s ease-in-out; border-radius:12px; padding:6px 18px;
          box-shadow: 0 5px 15px rgba(0,123,255,.2); letter-spacing:.5px; border:none; font-size:14px; position:relative; overflow:hidden;
        }
        .btn-animado:hover { transform:scale(1.06); box-shadow: 0 8px 20px rgba(0,123,255,.35); background:linear-gradient(135deg,#0056b3,#1e90ff); cursor:pointer; }
        .btn-animado::after { content:''; position:absolute; top:0; left:-75%; width:50%; height:100%; background:rgba(255,255,255,.2); transform:skewX(-20deg); transition:left .4s; }
        .btn-animado:hover::after { left:130%; }
        .select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }

        .imagen-s {
          position: relative;
          top: 175px;
        }
        @media (max-width: 1000px) { .imagen-s { top: 10px; } }
        @media (max-width: 768px) { .imagen-s { top: 0px; } }
.select-responsive {
    width: 150px; /* Desktop */
}

@media (max-width: 500px) {
    .select-responsive {
        width: 120px; /* Mobile */
    }
}




.tabla-notas {
    max-width: 98vw;
}

.table-responsive {
    margin-left: -40px;
    margin-right: -40px;
}

.tabla-notas {


}

.nota-baja {
    color: red;
    background-color: #ffe5e5;
    box-shadow: inset 0 0 6px rgba(179,0,0,.6);
    border-radius: 6px;
}

.promedio-final {
    font-size: 1.1rem;
}



      </style>



    `;

    // Mostrar tabla en el contenedor
    // Mostrar tabla en el contenedor
document.getElementById('contenido-maestro').innerHTML = tablaNotas;

// Ocultar imagen si existe
setTimeout(() => {
  
    cargarGestionesEstudiante();

}, 200);


window.addEventListener("resize", () => {
    const gestion = document.getElementById("selectGestion")?.value;
    if (gestion) cargarnotasEstudiante(gestion);
});

cargarnotasEstudiante(gestionSeleccionada);
cargarMateriasEstudiante(gestionSeleccionada);

}



function cargarGestionesEstudiante() {
    const ci = localStorage.getItem("user_ci");
    const idEst = localStorage.getItem("IdEst");

    if (!ci || !idEst) return;

    const params = new URLSearchParams({
        accion: "gestiones_estudiante",
        CI: ci,
        IdEst: idEst
    });

    fetch("api/gestiones_estudiante", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params
    })
    .then(res => res.json())
    .then(data => {
        const select = document.getElementById("selectGestion");
        select.innerHTML = "";

        if (!data.resp || !data.gestiones?.length) {
            select.innerHTML = `<option>No hay gestiones</option>`;
            return;
        }

        const anioActual = String(new Date().getFullYear());
        const gestionSeleccionada = data.gestiones.includes(Number(anioActual))
            ? anioActual
            : String(data.gestiones[0]);

        data.gestiones.forEach(g => {
            const curso = data.cursos_por_gestion?.[g] || "Sin curso";

            const option = document.createElement("option");
            option.value = g;
            option.textContent = `${g} (${curso})`;

            if (String(g) === gestionSeleccionada) {
                option.selected = true;
            }

            select.appendChild(option);
        });

        // ✅ CARGAS INICIALES (sin cambiar tu lógica)
        cargarnotasEstudiante(gestionSeleccionada);
        cargarMateriasEstudiante(gestionSeleccionada);

        select.addEventListener("change", () => {
            const gestion = select.value;
            cargarnotasEstudiante(gestion);
            cargarMateriasEstudiante(gestion);
        });
    });
}





function cargarMateriasEstudiante(gestion) {
    const idEst = localStorage.getItem("IdEst");
    if (!idEst || !gestion) return;

    const params = new URLSearchParams({
        accion: "materias_estudiante",
        IdEst: idEst,
        gestion: gestion
    });

    fetch("api/materias_estudiante", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params
    })
    .then(res => res.json())
    .then(data => {
        const select = document.getElementById("selectMateria");
        select.innerHTML = `<option value="">Todas las materias</option>`;

        if (!data.resp || !data.materias) return;

        data.materias.forEach(m => {
            select.innerHTML += `
                <option value="${m.IdMateria}">
                    ${m.Nombre}
                </option>
            `;
        });

        // 👇 evento cambio de materia
        select.onchange = () => {
            cargarnotasEstudiante(gestion, select.value);
        };
    });
}


function cargarnotasEstudiante(gestion, idMateria = "") {
    const ci = localStorage.getItem("user_ci");
    const idEst = localStorage.getItem("IdEst");

    if (!ci || !idEst || !gestion) return;

    const params = new URLSearchParams({
        accion: "mostrar_notas_estudiante_est",
        CI: ci,
        IdEst: idEst,
        gestion: gestion,
        IdMateria: idMateria // 👈 NUEVO
    });

    fetch("api/mostrar_notas_estudiante_est", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params
    })
    .then(res => res.json())
    .then(data => {
        const thead = document.getElementById("tabla-head");
        const tbody = document.getElementById("tabla-estudiantes-body");
        tbody.innerHTML = "";

        if (!data.resp || !data.notas?.length) {
            thead.innerHTML = "";
            tbody.innerHTML = `
                <tr><td colspan="5" class="text-center">
                    No tienes notas registradas
                </td></tr>`;
            return;
        }

        const esMovil = window.innerWidth <= 500;

        thead.innerHTML = `
            <tr>
                <th>Materia</th>
                <th>${esMovil ? "T1" : "Trimestre 1"}</th>
                <th>${esMovil ? "T2" : "Trimestre 2"}</th>
                <th>${esMovil ? "T3" : "Trimestre 3"}</th>
                <th>${esMovil ? "Final" : "Promedio Final"}</th>
            </tr>
        `;

        const estiloNota = n => n !== null && n < 51 ? "style='color:red'" : "";

        data.notas.forEach(n => {
            tbody.insertAdjacentHTML("beforeend", `
                <tr>
                    <td>${n.MateriaDescripcion}</td>
                    <td ${estiloNota(n.Trimestre1)}>${n.Trimestre1 ?? "-"}</td>
                    <td ${estiloNota(n.Trimestre2)}>${n.Trimestre2 ?? "-"}</td>
                    <td ${estiloNota(n.Trimestre3)}>${n.Trimestre3 ?? "-"}</td>
                    <td ${estiloNota(n.PromedioFinal)}>${n.PromedioFinal ?? "-"}</td>
                </tr>
            `);
        });
    });
}


function esPantallaPequena() {
    return window.innerWidth <= 500;
}













// Nueva función para mostrar la tabla de notas
function asistenciaestudianteunico() {


    let userCI = localStorage.getItem('user_ci');
    let userID = localStorage.getItem('IdEst'); //estudiante IdEst

    let tablaAsistenciaest = `
       <br><br>
      <div class=" mt-4 container-fluid">
        <br></br>

        <h4 class="mb-4 titu text-center">Asistencia del Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
<div class="d-flex gap-2 flex-nowrap selects-asistencia">



<select id="selectMateriaAsistencia" class="form-select rounded-3 select-desactivado select-asistencia">
  <option selected>Materia</option>
</select>



<select id="selectMesesEstudiante" class="select-asistencia form-select select-desactivado">
  <option value="" disabled selected>Mes</option>
  <option value="0">Enero</option>
  <option value="1">Febrero</option>
  <option value="2">Marzo</option>
  <option value="3">Abril</option>
  <option value="4">Mayo</option>
  <option value="5">Junio</option>
  <option value="6">Julio</option>
  <option value="7">Agosto</option>
  <option value="8">Septiembre</option>
  <option value="9">Octubre</option>
  <option value="10">Noviembre</option>
  <option value="11">Diciembre</option>
</select>

 <select id="selectGestion"
          class=" select-asistencia form-select rounded-3 select-desactivado select-responsive">
    <option selected>Gestión</option>
  </select>

  </div>


</div>
<br></br>

<!-- 🔥 TABLA ASISTENCIA A ANCHO COMPLETO -->
<div class="table-responsive px-1 px-md-3">
  <table class="table table-bordered text-center tabla-notas w-100">
    
    <thead class="thead-dark" id="tabla-head">
      <!-- FILA 1: DÍAS -->
      <tr>
        <th class="fw-normal">L</th>
        <th class="fw-normal">M</th>
        <th class="fw-normal">M</th>
        <th class="fw-normal">J</th>
        <th class="fw-normal">V</th>
        <th class="fw-normal">S</th>
        <th class="fw-normal">D</th>
      </tr>

      <!-- FILA 2: FECHAS -->
  
    </thead>

    <tbody id="tabla-asistencia-estudiante">
      <tr>
        <td colspan="7">Cargando estudiantes...</td>
      </tr>
    </tbody>

  </table>



</div>

       <div class="text-center" id="asistencia-datos-est" style="font-size: 1.1rem;"></div> 
       

        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="imprimirPDFAsistencia()">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;" >
              Imprimir
            </button>
          </div>





        
      </div>
<center><div class="mt-4 grafico-container">
  <h6 class="text-center">📊 Estadísticas de Asistencia del Mes</h6>
  <canvas id="graficoAsistenciaMes" height="180"></canvas>
</div></center>

      <style>

      /* ============================= */
/* SELECTS ASISTENCIA RESPONSIVE */
/* ============================= */
/* ============================= */
/* SELECTS ASISTENCIA RESPONSIVE */
/* ============================= */

.selects-asistencia {

    padding-bottom: 5px;
}

.select-asistencia {
    width: 150px;
    min-width: 150px;
    text-align: center;
}

/* Tablets */
@media (max-width: 768px) {
    .selects-asistencia {
        width: 290px;
     
    }
}


      /* Celulares */
@media (max-width: 480px) {
    .select-asistencia {
        width: 60px;
        min-width: 100px;
     
    }
}

   .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2rem; }
        .table thead th { background-color:#198754; color:white; vertical-align:middle; }
        .btn-animado {
          transition: all .3s ease-in-out; border-radius:12px; padding:6px 18px;
          box-shadow: 0 5px 15px rgba(0,123,255,.2); letter-spacing:.5px; border:none; font-size:14px; position:relative; overflow:hidden;
        }
        .btn-animado:hover { transform:scale(1.06); box-shadow: 0 8px 20px rgba(0,123,255,.35); background:linear-gradient(135deg,#0056b3,#1e90ff); cursor:pointer; }
        .btn-animado::after { content:''; position:absolute; top:0; left:-75%; width:50%; height:100%; background:rgba(255,255,255,.2); transform:skewX(-20deg); transition:left .4s; }
        .btn-animado:hover::after { left:130%; }
        .select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }

        .imagen-s {
          position: relative;
          top: 175px;
        }
        @media (max-width: 1000px) { .imagen-s { top: 10px; } }
        @media (max-width: 768px) { .imagen-s { top: 0px; } }
.select-responsive {
    width: 150px; /* Desktop */
}

@media (max-width: 500px) {
    .select-responsive {
        width: 120px; /* Mobile */
    }
}




.tabla-notas {
    max-width: 98vw;
}



      @media (max-width: 500px) {
    .table-responsive {
     margin-left: -40px;
    margin-right: -40px;
    }
}


.tabla-notas {


}

.nota-baja {
    color: red;
    background-color: #ffe5e5;
    box-shadow: inset 0 0 6px rgba(179,0,0,.6);
    border-radius: 6px;
}

.promedio-final {
    font-size: 1.1rem;
}

.vertical-text {
    writing-mode: vertical-rl;   /* Texto en vertical */
    transform: rotate(180deg);   /* Dirección correcta (de abajo hacia arriba) */
    white-space: nowrap;         /* Evita saltos de línea */
    text-align: center;
    vertical-align: middle;
    font-size: 0.8rem;
    line-height: 1;
}

/* Días del mes seleccionado */
.dia-mes {
  background-color: #198754; /* Bootstrap success */
  color: white;
  font-weight: 600;
}

/* Días fuera del mes */
.dia-fuera {
  background-color: #e9ecef;
  color: #6c757d;
}


      .grafico-container {
  width: 100%;
  max-width: 500px;   /* puedes ajustar */
  height: 300px;      /* controla el alto */
  margin: auto;
}


      </style>

    `;

    // Insertar el HTML
document.getElementById('contenido-maestro').innerHTML = tablaAsistenciaest;

cargarMateriasAsistenciaEstudiante();
cargarGestionesEstudiante();

// ============================
// EVENTOS
// ============================

// Cambio de gestión
document.getElementById("selectGestion")
  ?.addEventListener("change", () => {
    const mes = parseInt(document.getElementById("selectMesesEstudiante")?.value);
    if (isNaN(mes)) return;

    generarCalendarioMesEstudiante(mes);
    actualizarAsistenciaMesActual();
  });

// ✅ Cambio de mes (AQUÍ ESTÁ LA CLAVE)
document.getElementById("selectMesesEstudiante")
  ?.addEventListener("change", (e) => {
    const mes = parseInt(e.target.value);
    if (isNaN(mes)) return;

    generarCalendarioMesEstudiante(mes);
    actualizarAsistenciaMesActual();
  });

// Cambio de materia
document.getElementById("selectMateriaAsistencia")
  ?.addEventListener("change", actualizarAsistenciaMesActual);


window.addEventListener("resize", () => {
    const gestion = document.getElementById("selectGestion")?.value;
 
});

// ============================
// Cargar materias al seleccionar curso
// ============================
function cargarMateriasAsistenciaEstudiante() {
  const idEst = localStorage.getItem("IdEst");

  if (!idEst) return;

  const params = new URLSearchParams({
    IdEst: idEst
  });

  fetch("api/mostrar_relaciones_estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params
  })
  .then(r => r.json())
  .then(data => {
    const selectMateria = document.getElementById("selectMateriaAsistencia");
    if (!selectMateria) return;

    selectMateria.innerHTML = `<option value="">Materia</option>`;

    if (data.resp && data.relaciones?.length > 0) {
      data.relaciones.forEach(rel => {
        const op = document.createElement("option");
        op.value = rel.IdMateria;
        op.textContent = `${rel.Materia} (${rel.Profesor})`;
        selectMateria.appendChild(op);
      });
    } else {
      const op = document.createElement("option");
      op.textContent = "No tienes materias asignadas";
      op.disabled = true;
      selectMateria.appendChild(op);
    }
  })
  .catch(err => console.error("Error cargando materias del estudiante:", err));
}


function cargarGestionesEstudiante() {
  const ci = localStorage.getItem("user_ci");
  const idEst = localStorage.getItem("IdEst");
  if (!ci || !idEst) return;

  const params = new URLSearchParams({
    accion: "gestiones_estudiante",
    CI: ci,
    IdEst: idEst
  });

  fetch("api/gestiones_estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params
  })
  .then(res => res.json())
  .then(data => {
    const selectGestion = document.getElementById("selectGestion");
    const selectMes = document.getElementById("selectMesesEstudiante");

    selectGestion.innerHTML = "";

    if (!data.resp || !data.gestiones?.length) {
      selectGestion.innerHTML = `<option>No hay gestiones</option>`;
      return;
    }

    const anioActual = String(new Date().getFullYear());
    const mesActual  = String(new Date().getMonth());

    const gestionSeleccionada = data.gestiones.includes(Number(anioActual))
      ? anioActual
      : String(data.gestiones[0]);

    data.gestiones.forEach(g => {
      const curso = data.cursos_por_gestion?.[g] || "Sin curso";

      const op = document.createElement("option");
      op.value = g;
      op.textContent = `${g} (${curso})`;

      if (String(g) === gestionSeleccionada) {
        op.selected = true;
      }

      selectGestion.appendChild(op);
    });

    // 🔹 TU LÓGICA ORIGINAL (NO TOCADA)
    if (selectMes && gestionSeleccionada === anioActual) {
      selectMes.value = mesActual;
      generarCalendarioMesEstudiante(parseInt(mesActual));
      setTimeout(actualizarAsistenciaMesActual, 200);
    }
  })
  .catch(err => console.error("Error cargando gestiones:", err));
}



}


let graficoAsistenciaMes = null;


async function actualizarAsistenciaMesActual() {
  const selectMateria = document.getElementById("selectMateriaAsistencia");
  const resumen = document.getElementById("asistencia-datos-est");
  const mes = parseInt(document.getElementById("selectMesesEstudiante").value);

  if (!selectMateria || !resumen || isNaN(mes)) return;

  if (!selectMateria.value) {
    resumen.innerHTML = "📘 Seleccione una materia";
    return;
  }

  // 🔥 SIEMPRE primero el calendario
  generarCalendarioMesEstudiante(mes);

  resumen.innerHTML = "⏳ Cargando asistencia...";

  await cargarAsistenciaMensualEstudiante();
}




function generarCalendarioMesEstudiante(mesSeleccionado) {
  const anio = parseInt(document.getElementById("selectGestion").value);
  const tbody = document.getElementById("tabla-asistencia-estudiante");

  tbody.innerHTML = "";
  estructuraCalendario = []; // 🔥 reset

  const primerDiaMes = new Date(anio, mesSeleccionado, 1);
  const ultimoDiaMes = new Date(anio, mesSeleccionado + 1, 0);

  let inicioSemana = primerDiaMes.getDay();
  inicioSemana = inicioSemana === 0 ? 6 : inicioSemana - 1;

  let semana = [];

  // 🔹 Mes anterior
  for (let i = inicioSemana - 1; i >= 0; i--) {
    const fecha = new Date(anio, mesSeleccionado, -i);
    semana.push({ fecha, esDelMes: false });
  }

  // 🔹 Mes actual
  for (let dia = 1; dia <= ultimoDiaMes.getDate(); dia++) {
    const fecha = new Date(anio, mesSeleccionado, dia);
    semana.push({ fecha, esDelMes: true });

    if (semana.length === 7) {
      estructuraCalendario.push(...semana); // ✅ guardar
      renderSemanaSoloFechas(tbody, semana);
      semana = [];
    }
  }

  // 🔹 Mes siguiente
  let extra = 1;
  while (semana.length && semana.length < 7) {
    const fecha = new Date(anio, mesSeleccionado + 1, extra++);
    semana.push({ fecha, esDelMes: false });
  }

  if (semana.length) {
    estructuraCalendario.push(...semana); // ✅ guardar
    renderSemanaSoloFechas(tbody, semana);
  }
}


function renderSemanaSoloFechas(tbody, semana) {
  const filaFechas = document.createElement("tr");
  const filaEstados = document.createElement("tr");

  filaEstados.classList.add("fila-estados");

  // 🔥 Fecha de hoy normalizada
  const hoy = new Date();
  const hoyKey = `${hoy.getFullYear()}-${hoy.getMonth()}-${hoy.getDate()}`;

  semana.forEach(dia => {
    // 🔥 Normalizar fecha del calendario
    const fechaKey = `${dia.fecha.getFullYear()}-${dia.fecha.getMonth()}-${dia.fecha.getDate()}`;

    // FECHAS
    const tdFecha = document.createElement("td");
    tdFecha.textContent = formatearFecha(dia.fecha);

    // 🎨 Colores base
    tdFecha.style.background = dia.esDelMes ? "#198754" : "#e9ecef";
    tdFecha.style.color = dia.esDelMes ? "white" : "#6c757d";

    // ⭐ RESALTAR HOY
    if (dia.esDelMes && fechaKey === hoyKey) {
      tdFecha.style.background = "#ffc107"; // amarillo Bootstrap
      tdFecha.style.color = "#000";
      tdFecha.style.fontWeight = "600";
      tdFecha.title = "Hoy";
    }

    filaFechas.appendChild(tdFecha);

    // ESTADOS
    const tdEstado = document.createElement("td");
    tdEstado.dataset.fecha = dia.esDelMes
      ? `${dia.fecha.getFullYear()}-${String(dia.fecha.getMonth() + 1).padStart(2, "0")}-${String(dia.fecha.getDate()).padStart(2, "0")}`
      : "";

    tdEstado.textContent = "-";
    filaEstados.appendChild(tdEstado);
  });

  tbody.appendChild(filaFechas);
  tbody.appendChild(filaEstados);
}




function formatearFecha(fecha) {
  return `${String(fecha.getDate()).padStart(2, "0")}/${String(fecha.getMonth() + 1).padStart(2, "0")}`;
}






async function cargarAsistenciaMensualEstudiante() {
  try {
    const idEst = localStorage.getItem("IdEst");
    const idMateria = document.getElementById("selectMateriaAsistencia").value;
    const gestion = parseInt(document.getElementById("selectGestion").value);
    const mes = parseInt(document.getElementById("selectMesesEstudiante").value) + 1;

    if (!idEst || !idMateria) return;

    const params = new URLSearchParams({
      accion: "mostrar_asistencia_estudiante_mes",
      IdEst: idEst,
      IdMateria: idMateria,
      gestion,
      mes
    });

    const res = await fetch("api/mostrar_asistencia_estudiante_mes", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });

    const data = await res.json();
    if (!data.resp) return;
console.log("RESPUESTA API:", data);
if (!data.hayAsistencia) {
  document.getElementById("asistencia-datos-est").innerHTML =
    "📭 No hay asistencia registrada este mes";
  return;
}

    // Pintar asistencia
    document
      .querySelectorAll("#tabla-asistencia-estudiante td[data-fecha]")
      .forEach(td => {
        const fecha = td.dataset.fecha;
        if (!fecha) return;

        const estado = data.asistencias[fecha];
        if (estado !== undefined) {
          td.textContent = estado;
          aplicarEstiloCeldaAsistenciaest(td, estado);
        }
      });

    // ✅ AQUÍ SE CUENTA
    contarAsistenciasest();


  } catch (err) {
    console.error("❌ Error asistencia:", err);
  }
}



async function contarAsistenciasest() {
  const tbody = document.getElementById("tabla-asistencia-estudiante");
  if (!tbody) return;

  const gestion = parseInt(document.getElementById("selectGestion").value);
  const mesSeleccionado = parseInt(
    document.getElementById("selectMesesEstudiante").value
  ) + 1; // 🔥 1–12

  let conteo = { P: 0, F: 0, A: 0, L: 0 };

  tbody.querySelectorAll("td[data-fecha]").forEach(td => {
    const fechaStr = td.dataset.fecha;
    if (!fechaStr) return; // ⛔ fuera del mes

    const [anio, mes] = fechaStr.split("-").map(Number);

    // ⛔ IGNORAR días que NO son del mes seleccionado
    if (anio !== gestion || mes !== mesSeleccionado) return;

    const valor = td.textContent.trim();

    switch (valor) {
      case "P":
      case "Presente":
        conteo.P++;
        break;
      case "F":
      case "Ausente":
        conteo.F++;
        break;
      case "A":
      case "Atraso":
        conteo.A++;
        break;
      case "L":
      case "Licencia":
        conteo.L++;
        break;
    }
  });

// Mostrar en el front-end
document.getElementById("asistencia-datos-est").innerHTML = `
  ✅ Presentes: ${conteo.P} &nbsp;&nbsp;
  ❌ Faltas: ${conteo.F} &nbsp;&nbsp;
  ⏰ Atrasos: ${conteo.A} &nbsp;&nbsp;
  📄 Licencias: ${conteo.L}
`;

// 📊 MOSTRAR GRÁFICO
mostrarGraficoAsistenciaMes(conteo);

// Consola
console.log("Conteo de asistencias:", conteo);

}


function aplicarEstiloCeldaAsistenciaest(td, estado) {
  switch (estado) {
    case "F": // Falta
    case "Ausente":
      td.style.backgroundColor = "#fef2f2"; 
      td.style.color = "#dc3545";
      td.style.fontWeight = "bold";
      td.style.textShadow = "2px 2px 3px #f5c6cb";
      break;
    case "P": // Presente
    case "Presente":
      td.style.backgroundColor = "#f2f9f2";
      td.style.color = "#198754";
   
      td.style.textShadow = "1px 1px 1px #d4edda";
      break;
    case "L": // Licencia
      td.style.backgroundColor = "#e7f1ff";
      td.style.color = "#0d6efd";
      td.style.fontWeight = "bold";
      td.style.textShadow = "1px 1px 1px #cfe2ff";
      break;
    case "A": // Atraso
    case "Atraso":
      td.style.backgroundColor = "#fff9e6";
      td.style.color = "#fd7e14";
     
      td.style.textShadow = "1px 1px 1px #ffe8a1";
      break;
    default: // Sin registro
      td.style.backgroundColor = "";
      td.style.color = "";
      td.style.fontWeight = "normal";
      td.style.textShadow = "";
      break;
  }
}


function mostrarGraficoAsistenciaMes(conteo) {
  const canvas = document.getElementById("graficoAsistenciaMes");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // 🔥 Destruir gráfico anterior
  if (graficoAsistenciaMes) {
    graficoAsistenciaMes.destroy();
  }

  graficoAsistenciaMes = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Presentes", "Faltas", "Atrasos", "Licencias"],
      datasets: [{
        data: [
          conteo.P || 0,
          conteo.F || 0,
          conteo.A || 0,
          conteo.L || 0
        ],
        backgroundColor: [
          "#198754",
          "#dc3545",
          "#fd7e14",
          "#0d6efd"
        ],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,              // ✅ RESPONSIVE
      maintainAspectRatio: false,    // ✅ usa el tamaño del contenedor
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 12,
            boxWidth: 12
          }
        }
      },
      layout: {
        padding: 10
      },
      cutout: "55%"
    }
  });
}




function comunicadosestudiante() {
    let contenido = `
        <br><br>
        <div class="container mt-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h2 class="mb-0">Comunicados Recibidos</h2>
       <button class="btn btn-primary btn-animado d-flex align-items-center gap-2" id="btnMostrarFormulario">
  <img src="api/res/env.png" alt="icono" style="width: 24px; height: 24px;">
  Enviar Comunicado
</button>

            </div>

            <!-- COMUNICADOS RECIBIDOS (por defecto) -->
            <div id="areaComunicados">
                <div class="card mb-3">
                    <div class="card-header bg-primary text-white">
                        Emitido por: Prof. María López | Fecha: 2025-06-20 | Hora: 10:30 AM
                    </div>
                    <div class="card-body">
                        <p class="card-text">Se informa que el examen final de matemáticas se realizará el viernes a horas 09:00.</p>
                        <iframe src="https://www.orimi.com/pdf-test.pdf" width="100%" height="200px"></iframe>
                    </div>
                </div>

                <div class="card mb-3">
                    <div class="card-header bg-secondary text-white">
                        Emitido por: Lic. Jorge Sánchez | Fecha: 2025-06-19 | Hora: 14:15 PM
                    </div>
                    <div class="card-body">
                        <p class="card-text">Recordatorio sobre la entrega de proyectos finales antes del lunes.</p>
                        <iframe src="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" width="100%" height="200px"></iframe>
                    </div>
                </div>
            </div>
        </div>
        <style>
.btn-animado {
  transition: all 0.3s ease-in-out;
  border-radius: 12px;
  padding: 12px 24px;
  box-shadow: 0px 5px 15px rgba(0, 123, 255, 0.2);
  background: linear-gradient(135deg, #007bff, #3399ff);
  color: white;

  letter-spacing: 0.5px;
  border: none;
  font-size: 16px;
  position: relative;
  overflow: hidden;
}

.btn-animado:hover {
  transform: scale(1.06);
  box-shadow: 0px 8px 20px rgba(0, 123, 255, 0.35);
  background: linear-gradient(135deg, #0056b3, #1e90ff);
  cursor: pointer;
}

/* Brillo animado sutil al pasar el mouse */
.btn-animado::after {
  content: '';
  position: absolute;
  top: 0;
  left: -75%;
  width: 50%;
  height: 100%;
  background: rgba(255,255,255,0.2);
  transform: skewX(-20deg);
  transition: left 0.4s ease-in-out;
}

.btn-animado:hover::after {
  left: 130%;
}

</style>
    `;

    document.getElementById('contenido-maestro').innerHTML = contenido;
    document.querySelector('.imagen-maestro').style.display = 'none';

    // Agregar funcionalidad al botón "Enviar Comunicado"
    document.getElementById('btnMostrarFormulario').addEventListener('click', () => {
        mostrarFormularioComunicado();
    });
}

// Función separada para mostrar el formulario
function mostrarFormularioComunicado() {
    let formulario = `
        <br><br>
        <div class="container mt-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h2 class="mb-0">Enviar Comunicado</h2>
                <button class="btn btn-info  btn-animado d-flex align-items-center gap-2" id="btnMostrarRecibidos">
  <img src="api/res/rec.png" alt="icono" style="width: 24px; height: 24px;">
  Ver comunicados recibidos
</button>
            </div>

            <!-- FORMULARIO DE ENVÍO -->
            <div class="mb-3">
                <label class="form-label">Enviar para:</label>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <select class="form-select" id="destinoComunicado" style="width:220px;">
                        <option selected value="0">Seleccione</option>
                        <option value="1">Estudiantes</option>
                        <option value="2">Maestros</option>
                        <option value="3">Personal Administrativo</option>
                    </select>

                    <div id="selectCursoContainer" style="display: none;">
                        <select class="form-select" id="cursoComunicado" style="width:220px;">
                            <option selected value="">Curso</option>
                            <option value="primero">Primero</option>
                            <option value="segundo">Segundo</option>
                            <option value="tercero">Tercero</option>
                            <option value="cuarto">Cuarto</option>
                            <option value="quinto">Quinto</option>
                            <option value="sexto">Sexto</option>
                        </select>
                    </div>
                </div>
            </div>

            <div class="mb-3">
                <label for="comunicadoTexto" class="form-label">Escribir Comunicado:</label>
                <textarea class="form-control" id="comunicadoTexto" rows="4" placeholder="Escribe aquí tu comunicado..."></textarea>
            </div>

            <div class="mb-3">
                <label for="comunicadoPDF" class="form-label">Adjuntar PDF (opcional):</label>
                <input type="file" class="form-control" id="comunicadoPDF" accept=".pdf">
            </div>

            <button class="btn btn-success mb-5" onclick="guardarComunicado()">Publicar Comunicado</button>
        </div>
        <style>
.btn-animado {
  transition: all 0.3s ease-in-out;
  border-radius: 12px;
  padding: 12px 24px;
 box-shadow: 0px 5px 15px rgba(0, 100, 50, 0.2); /* sombra más oscura */
  background: linear-gradient(135deg, #2d6a4f, #1b4332); /* verde oscuro */
  color: white;

  letter-spacing: 0.5px;
  border: none;
  font-size: 16px;
  position: relative;
  overflow: hidden;
}

.btn-animado:hover {
  transform: scale(1.06);
 box-shadow: 0px 8px 20px rgba(0, 100, 50, 0.4);
  background: linear-gradient(135deg, #1d4f3f, #0f2f24);
  cursor: pointer;
  color: white;

}

/* Brillo animado sutil al pasar el mouse */
.btn-animado::after {
  content: '';
  position: absolute;
  top: 0;
  left: -75%;
  width: 50%;
  height: 100%;
  background: rgba(255,255,255,0.2);
  transform: skewX(-20deg);
  transition: left 0.4s ease-in-out;
}

.btn-animado:hover::after {
  left: 130%;
}

</style>
    `;

    document.getElementById('contenido-maestro').innerHTML = formulario;
    document.querySelector('.imagen-maestro').style.display = 'none';

    // Mostrar/ocultar select de curso según destino
    const selectDestino = document.getElementById('destinoComunicado');
    const selectCursoContainer = document.getElementById('selectCursoContainer');

    selectDestino.addEventListener('change', function () {
        selectCursoContainer.style.display = (this.value === "1") ? 'block' : 'none';
    });

    // Botón para volver a la vista de recibidos
    document.getElementById('btnMostrarRecibidos').addEventListener('click', () => {
        comunicadosmaestro();
    });
}



function kardexestudiante() {

let userCI = localStorage.getItem('user_ci');
    let userID = localStorage.getItem('IdEst'); //estudiante IdEst


    let tablaKardex = `

       <br><br>
<div class="mt-4 container-fluid">
  <br></br>

  <h4 class="mb-4 titu text-center">Kardex del Estudiante</h4>

  <div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

    <!-- Contenedor de selects a la izquierda -->
    <div class="d-flex gap-2 flex-nowrap selects-asistencia">

      <select id="selectMateriaKardexEst"
              class="form-select rounded-3 select-desactivado select-asistencia">
        <option selected>Materia</option>
      </select>

      <select id="selectGestionKardex"
              class="form-select rounded-3 select-desactivado select-asistencia">
        <option selected>Gestión</option>
      </select>

    </div>
  </div>

  <br></br>

  <!-- 🔥 TABLA KARDEX A ANCHO COMPLETO -->
  <div class="table-responsive px-1 px-md-3">
    <table class="table table-bordered text-center tabla-notas w-100">

      <thead class="thead-dark" id="tabla-head">
        <tr>
          <th class="fw-normal">Profesor</th>
          <th class="fw-normal">Materia</th>
          <th class="fw-normal">Observación</th>
          <th class="fw-normal">Fecha</th>
        </tr>
      </thead>

      <tbody id="tabla-estudiantes-body-kardex">
        <tr>
          <td colspan="4">Cargando estudiantes...</td>
        </tr>
      </tbody>

    </table>
  </div>

  <!-- INFO EXTRA -->
  <div class="text-center" id="kardex-datos-est" style="font-size: 1.1rem;"></div>

  <br></br>

  <div class="container d-flex justify-content-between align-items-center">
    <div>
      <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
        <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
        Imprimir
      </button>
    </div>
  </div>

</div>

      <style>
       
      /* ============================= */
/* SELECTS ASISTENCIA RESPONSIVE */
/* ============================= */
/* ============================= */
/* SELECTS ASISTENCIA RESPONSIVE */
/* ============================= */

.selects-asistencia {

    padding-bottom: 5px;
}

.select-asistencia {
    width: 150px;
    min-width: 150px;
    text-align: center;
}

/* Tablets */
@media (max-width: 768px) {
    .selects-asistencia {
        width: 290px;
     
    }
}


      /* Celulares */
@media (max-width: 480px) {
    .select-asistencia {
        width: 60px;
        min-width: 100px;
     
    }
}

   .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2rem; }
        .table thead th { background-color:#198754; color:white; vertical-align:middle; }
        .btn-animado {
          transition: all .3s ease-in-out; border-radius:12px; padding:6px 18px;
          box-shadow: 0 5px 15px rgba(0,123,255,.2); letter-spacing:.5px; border:none; font-size:14px; position:relative; overflow:hidden;
        }
        .btn-animado:hover { transform:scale(1.06); box-shadow: 0 8px 20px rgba(0,123,255,.35); background:linear-gradient(135deg,#0056b3,#1e90ff); cursor:pointer; }
        .btn-animado::after { content:''; position:absolute; top:0; left:-75%; width:50%; height:100%; background:rgba(255,255,255,.2); transform:skewX(-20deg); transition:left .4s; }
        .btn-animado:hover::after { left:130%; }
        .select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }

        .imagen-s {
          position: relative;
          top: 175px;
        }
        @media (max-width: 1000px) { .imagen-s { top: 10px; } }
        @media (max-width: 768px) { .imagen-s { top: 0px; } }
.select-responsive {
    width: 150px; /* Desktop */
}

@media (max-width: 500px) {
    .select-responsive {
        width: 120px; /* Mobile */
    }
}




.tabla-notas {
    max-width: 98vw;
}



      @media (max-width: 500px) {
    .table-responsive {
     margin-left: -40px;
    margin-right: -40px;
    }
}


.tabla-notas {


}

.nota-baja {
    color: red;
    background-color: #ffe5e5;
    box-shadow: inset 0 0 6px rgba(179,0,0,.6);
    border-radius: 6px;
}

.promedio-final {
    font-size: 1.1rem;
}

.vertical-text {
    writing-mode: vertical-rl;   /* Texto en vertical */
    transform: rotate(180deg);   /* Dirección correcta (de abajo hacia arriba) */
    white-space: nowrap;         /* Evita saltos de línea */
    text-align: center;
    vertical-align: middle;
    font-size: 0.8rem;
    line-height: 1;
}

/* Días del mes seleccionado */
.dia-mes {
  background-color: #198754; /* Bootstrap success */
  color: white;
  font-weight: 600;
}

/* Días fuera del mes */
.dia-fuera {
  background-color: #e9ecef;
  color: #6c757d;
}




      </style>
    `;

    // Reemplazar el contenido de "contenido-maestro" con la tabla
   document.getElementById('contenido-maestro').innerHTML = tablaKardex;

// Cargar gestiones al inicio
cargarGestionesEstudianteKardex();
function cargarGestionesEstudianteKardex() {
    const ci = localStorage.getItem("user_ci");
    const idEst = localStorage.getItem("IdEst");

    if (!ci || !idEst) return;

    const params = new URLSearchParams({
        accion: "gestiones_estudiante",
        CI: ci,
        IdEst: idEst
    });

    fetch("api/gestiones_estudiante", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params
    })
    .then(res => res.json())
    .then(data => {
        const select = document.getElementById("selectGestionKardex");
        select.innerHTML = "";

        if (!data.resp || !data.gestiones?.length) {
            select.innerHTML = `<option>No hay gestiones</option>`;
            return;
        }

        const anioActual = String(new Date().getFullYear());
        const gestionSeleccionada = data.gestiones.includes(Number(anioActual))
            ? anioActual
            : String(data.gestiones[0]);

        data.gestiones.forEach(g => {
            const curso = data.cursos_por_gestion?.[g] || "Sin curso";

            const option = document.createElement("option");
            option.value = g;
            option.textContent = `${g} (${curso})`;

            if (String(g) === gestionSeleccionada) {
                option.selected = true;
            }

            select.appendChild(option);
        });

        // CARGA INICIAL (NO cambia tu lógica)
        cargarMateriasEstudianteKardex(gestionSeleccionada);

        select.addEventListener("change", () => {
            cargarMateriasEstudianteKardex(select.value);
        });
    });
}


function cargarMateriasEstudianteKardex(gestion) {
    const idEst = localStorage.getItem("IdEst");
    if (!idEst || !gestion) return;

    const params = new URLSearchParams({
        accion: "materias_estudiante",
        IdEst: idEst,
        gestion: gestion
    });

    fetch("api/materias_estudiante", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params
    })
    .then(res => res.json())
    .then(data => {
        const select = document.getElementById("selectMateriaKardexEst");
        select.innerHTML = `<option value="">Todas las materias</option>`; // Valor vacío = todas

        if (data.resp && data.materias?.length) {
            data.materias.forEach(m => {
                select.innerHTML += `<option value="${m.IdMateria}">${m.Nombre}</option>`;
            });
        }

        // ✅ CARGA INICIAL: todas las materias
        cargarKardexEstudiante(gestion, "");

        // Cambiar materia
        select.onchange = () => {
            cargarKardexEstudiante(gestion, select.value);
        };
    });
}

}
async function cargarKardexEstudiante(gestion, idMateria = "") {
    const ci = localStorage.getItem("user_ci");
    const idEst = localStorage.getItem("IdEst");

    if (!ci || !idEst || !gestion) {
        console.warn("❌ Faltan datos para Kardex", { ci, idEst, gestion });
        return;
    }

    const params = new URLSearchParams({
        accion: "mostrar_kardex_estudiante_est",
        CI: ci,
        IdEst: idEst,
        gestion: gestion,
        IdMateria: idMateria
    });

    try {
        const res = await fetch("api/mostrar_kardex_estudiante_est", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: params
        });

        const data = await res.json();
        console.log("📦 Kardex API:", data);

        const tbody = document.getElementById("tabla-estudiantes-body-kardex");
        tbody.innerHTML = "";

        if (!data.resp || !data.kardex?.length) {
            // ✅ Mensaje amigable cuando no hay registros
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center" style="font-style: italic; color: #555;">
                        Oh 😅 al parecer no tienes registros de kardex para esta gestión${idMateria ? " y materia seleccionada" : ""}.
                    </td>
                </tr>`;
            return;
        }

        // Mostrar registros
        data.kardex.forEach(k => {
            tbody.insertAdjacentHTML("beforeend", `
                <tr>
                    <td>${k.Profesor}</td>
                    <td>${k.Materia}</td>
                    <td>${k.Observacion}</td>
                    <td>${k.Fecha}</td>
                </tr>
            `);
        });

    } catch (err) {
        console.error("❌ Error Kardex:", err);
        const tbody = document.getElementById("tabla-estudiantes-body-kardex");
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center" style="color:red;">
                    Error al cargar el kardex. Intenta recargar la página.
                </td>
            </tr>`;
    }
}



async function generarCredencialEstudiante() {


    let ci = localStorage.getItem('user_ci') || '';


    let cargo = localStorage.getItem('user_cargo') || 'Estudiante'; // <- CAMBIO

    let formData = new FormData();
    formData.append("peticion", "obtener_estudiante_detallado");
    formData.append("ci", ci);
    formData.append("cargo", cargo);

    let usuario = null;

    try {
        let res = await fetch("api/obtener_estudiante_detallado", {
            method: "POST",
            body: formData
        });

        let json = await res.json();
        if (json.resp) usuario = json.usuario;

    } catch (e) {
        console.log("Error API:", e);
    }

    let nombre = usuario ? usuario.Nombre : localStorage.getItem('user_primernombre') || '';
    let apellidos = usuario ? usuario.Apellido : localStorage.getItem('user_apellidos') || '';

// Carpeta donde guardas las fotos de perfil
const carpetaFotos = "api/api/fotosperfil/";

// Determinar la foto final
let foto;
if (usuario && usuario.Foto) {
    // Si tiene foto en BD
    foto = carpetaFotos + usuario.Foto + "?t=" + new Date().getTime(); // evita cache
} else {
    // Si no tiene foto, elegir según género
    if (usuario && usuario.Genero && usuario.Genero.toLowerCase() === "femenino") {
        foto = "api/res/perfilF1.jpg"; // foto por defecto femenina
    } else {
        foto = "api/res/perfilM1.jpg"; // foto por defecto masculina
    }
}



    let ciMostrar = usuario ? usuario.CI : ci;
    let cargoMostrar = usuario ? (usuario.Cargo || "Estudiante") : cargo;
    let celularFam = usuario ? usuario.Celfam || '' : '';
    let genero = usuario ? usuario.Genero : '';
    let direccion = usuario ? usuario.Direccion || '' : '';
    let fechaNacimiento = usuario ? usuario.FechaNacimiento || '' : '';
    let fechaRegistro = usuario ? usuario.FechaRegistro || '' : '';
    let correo = usuario ? usuario.Correo || '' : '';
    let celular = usuario ? usuario.Celular || '' : '';
    let cursoActual = usuario ? usuario.CursoActual || '' : '';


    let contenedor = document.getElementById("contenido-maestro");

 

let codigoQR = "";

if (usuario.IdInscripcionActual) {
  try {
    let r = await fetch("api/generar_o_buscar_qr_estudiante", {
      method: "POST",
      body: new URLSearchParams({
        IdEst: usuario.IdEst,
        CI: usuario.CI,
        IdInscripcion: usuario.IdInscripcionActual
      })
    });

    let j = await r.json();
    if (j.resp) codigoQR = j.CodigoQR;

  } catch (e) {
    console.log("Error QR:", e);
  }
}


let urlVerificacion =
  `https://192.168.0.110/WalterAlpire/verificar_credencial.php?token=${codigoQR || 'SIN_TOKEN'}`;


    // ============================
    // 4. HTML — NUEVO DISEÑO PREMIUM
    // ============================
  let cred = `
<br>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">

<style>

/* =====================================================
   CREDENCIAL ESTUDIANTIL PREMIUM 2026
   Unidad Educativa Walter Alpire Durán
===================================================== */


/* ================= TARJETA PRINCIPAL ================= */

.cred-card{

    width:16cm;
    height:11cm;

    position:relative;

    overflow:hidden;

    border-radius:24px;

    font-family:'Outfit','Poppins',sans-serif;

    background:

    radial-gradient(
        circle at top left,
        rgba(56,189,248,.35),
        transparent 30%
    ),

    radial-gradient(
        circle at bottom right,
        rgba(124,58,237,.30),
        transparent 35%
    ),

    linear-gradient(
        135deg,
        #ffffff,
        #edf5ff
    );


    box-shadow:

    0 20px 45px rgba(0,0,0,.20),

    inset 0 0 30px rgba(255,255,255,.7);


}


/* ================= MARCA DE AGUA ================= */


.cred-card::before{

    content:"";

    position:absolute;

    inset:0;


    background-image:

        url("api/res/logo1.png"),
        url("api/res/cloudy_png.png"),
        url("api/res/cloudy_png.png");


    background-repeat:no-repeat;


    background-size:

        8cm 8cm,
        2.3cm 2.3cm,
        1.8cm 1.8cm;



    background-position:

        center,
        10% 20%,
        85% 70%;



    opacity:.055;


    transform:rotate(-15deg);


    z-index:1;

}



/* Brillo holográfico */

.cred-card::after{

    content:"";

    position:absolute;


    width:220px;

    height:500px;


    background:

    linear-gradient(
        90deg,
        transparent,
        rgba(255,255,255,.35),
        transparent
    );


    transform:

    rotate(35deg)
    translateX(-500px);



    animation:

    hologram 8s infinite;



    z-index:2;

}


@keyframes hologram{


0%{

transform:

rotate(35deg)
translateX(-500px);

}


60%,100%{

transform:

rotate(35deg)
translateX(700px);

}


}



/* ================= DECORACIONES ================= */


.circle2{

position:absolute;

width:230px;

height:230px;

border-radius:50%;


background:

rgba(168,85,247,.12);



left:-90px;

bottom:-90px;


z-index:1;

}



.pattern{


position:absolute;


right:20px;

bottom:10px;


font-size:130px;

font-weight:800;


color:#2563EB;


opacity:.05;


z-index:1;

}



.hexagon{


position:absolute;


width:100px;

height:100px;


background:

rgba(37,99,235,.06);


clip-path:

polygon(
25% 5%,
75% 5%,
100% 50%,
75% 95%,
25% 95%,
0% 50%
);


left:40px;

bottom:40px;


z-index:1;

}



/* Barra lateral */


.left-bar{


position:absolute;


left:0;

top:0;


width:12px;

height:100%;


background:

linear-gradient(
180deg,
#38BDF8,
#2563EB,
#7C3AED
);


z-index:5;

}



/* Barra inferior */


.footer-strip{


position:absolute;


bottom:0;

left:0;


width:100%;


height:10px;


background:

linear-gradient(
90deg,
#06B6D4,
#2563EB,
#7C3AED
);


z-index:5;

}




/* ================= CABECERA ================= */


.header,
.header-back{


height:82px;


padding:

0 22px;


display:flex;


justify-content:space-between;


align-items:center;


color:white;


position:relative;


overflow:hidden;


background:


linear-gradient(
120deg,
#0F4C81,
#2563EB,
#38BDF8
);



z-index:3;


}



.header::before,
.header-back::before{


content:"";


position:absolute;


width:280px;

height:280px;


border-radius:50%;


background:

rgba(255,255,255,.12);


right:-100px;

top:-200px;


}



.header span,
.header-back span{


font-size:1.2rem;


font-weight:700;


letter-spacing:.5px;


}



.header img,
.header-back img{


height:60px;


}




/* ================= CUERPO ================= */


.front-body,
.back-body{


height:

calc(100% - 82px);


padding:

18px;


display:flex;


position:relative;


z-index:3;

}



/* ================= FOTO ================= */


.photo-box{


width:5cm;


text-align:center;


z-index:4;


}



.photo-box img{


width:5cm;


height:5.8cm;


margin-top:.35cm;


object-fit:cover;


border-radius:20px;



border:

6px solid white;



box-shadow:


0 12px 30px rgba(0,0,0,.25);


}



.photo-box div{


font-weight:700;


margin-top:10px;


}




/* ================= INFORMACION ================= */

.info-box{

    margin-left:22px;

    flex:1;

    font-size:13px;

    line-height:1.15;

    z-index:4;

}



.info-box p{

    margin:2px 0;

    padding:2px 0;

    border-bottom:

    1px solid rgba(0,0,0,.06);

}



.info-box b{

    color:#174EA6;

    font-size:13px;

}



.info-box i{

    margin-right:5px;

    color:#2563EB;

}


/* ================= BADGE CURSO ================= */


.badge-curso{


position:absolute;


right:20px;


top:105px;


width:3cm;


height:3cm;



border-radius:22px;



display:flex;


justify-content:center;


align-items:center;


flex-direction:column;


text-align:center;



color:white;


overflow:hidden;



background:


linear-gradient(
145deg,
#00C6FF,
#2563EB,
#7C3AED
);



border:

2px solid rgba(255,255,255,.6);



box-shadow:


0 15px 30px rgba(37,99,235,.45);



z-index:5;


}



.badge-curso::before{


content:"";


position:absolute;


width:140px;


height:140px;


border-radius:50%;


background:

rgba(255,255,255,.18);



top:-70px;


left:-40px;


}




/* ================= QR ================= */


.qr-box{


width:5cm;


height:5cm;


margin-top:1cm;


padding:12px;


display:flex;


justify-content:center;


align-items:center;


background:white;


border-radius:22px;



box-shadow:


0 12px 30px rgba(0,0,0,.20);



z-index:4;


}



.qr-box img{


width:100%;


height:100%;


}




/* ================= MASCOTA ================= */


.mascota{


position:absolute;


right:10px;


bottom:10px;


z-index:3;


}



.mascota img{


width:6cm;


height:6cm;


object-fit:contain;


opacity:.9;


filter:

drop-shadow(
0 10px 20px rgba(0,0,0,.20)
);



transform:

rotate(-8deg);



transition:.3s;


}



.mascota img:hover{


transform:

rotate(0deg)
scale(1.05);


}




/* ================= LINEAS TECNOLOGICAS ================= */


.tech-lines{


position:absolute;


right:25px;


top:95px;


opacity:.08;


z-index:1;


}



.tech-lines span{


display:block;


height:3px;


width:140px;


margin:12px;


background:#2563EB;


border-radius:10px;


}



/* ================= QR TEXTO ================= */


.back-body .small p{


font-size:1.05rem;


}




</style>
<div class="container mt-4">


<!-- =====================================================
     PARTE FRONTAL
===================================================== -->

<div class="cred-card front-card shadow">


    <!-- DECORACIONES -->
    <div class="left-bar"></div>
    <div class="circle2"></div>
    <div class="hexagon"></div>
    <div class="pattern">⬢</div>
    <div class="footer-strip"></div>



    <!-- HEADER -->

    <div class="header">

        <span>
            UNIDAD EDUCATIVA
            <br>
            WALTER ALPIRE DURÁN
        </span>


        <img src="api/res/logo1.png">

    </div>



    <!-- CUERPO -->

    <div class="front-body">



        <!-- FOTO -->

        <div class="photo-box">


            <img 
            src="${foto}" 
            alt="Foto de ${nombre}"
            >


            <div>
                <i class="bi bi-person-vcard-fill"></i>
                CI: ${ciMostrar}
            </div>


        </div>





        <!-- INFORMACIÓN -->

        <div class="info-box">


            <p>
                <b>
                <i class="bi bi-person-fill"></i>
                Nombre
                </b>
            </p>


            <p class="text-uppercase">
                ${nombre} ${apellidos}
            </p>





            <p>
                <b>
                <i class="bi bi-award-fill"></i>
                Cargo
                </b>
            </p>


            <p>
                ${cargoMostrar}
            </p>





            <p>
                <b>
                <i class="bi bi-gender-ambiguous"></i>
                Género
                </b>
            </p>


            <p>
                ${genero}
            </p>





            <p>
                <b>
                <i class="bi bi-calendar-heart"></i>
                Fecha nacimiento
                </b>
            </p>


            <p>
                ${fechaNacimiento || '---'}
            </p>





            <p>
                <b>
                <i class="bi bi-calendar-check"></i>
                Registro
                </b>
            </p>


            <p>
                ${fechaRegistro || '---'}
            </p>



        </div>






        <!-- CURSO -->

        <div class="badge-curso">


            <div style="
            font-size:34px;
            font-weight:800;
            line-height:1;
            z-index:2;
            ">

                ${cursoActual || '---'}

            </div>



            <div style="
            font-size:13px;
            letter-spacing:1px;
            z-index:2;
            ">

                CURSO

            </div>


        </div>



    </div>



</div>






<!-- =====================================================
     PARTE TRASERA
===================================================== -->


<div class="cred-card back-card shadow">



    <!-- DECORACIONES -->

    <div class="left-bar"></div>

    <div class="circle2"></div>

    <div class="pattern">
        QR
    </div>

    <div class="footer-strip"></div>





    <!-- HEADER -->

    <div class="header-back">


        <span>

            <i class="bi bi-qr-code-scan"></i>

            IDENTIFICACIÓN QR

        </span>


        <img src="api/res/logo1.png">


    </div>






    <!-- CUERPO -->

    <div class="back-body">





        <!-- QR -->

        <div class="qr-box">


            <img 
            src="
            https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${urlVerificacion}
            "
            >


        </div>






        <!-- DATOS -->

        <div class="ms-3 small"
        style="
        flex:1;
        position:relative;
        ">



            <p>

            <b>
            <i class="bi bi-building"></i>
            Institución
            </b>

            </p>


            <p>
            Unidad Educativa Walter Alpire Durán
            </p>





            <p>

            <b>
            <i class="bi bi-envelope-fill"></i>
            Correo
            </b>

            </p>


            <p>
            ${correo}
            </p>





            <p>

            <b>
            <i class="bi bi-phone-fill"></i>
            Celular personal
            </b>

            </p>


            <p>
            ${celular}
            </p>





            <p>

            <b>
            <i class="bi bi-telephone-fill"></i>
            Celular familiar
            </b>

            </p>


            <p>
            ${celularFam}
            </p>







            <div class="tech-lines">

                <span></span>

                <span style="width:100px"></span>

                <span style="width:70px"></span>

                <span style="width:40px"></span>


            </div>







            <p 
            class="text-secondary"
            style="
            line-height:1.3;
            font-size:1rem;
            max-width:350px;
            margin-top:20px;
            ">


            <i class="bi bi-shield-lock-fill"></i>

            Esta credencial pertenece exclusivamente
            al portador. El uso indebido será sancionado.


            </p>







            <!-- MASCOTA -->

            <div class="mascota">


                <img 
                src="api/res/cloudy_png.png"
                alt="Mascota"
                >


            </div>



        </div>




    </div>





</div>






<!-- BOTON -->


<div class="text-center mt-4">


<button 
class="btn btn-primary px-4"
onclick="generarPDF()"
>


<i class="bi bi-file-earmark-pdf-fill"></i>

Generar PDF


</button>


</div>



</div>
`;

    contenedor.innerHTML = cred;
}

async function generarPDF() {

    // ==============================
    // 1️⃣ SWEETALERT DE CARGA
    // ==============================
    Swal.fire({
        title: "Generando credencial...",
        html: "Por favor espere",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    try {

        // Tomar ambas tarjetas
        const frontal = document.querySelector(".front-card");
        const trasera = document.querySelector(".back-card");

        // Convertir a canvas (alta calidad)
        const canvasFrontal = await html2canvas(frontal, { 
            scale: 2,
            useCORS: true,
            backgroundColor: null
        });

        const canvasTrasera = await html2canvas(trasera, { 
            scale: 2,
            useCORS: true,
            backgroundColor: null
        });

        const imgFrontal = canvasFrontal.toDataURL("image/png");
        const imgTrasera = canvasTrasera.toDataURL("image/png");

        // ==============================
        // 2️⃣ CREAR PDF (TAMAÑO CARTA)
        // ==============================
        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "letter"
        });

        // ✅ Tamaño exacto del carnet solicitado
        const anchoCarnet = 85;   // 8.5 cm
        const altoCarnet = 55;    // 5.5 cm

        // Márgenes
        const margenX = 20;
        const margenY = 20;

        // Pegar frontal arriba
        pdf.addImage(
            imgFrontal, 
            "PNG", 
            margenX, 
            margenY, 
            anchoCarnet, 
            altoCarnet
        );

        // Pegar trasera abajo
        pdf.addImage(
            imgTrasera, 
            "PNG", 
            margenX, 
            margenY + altoCarnet + 10, 
            anchoCarnet, 
            altoCarnet
        );

        // ==============================
        // 3️⃣ GENERAR BLOB Y URL
        // ==============================
        const pdfBlob = pdf.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);

        // Cerrar loading y mostrar vista previa
        Swal.close();
        mostrarVistaPreviaPDF(pdfUrl);

    } catch (e) {
        Swal.fire({
            icon: "error",
            title: "Error al generar PDF",
            text: e.message
        });
    }
}



function mostrarVistaPreviaPDF(url) {
    Swal.fire({
        title: "Vista previa del PDF",
        html: `
            <div style="width:100%; height:70vh;">
                <iframe src="${url}" style="width:100%; height:100%; border:none;"></iframe>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: "Descargar PDF",
        cancelButtonText: "Cancelar",
        showDenyButton: true,
        denyButtonText: "Abrir en nueva pestaña",
        width: "90%"
    }).then((result) => {

        // ✅ Descargar PDF
        if (result.isConfirmed) {
            const link = document.createElement("a");
            link.href = url;
            link.download = "credencial.pdf";
            link.click();
        }

        // 🌐 Abrir en otra pestaña
        if (result.isDenied) {
            window.open(url, "_blank");
        }
    });
}





function asistenciageneralestudiante() {

let userCI = localStorage.getItem('user_ci');
    let userID = localStorage.getItem('IdEst'); //estudiante IdEst

let registrosAsistenciaActual = [];
let cantidadRegistrosAnterior = 0;


    let tablaAsistenciaGeneral = `
<br></br>


          <div class=" mt-4 container-fluid">
  
        <h4 class="mb-4 titu text-center">Asistencia del Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
<div class="d-flex gap-2 flex-nowrap selects-asistencia">




<select id="selectMesesEstudianteIngresos" class="select-asistencia form-select select-desactivado">
  <option value="" disabled selected>Mes</option>
  <option value="0">Enero</option>
  <option value="1">Febrero</option>
  <option value="2">Marzo</option>
  <option value="3">Abril</option>
  <option value="4">Mayo</option>
  <option value="5">Junio</option>
  <option value="6">Julio</option>
  <option value="7">Agosto</option>
  <option value="8">Septiembre</option>
  <option value="9">Octubre</option>
  <option value="10">Noviembre</option>
  <option value="11">Diciembre</option>
</select>

 <select id="selectGestionIngresos"
          class=" select-asistencia form-select rounded-3 select-desactivado select-responsive">
    <option selected>Gestión</option>
  </select>

  </div>


</div>
<br></br>

  <!-- 🔥 TABLA ASISTENCIA GENERAL -->
  <div class="table-responsive px-1 px-md-3">
    <table class="table table-bordered text-center tabla-notas w-100">

      <thead class="thead-dark">
        <tr>
          <th></th>
          <th>L</th>
          <th>M</th>
          <th>M</th>
          <th>J</th>
          <th>V</th>
          <th>S</th>
          <th>D</th>
        </tr>

      </thead>
      <tbody id="tabla-asistencia-estudiante-ingresos">


      </tbody>

    </table>
  </div>

  <br>

  <div class="container d-flex justify-content-between align-items-center">
    <div>
      <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
        <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
        Imprimir
      </button>
    </div>
  </div>

</div>

      <style>
       
      /* ============================= */
/* SELECTS ASISTENCIA RESPONSIVE */
/* ============================= */
/* ============================= */
/* SELECTS ASISTENCIA RESPONSIVE */
/* ============================= */

.selects-asistencia {

    padding-bottom: 5px;
}

.select-asistencia {
    width: 150px;
    min-width: 150px;
    text-align: center;
}

/* Tablets */
@media (max-width: 768px) {
    .selects-asistencia {
        width: 290px;
     
    }
}


      /* Celulares */
@media (max-width: 480px) {
    .select-asistencia {
        width: 60px;
        min-width: 100px;
     
    }
}

   .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2rem; }
        .table thead th { background-color:#198754; color:white; vertical-align:middle; }
        .btn-animado {
          transition: all .3s ease-in-out; border-radius:12px; padding:6px 18px;
          box-shadow: 0 5px 15px rgba(0,123,255,.2); letter-spacing:.5px; border:none; font-size:14px; position:relative; overflow:hidden;
        }
        .btn-animado:hover { transform:scale(1.06); box-shadow: 0 8px 20px rgba(0,123,255,.35); background:linear-gradient(135deg,#0056b3,#1e90ff); cursor:pointer; }
        .btn-animado::after { content:''; position:absolute; top:0; left:-75%; width:50%; height:100%; background:rgba(255,255,255,.2); transform:skewX(-20deg); transition:left .4s; }
        .btn-animado:hover::after { left:130%; }
        .select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }

        .imagen-s {
          position: relative;
          top: 175px;
        }
        @media (max-width: 1000px) { .imagen-s { top: 10px; } }
        @media (max-width: 768px) { .imagen-s { top: 0px; } }
.select-responsive {
    width: 150px; /* Desktop */
}

@media (max-width: 500px) {
    .select-responsive {
        width: 120px; /* Mobile */
    }
}




.tabla-notas {
    max-width: 98vw;
}



      @media (max-width: 500px) {
    .table-responsive {
     margin-left: -40px;
    margin-right: -40px;
    }
}


.tabla-notas {


}

.nota-baja {
    color: red;
    background-color: #ffe5e5;
    box-shadow: inset 0 0 6px rgba(179,0,0,.6);
    border-radius: 6px;
}

.promedio-final {
    font-size: 1.1rem;
}

.vertical-text {
    writing-mode: vertical-rl;   /* Texto en vertical */
    transform: rotate(180deg);   /* Dirección correcta (de abajo hacia arriba) */
    white-space: nowrap;         /* Evita saltos de línea */
    text-align: center;
    vertical-align: middle;
    font-size: 0.8rem;
    line-height: 1;
}

/* Días del mes seleccionado */
.dia-mes {
  background-color: #198754; /* Bootstrap success */
  color: white;
  font-weight: 600;
}

/* Días fuera del mes */
.dia-fuera {
  background-color: #e9ecef;
  color: #6c757d;
}



/* ============================= */
/* TABLA ASISTENCIA RESPONSIVE PRO */
/* ============================= */

@media (max-width: 768px) {

  .tabla-notas td,
  .tabla-notas th {
    padding: 4px !important;
    font-size: 12px;
  }

  /* Primera columna (Entrada/Salida) más pequeña */
  .tabla-notas td:first-child,
  .tabla-notas th:first-child {
    width: 60px;
    min-width: 60px;
    font-size: 11px;
  }

}





      </style>
    `;

    // Reemplazar el contenido de "contenido-maestro" con la tabla
   document.getElementById('contenido-maestro').innerHTML = tablaAsistenciaGeneral;



cargarGestionesEstudianteIngresos();
// 🔄 Actualización automática cada 30 segundos
setInterval(() => {
  actualizarAsistenciaMesActualIngresos();
}, 20000); // cada 20 segundos

// ============================
// EVENTOS
// ============================

// Cambio de gestión
document.getElementById("selectGestionIngresos")
  ?.addEventListener("change", () => {
    const mes = parseInt(document.getElementById("selectMesesEstudianteIngresos")?.value);
    if (isNaN(mes)) return;

    generarCalendarioMesEstudianteIngresos(mes);
    actualizarAsistenciaMesActualIngresos();
  });

// ✅ Cambio de mes (AQUÍ ESTÁ LA CLAVE)
document.getElementById("selectMesesEstudianteIngresos")
  ?.addEventListener("change", (e) => {
    const mes = parseInt(e.target.value);
    if (isNaN(mes)) return;

    generarCalendarioMesEstudianteIngresos(mes);
    actualizarAsistenciaMesActualIngresos();
  });


window.addEventListener("resize", () => {
    const gestion = document.getElementById("selectGestionIngresos")?.value;
 
});

// ============================
// Cargar materias al seleccionar curso
// ============================



function cargarGestionesEstudianteIngresos() {
  const ci = localStorage.getItem("user_ci");
  const idEst = localStorage.getItem("IdEst");
  if (!ci || !idEst) return;

  const params = new URLSearchParams({
    accion: "gestiones_estudiante",
    CI: ci,
    IdEst: idEst
  });

  fetch("api/gestiones_estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params
  })
  .then(res => res.json())
  .then(data => {
    const selectGestion = document.getElementById("selectGestionIngresos");
    const selectMes = document.getElementById("selectMesesEstudianteIngresos");

    selectGestion.innerHTML = "";

    if (!data.resp || !data.gestiones?.length) {
      selectGestion.innerHTML = `<option>No hay gestiones</option>`;
      return;
    }

    const anioActual = String(new Date().getFullYear());
    const mesActual  = String(new Date().getMonth());

    const gestionSeleccionada = data.gestiones.includes(Number(anioActual))
      ? anioActual
      : String(data.gestiones[0]);

    data.gestiones.forEach(g => {
      const curso = data.cursos_por_gestion?.[g] || "Sin curso";

      const op = document.createElement("option");
      op.value = g;
      op.textContent = `${g} (${curso})`;

      if (String(g) === gestionSeleccionada) {
        op.selected = true;
      }

      selectGestion.appendChild(op);
    });

    // 🔹 TU LÓGICA ORIGINAL (NO TOCADA)
    if (selectMes && gestionSeleccionada === anioActual) {
      selectMes.value = mesActual;
      generarCalendarioMesEstudianteIngresos(parseInt(mesActual));
      setTimeout(actualizarAsistenciaMesActualIngresos, 200);
    }
  })
  .catch(err => console.error("Error cargando gestiones:", err));
}



}



let cantidadRegistrosAnterior = 0;






async function actualizarAsistenciaMesActualIngresos() {

  const mes = parseInt(document.getElementById("selectMesesEstudianteIngresos").value);
  const gestion = parseInt(document.getElementById("selectGestionIngresos").value);

  if (isNaN(mes) || isNaN(gestion)) return;

  const ci = localStorage.getItem("user_ci");
  const idEst = localStorage.getItem("IdEst");

  if (!ci || !idEst) return;

  generarCalendarioMesEstudianteIngresos(mes);

  try {

    const params = new URLSearchParams({
      accion: "asistencia_general_estudiante",
      CI: ci,
      IdEst: idEst,
      mes: mes,
      gestion: gestion
    });

    const res = await fetch("api/asistencia_general_estudiante", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });

    const data = await res.json();

    if (!data.resp) return;

    // 🔢 Cantidad actual
    const cantidadActual = data.data.length;

    // 🔔 Detectar nuevos registros
    if (
      cantidadRegistrosAnterior !== 0 &&
      cantidadActual > cantidadRegistrosAnterior
    ) {

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Nueva asistencia registrada',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
      });

    }

    // 🔄 Guardar nueva cantidad
    cantidadRegistrosAnterior = cantidadActual;

    // 🔥 Guardar registros
    registrosAsistenciaActual = data.data;

    pintarAsistenciaEnCalendario(data.data);

    setTimeout(() => {
      mostrarSwalHoyAutomatico();
    }, 300);

  } catch (error) {
    console.error("Error cargando asistencia:", error);
  }
}



function pintarAsistenciaEnCalendario(registros) {

  registros.forEach(reg => {

    const fecha = reg.fecha;

    // 🔹 ENTRADA (sombra amarilla)
    if (reg.entrada) {
      const celdaEntrada = document.querySelector(
        `td[data-fecha="${fecha}"][data-tipo="entrada"]`
      );

      if (celdaEntrada) {
        celdaEntrada.textContent = reg.entrada.substring(0,5);

        celdaEntrada.style.boxShadow = "inset 0 0 8px rgba(255, 193, 7, 0.8)";
        celdaEntrada.style.borderRadius = "6px";
        celdaEntrada.style.fontWeight = "normal";
      }
    }

    // 🔹 SALIDA (sombra celeste)
    if (reg.salida) {
      const celdaSalida = document.querySelector(
        `td[data-fecha="${fecha}"][data-tipo="salida"]`
      );

      if (celdaSalida) {
        celdaSalida.textContent = reg.salida.substring(0,5);

        celdaSalida.style.boxShadow = "inset 0 0 8px rgba(13, 202, 240, 0.8)";
        celdaSalida.style.borderRadius = "6px";
        celdaSalida.style.fontWeight = "normal";
      }
    }

  });

}





function generarCalendarioMesEstudianteIngresos(mesSeleccionado) {
  const anio = parseInt(document.getElementById("selectGestionIngresos").value);
  const tbody = document.getElementById("tabla-asistencia-estudiante-ingresos");

  tbody.innerHTML = "";
  estructuraCalendario = []; // 🔥 reset

  const primerDiaMes = new Date(anio, mesSeleccionado, 1);
  const ultimoDiaMes = new Date(anio, mesSeleccionado + 1, 0);

  let inicioSemana = primerDiaMes.getDay();
  inicioSemana = inicioSemana === 0 ? 6 : inicioSemana - 1;

  let semana = [];

  // 🔹 Mes anterior
  for (let i = inicioSemana - 1; i >= 0; i--) {
    const fecha = new Date(anio, mesSeleccionado, -i);
    semana.push({ fecha, esDelMes: false });
  }

  // 🔹 Mes actual
  for (let dia = 1; dia <= ultimoDiaMes.getDate(); dia++) {
    const fecha = new Date(anio, mesSeleccionado, dia);
    semana.push({ fecha, esDelMes: true });

    if (semana.length === 7) {
      estructuraCalendario.push(...semana); // ✅ guardar
      renderSemanaSoloFechasIngresos(tbody, semana);
      semana = [];
    }
  }

  // 🔹 Mes siguiente
  let extra = 1;
  while (semana.length && semana.length < 7) {
    const fecha = new Date(anio, mesSeleccionado + 1, extra++);
    semana.push({ fecha, esDelMes: false });
  }

  if (semana.length) {
    estructuraCalendario.push(...semana); // ✅ guardar
    renderSemanaSoloFechasIngresos(tbody, semana);
  }
}

function renderSemanaSoloFechasIngresos(tbody, semana) {

  const filaFechas = document.createElement("tr");
  const filaEntrada = document.createElement("tr");
  const filaSalida = document.createElement("tr");

  // Primera columna
  filaFechas.innerHTML = `<td style="background-color:#198754; color:white;"
></td>`;
  filaEntrada.innerHTML = `<td class="fw-normal"><strong class="fw-normal">Entrada</strong></td>`;
  filaSalida.innerHTML = `<td class="fw-normal"><strong class="fw-normal">Salida</strong></td>`;

  const hoy = new Date();
  const hoyKey = `${hoy.getFullYear()}-${hoy.getMonth()}-${hoy.getDate()}`;

  semana.forEach(dia => {

    const fechaKey = `${dia.fecha.getFullYear()}-${dia.fecha.getMonth()}-${dia.fecha.getDate()}`;

// 🔹 FILA FECHA
const tdFecha = document.createElement("td");
tdFecha.textContent = formatearFechaIngresos(dia.fecha);

// 🔥 DISEÑO FIJO VERDE
tdFecha.style.backgroundColor = "#198754";
tdFecha.style.color = "white";
tdFecha.style.fontWeight = "600";
tdFecha.style.fontWeight = "normal";

// ⭐ Si es hoy, lo resaltamos diferente
if (dia.esDelMes && fechaKey === hoyKey) {
  tdFecha.style.backgroundColor = "#ffc107";
  tdFecha.style.color = "#000";
}

filaFechas.appendChild(tdFecha);


if (dia.esDelMes) {

  const fechaISO = `${dia.fecha.getFullYear()}-${String(dia.fecha.getMonth()+1).padStart(2,"0")}-${String(dia.fecha.getDate()).padStart(2,"0")}`;

  tdFecha.style.cursor = "pointer";

  tdFecha.addEventListener("click", () => {
    mostrarDetalleDia(fechaISO);
  });

}

    // 🔹 FILA ENTRADA
    const tdEntrada = document.createElement("td");
    tdEntrada.textContent = "-";
    tdEntrada.dataset.fecha = dia.esDelMes
      ? `${dia.fecha.getFullYear()}-${String(dia.fecha.getMonth()+1).padStart(2,"0")}-${String(dia.fecha.getDate()).padStart(2,"0")}`
      : "";
    tdEntrada.dataset.tipo = "entrada";
    filaEntrada.appendChild(tdEntrada);

    // 🔹 FILA SALIDA
    const tdSalida = document.createElement("td");
    tdSalida.textContent = "-";
    tdSalida.dataset.fecha = tdEntrada.dataset.fecha;
    tdSalida.dataset.tipo = "salida";
    filaSalida.appendChild(tdSalida);

  });

  tbody.appendChild(filaFechas);
  tbody.appendChild(filaEntrada);
  tbody.appendChild(filaSalida);
}




function formatearFechaIngresos(fecha) {
  return `${String(fecha.getDate()).padStart(2, "0")}/${String(fecha.getMonth() + 1).padStart(2, "0")}`;
}



function mostrarDetalleDia(fechaISO) {

  const registro = registrosAsistenciaActual.find(r => r.fecha === fechaISO);

  const entrada = registro?.entrada 
    ? registro.entrada.substring(0,5) 
    : "Sin registro";

  const salida = registro?.salida 
    ? registro.salida.substring(0,5) 
    : "Sin registro";

  // 🔥 Convertir fecha ISO a objeto Date
  const fechaObj = new Date(fechaISO + "T00:00:00");

  // 🔥 Obtener nombre del día en español
  const dias = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const nombreDia = dias[fechaObj.getDay()];

  // 🔥 Formato bonito
  const dia = String(fechaObj.getDate()).padStart(2,"0");
  const mes = String(fechaObj.getMonth()+1).padStart(2,"0");
  const anio = fechaObj.getFullYear();

  Swal.fire({
    title: `📅 ${nombreDia} ${dia}/${mes}/${anio}`,
    html: `
      <div style="text-align:center; padding:10px;">
        
        <div style="
          background:rgba(255,193,7,0.15);
          padding:15px;
          border-radius:10px;
          margin-bottom:12px;
        ">
          <div style="font-size:14px; color:#856404;">🟡 Entrada</div>
          <div style="font-size:26px; font-weight:600;">
            ${entrada}
          </div>
        </div>

        <div style="
          background:rgba(13,202,240,0.15);
          padding:15px;
          border-radius:10px;
        ">
          <div style="font-size:14px; color:#055160;">🔵 Salida</div>
          <div style="font-size:26px; font-weight:600;">
            ${salida}
          </div>
        </div>

      </div>
    `,
    confirmButtonText: "Cerrar",
    confirmButtonColor: "#198754",
    width: 420
  });

}



function mostrarSwalHoyAutomatico() {

  const hoy = new Date();

  const fechaISO = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,"0")}-${String(hoy.getDate()).padStart(2,"0")}`;

  const mesSeleccionado = parseInt(document.getElementById("selectMesesEstudianteIngresos")?.value);
  const gestionSeleccionada = parseInt(document.getElementById("selectGestionIngresos")?.value);

  if (
    hoy.getMonth() === mesSeleccionado &&
    hoy.getFullYear() === gestionSeleccionada
  ) {
    mostrarDetalleDia(fechaISO);
  }

}



window.cargarestudiante = cargarestudiante;
