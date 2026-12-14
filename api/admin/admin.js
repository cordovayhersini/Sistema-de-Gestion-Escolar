
function cargaradministrador(){
let TK=`
    <section class="d-flex">
      <!-- Menú a la izquierda -->
      <div class="bg-info text-white p-3 shadow menu-lateral" style="height: 100vh;">
        <ul class="list-unstyled">
      
         <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold " href="control.html">
                <img src="../../api/res/hacker.png" alt="Maestro">
                <span>Cuenta</span>
            </a>
          </li>

  <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="generarCredencial()">
                <img src="../../api/res/ad1.png" alt="Maestro">
                <span>Credencial</span>
            </a>
          </li>

<div class="menu-izquierdo-celeste">

<li class="nav-item mb-3 submenu-container">
    <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="auditoriaadmin()">
        <img src="../../api/res/auditoria.png" alt="Estudiantes">
        <span>Auditoria</span>
    </a>
    <ul class="submenu">
     <li>
            <a class="text- w-100 mb-2 nav-link-pq" href="#" onclick="accesosadmin()">
                <img src="../../api/res/registro.png" alt="Registro">
                <span>Accesos</span>
            </a>
        </li>
        <li>
            <a class="text- w-100 mb-2 nav-link-pq" href="#" onclick="notasadmin()">
                <img src="../../api/res/notas.png" alt="Notas">
                <span>Notas</span>
            </a>
        </li>
        <li>
            <a class="text- w-100 mb-2 nav-link-pq" href="#" onclick="asistenciaadmin()">
                <img src="../../api/res/asistencia.png" alt="Asistencia">
                <span>Asistencia</span>
            </a>
        </li>
        <li>
            <a class="text- w-100 mb-2 nav-link-pq" href="#" onclick="kardexadmin()">
                <img src="../../api/res/kardex.png" alt="Kardex">
                <span>Kardex</span>
            </a>
        </li>
    </ul>
</li>



 
<li class="nav-item mb-3 submenu-container">
    <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="servidoradmin()">
        <img src="../../api/res/servidor.png" alt="Servidor">
        <span>Servidor</span>
    </a>
    <ul class="submenu">
     <li>
            <a class="text- w-100 mb-2 nav-link-pq" href="#" onclick="registroProfesor()">
                <img src="../../api/res/registro.png" alt="Registro">
                <span>Registro</span>
            </a>
        </li>
        
    </ul>
</li>


      <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="sqladmin()">
               <img src="../../api/res/sql.png" alt="Sql">
               <span>Sql</span>
            </a>
          </li>
      <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="copiasadmin()">
               <img src="../../api/res/copia-seguridad.png" alt="Copias">
               <span>Copias</span>
            </a>
          </li>

<li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="verificacionadmin()">
               <img src="../../api/res/verificacion.png" alt="Verificacion">
               <span>Verificacion</span>
            </a>
          </li>

   <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="customadmin()">
               <img src="../../api/res/customizacion.png" alt="Periodo">
               <span>Custom</span>
            </a>
          </li>



   <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="bloqueosadmin()">
               <img src="../../api/res/bloqueo.png" alt="Bloqueo">
               <span>Bloqueos</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="#" onclick="comprobantesadmin()">
                <img src="../../api/res/controlpagos.png" alt="Comunicados">
                <span>Comprobantes</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link fw-semibold" href="../../inicio.html">
                <img src="../../api/res/cerrar.png" alt="Cerrar">
                <span>Cerrar</span>
            </a>
          </li>
        </ul>
  </div>
      </div>

      <!-- Contenido principal (NO SE MUEVE) -->
      <div class="contenido flex-grow-1 p-3">
      
        <!-- Navbar superior -->
        <section class="bg-white shadow p-3 navbar-superior">
          <div class="d-flex justify-content-end align-items-center">
            <img src="../../api/res/ad1.png" alt="Maestro" style="width: 30px; height: 30px; margin-right: 10px;">
   <div class="info-secretaria  ">
      <span id="nombrescompletos">Cargando..</span>
      <span class="separador">|</span>
      <span id="cargo">Secretaría</span>
    </div>

    <!-- Botón menú móvil -->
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
    <h2 class="mt-3 titu display-5">Bienvenido Administrador</h2>
  </div>

  <!-- Foto y cards de nombre/apellido en fila -->
  <div class="row align-items-start ">
    <!-- Foto perfil -->
    <div class="col-md-2">
      <img id="fotoPerfil" src="../../api/res/hacker.png" alt="Foto de perfil" class="shadow perfil-img mb-3" >
    </div>
  <div class="col-md-4 ">
      <div class="card shadow h-100 mb-3">
            <div class="card-body">
              <h6 class="text-info"><i class="bi bi-person"></i> Nombres:</h6>
              <h5 id="nombre1">Cargando...</h5>
            </div>
          </div>
      <div class="card shadow h-100 mb-3">
            <div class="card-body">
              <h6 class="text-info"><i class="bi bi-person"></i> Apellido:</h6>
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
              <h6 class="text-info"><i class="bi bi-person"></i> Cargo:</h6>
              <h5 id="cargo1">Cargando...</h5>
            </div>
          </div>
        </div>

        <div class="col-12 mb-3">
          <div class="card shadow h-100">
            <div class="card-body">
              <h6 class="text-info"><i class="bi bi-person-badge"></i> Carnet de Identidad:</h6>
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
          <h6 class="text-info"><i class="bi bi-briefcase"></i> Correo Electronico:</h6>
          <h5 id="correo">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Género -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-gender-ambiguous"></i> Género:</h6>
          <h5 id="genero">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Celular Personal -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-phone"></i> Celular Personal:</h6>
          <h5 id="celular">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Celular Familiar -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-telephone"></i> Celular de un Familiar:</h6>
          <h5 id="celfam">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Fecha de Nacimiento -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-calendar-heart"></i> Fecha de Nacimiento:</h6>
          <h5 id="fechn">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Fecha de Registro -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-calendar-check"></i> Fecha de Registro:</h6>
          <h5 id="fechr">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Dirección -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-geo-alt"></i> Dirección:</h6>
          <h5 id="direccion">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Materias -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-info"><i class="bi bi-journal-text"></i> Materias:</h6>
          <ul id="materias" class="list-group">
            <li class="list-group-item">Cargando materias...</li>
          </ul>
        </div>
      </div>
    </div>
<button class="btn btn-info" onclick="generarCredencial()">Generar Credencial</button>

  </div>
</div>




    <!-- Columna derecha: Imagen -->
   <!-- Columna derecha: Imagen -->
<div class="col-lg-4 d-flex align-items-center justify-content-center imagen-s" id="contenedor-imagen-s">
  <img src="../../api/res/cloudy_admin_png.png" class="img-fluid rounded" alt="Imagen Estudiante" style="max-height: 800px;">
</div>

  </div>
</div>






<!-- MENÚ MÓVIL SECRETARÍA -->
<div class="offcanvas offcanvas-start glassy-blue rounded-end-5 d-lg-none"
     tabindex="-1"
     id="menuMovil">

  <!-- HEADER -->
  <div class="offcanvas-header flex-column text-center border-bottom border-info-subtle position-relative">
    <h5 class="offcanvas-title-modern mb-1">Menú Administrativo</h5>
    <p class="small text-light opacity-75 mb-2">Gestión académica</p>

    <button type="button"
            class="btn-close btn-close-white position-absolute end-0 me-3 mt-2"
            data-bs-dismiss="offcanvas"></button>
  </div>

  <!-- BODY -->
  <div class="offcanvas-body d-flex flex-column justify-content-between">

    <ul class="navbar-nav fs-6">

      <!-- CUENTA -->
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           href="control.html">
          <i class="bi bi-person-circle"></i>
          <span>Cuenta</span>
        </a>
      </li>

      <!-- CREDENCIAL -->
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="generarCredencial()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-person-badge-fill"></i>
          <span>Credencial</span>
        </a>
      </li>

      <!-- ESTUDIANTES -->
      <li class="nav-item mt-3">
        <div class="off-section-link text-info fw-semibold small">
          👨‍🎓 ESTUDIANTES
        </div>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 off-sub"
           onclick="registroestudiante()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-clipboard-check"></i>
          <span>Inscripción</span>
        </a>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 off-sub"
           onclick="notassecretaria()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-journal-text"></i>
          <span>Notas</span>
        </a>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 off-sub"
           onclick="asistenciaestudiante()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-calendar-check-fill"></i>
          <span>Asistencia</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 off-sub"
           onclick="kardexsecretaria()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-archive-fill"></i>
          <span>Kardex</span>
        </a>
      </li>

      <!-- MAESTROS -->
      <li class="nav-item mt-3">
        <div class="off-section-link text-info fw-semibold small">
          👨‍🏫 MAESTROS
        </div>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 off-sub"
           onclick="registroProfesor()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-person-plus-fill"></i>
          <span>Registro</span>
        </a>
      </li>

      <!-- GESTIÓN -->
      <li class="nav-item mt-3">
        <div class="off-section-link text-info fw-semibold small">
          ⚙️ GESTIÓN
        </div>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="secretariacursos()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-book-fill"></i>
          <span>Cursos</span>
        </a>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="secretariamaterias()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-journal-bookmark-fill"></i>
          <span>Materias</span>
        </a>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="relacionessecre()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-diagram-3-fill"></i>
          <span>Relaciones</span>
        </a>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="periodoEstudio()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-calendar-range-fill"></i>
          <span>Periodos</span>
        </a>
      </li>

      <li class="nav-item">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="rankingestudiantes()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-trophy-fill"></i>
          <span>Ranking</span>
        </a>
      </li>

      <li class="nav-item mb-3">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="comunicadosestudiante()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-megaphone-fill"></i>
          <span>Comunicados</span>
        </a>
      </li>

      <!-- CERRAR -->
      <li class="nav-item pt-3 border-top border-info-subtle">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 text-danger"
           href="inicio.html">
          <i class="bi bi-box-arrow-right"></i>
          <span>Cerrar sesión</span>
        </a>
      </li>

    </ul>

    <!-- FOOTER -->
    <div class="text-center mt-4">
      <img src="../../api/res/logo1.png" class="offcanvas-logo mb-2" alt="Logo" style="width:7rem">
      <h6 class="text-info fw-semibold mb-1">Unidad Educativa</h6>
      <p class="small text-secondary mb-0">Walter Alpire Durán</p>
    </div>

  </div>
</div>


   </section>
<style>


/* SECCIONES */
.off-section-link {
  letter-spacing: 1px;
  padding: 0.4rem 0.8rem;
  opacity: 0.85;
}

/* SUBOPCIONES */
.off-sub {
  padding-left: 1.5rem !important;
  font-size: 0.95rem;
}

/* ICONOS TEXTO */
.off-link2 span {
  font-weight: 500;
}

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


  .info-secretaria {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
}

 

/* =========================
   RESPONSIVE PERFIL / NAVBAR
========================= */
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

/* =========================
   INFO USUARIO (ESTUDIANTE)
========================= */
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
    border-radius: 999px;
    font-size: 0.9rem;
    gap: 6px;
    white-space: nowrap;
    justify-content: center;
  }
}

/* =========================
   GRID DE MATERIAS
========================= */
.materias-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
}

.materias-grid {
  border: none;
  border-bottom: 1px solid #dee2e6;
  padding: 8px 12px;
  background: #fff;
  transition: background 0.2s;
}

.materias-grid .list-group-item:hover {
  background: #f1f1f1;
}

.list-group-item {
  background: rgba(11, 18, 32, 0.9);
  color: #e5e7eb;
  border: 1px solid rgba(56,189,248,0.12);
}

.list-group-item:hover {
  background: rgba(56,189,248,0.15);
}


.materias-grid .list-group-item:last-child {
  border-bottom: none;
}

/* =========================
   MENÚ LATERAL
========================= */
.menu-izquierdo-celeste {
  position: relative;
  z-index: 9999;
}

/* =========================
   TÍTULOS
========================= */
.titu {
  color: #38bdf8;
  letter-spacing: 4px;
  text-shadow: 0 0 10px rgba(56,189,248,0.6);
  font-weight: 700;
}

.titulo-bienvenida {
  font-weight: bold;
  color: #333;
}

/* =========================
   PERFIL IMAGEN (USO GLOBAL)
========================= */
.perfil-img {
  width: 100%;
  max-width: 200px;
  height: 13rem;
  border-radius: 10%;
  object-fit: cover;
  box-shadow: 0 5px 15px rgba(0, 191, 255, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: inline-block;


  border: 2px solid rgba(56,189,248,0.4);
  box-shadow: 0 0 20px rgba(56,189,248,0.45);


}

.perfil-img:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.6);
  filter: drop-shadow(0 0 6px rgba(0, 123, 255, 0.7));
}

/* =========================
   CARDS (ESTUDIANTE + ADMIN)
========================= */
.card {
  background: rgba(11, 18, 32, 0.85);
  border: 1px solid rgba(56,189,248,0.15);
  color: #e5e7eb;
  border-radius: 18px;
  backdrop-filter: blur(12px);
  transition: 0.3s ease;
}

.card h6 {
  color: #94a3b8;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 0 22px rgba(56,189,248,0.55);
}

  h5 {
  color: #f8fafc;
  font-weight: 600;
}


</style>

`;


   // ==============================
// VALIDAR SESIÓN ADMIN
// ==============================

let idAdmin = localStorage.getItem("IdAdmin");
let adminCI = localStorage.getItem("AdminCI");
let adminCorreo = localStorage.getItem("AdminCorreo");
let userCargo = localStorage.getItem("user_cargo");

// ❌ Si no hay sesión Admin → login
if (!idAdmin || !adminCI || userCargo !== "Admin") {
    window.location.href = "login.html";
}

// ==============================
// CARGAR PLANTILLA ADMIN
// ==============================

document.getElementById('C1').innerHTML = TK;

// Mostrar cargo
document.getElementById('cargo').innerText  = userCargo ?? 'No disponible';
document.getElementById('cargo1').innerText = userCargo ?? 'No disponible';

// Mostrar CI
document.getElementById('ci').innerText = adminCI ?? 'CI no disponible';

// ==============================
// OBTENER DATOS ADMIN
// ==============================

obtenerDatosAdmin();

function obtenerDatosAdmin() {

    fetch('../../api/mostrar_admin_unico', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            IdAdmin: idAdmin,
            ci: adminCI
        })
    })
    .then(res => res.json())
    .then(data => {

        if (!data.resp) {
            console.error(data.msg);
            return;
        }

        let admin = data.admin;

        // 🔹 Nombre completo
        let nombreCompleto = admin.Nombre + ' ' + admin.Apellido;

        document.getElementById('nombre1').innerText = admin.Nombre;
        document.getElementById('nombrescompletos').innerText = nombreCompleto;
        document.getElementById('apellidos').innerText = admin.Apellido;

        // 🔹 Datos personales
        document.getElementById('correo').innerText    = admin.Correo;
        document.getElementById('genero').innerText    = admin.Genero ?? 'No disponible';
        document.getElementById('celular').innerText   = admin.Celular ?? 'No disponible';
        document.getElementById('direccion').innerText = admin.Direccion ?? 'No disponible';

        // 🔹 Fechas
        document.getElementById('fechn').innerText = admin.Fech_Nac ?? 'No disponible';
        document.getElementById('fechr').innerText = admin.Fech_Reg ?? 'No disponible';

    })
    .catch(err => {
        console.error("Error al obtener datos del admin:", err);
    });
}



}



function auditoriaadmin()
{
 let contenido = `
<br><br>
<div class="mt-4">
  <h4 class="mb-4 titu text-center">Auditoría del Sistema</h4>

  <div class="container d-flex justify-content-between align-items-start flex-wrap gap-3">

    <!-- 🔹 Filtros -->
    <div class="d-flex gap-2 flex-wrap">

      <select id="selectAccion" class="form-select rounded-3 select-desactivado" style="width:150px;">
        <option value="todos">Todas las acciones</option>
        <option value="INSERT">Inserciones</option>
        <option value="UPDATE">Modificaciones</option>
        <option value="DELETE">Eliminaciones</option>
      </select>

      <select id="selectTabla" class="form-select rounded-3 select-desactivado" style="width:150px;">
        <option value="todas">Todas las tablas</option>
      </select>

      <input type="text" id="buscarUsuario" class="form-control rounded-3 select-desactivado" 
      placeholder="Buscar usuario o CI..." style="width:200px;">

      <input type="date" class="select-desactivado rounded-3" id="fechaFiltro">

    </div>
  </div>

  <!-- 🔹 Tabla Auditoría -->
  <div class="table-responsive mt-3">
    <table class="table table-bordered text-center tabla-notas">
      <thead class="thead-dark">
        <tr>
          <th>ID</th>
          <th>CI</th>
          <th>Nombre</th>

          <th>Rol</th>
          <th>Tabla</th>
          <th>Acción</th>
          <th>Fecha</th>
          <th>IP</th>
          <th>Registro</th>
          
        </tr>
      </thead>
   <tbody id="tabla-auditoria-body">
  <tr class="fila-auditoria">
    <td>1</td>
    <td>1234567</td>
    <td>Carlos Pérez</td>
    <td>Secretaria</td>
    <td>estudiantes</td>
    <td>UPDATE</td>
    <td>2026-02-04 20:30</td>
    <td>192.168.1.10</td>
    <td>Modificación</td>
  </tr>
</tbody>

    </table>
  </div>
</div>

<style>

.fila-auditoria {
  cursor: pointer;
  transition: all .2s ease-in-out;
}

.fila-auditoria:hover {
  background: rgba(13, 110, 253, 0.12);
  transform: scale(1.005);
}


.titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2rem; }
.table thead th { background-color:#198754; color:white; vertical-align:middle; }
.select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }
</style>
`;

document.getElementById("contenido-maestro").innerHTML = contenido;


document.addEventListener("click", function(e) {
  const fila = e.target.closest(".fila-auditoria");
  if (!fila) return;

  // Simulación de datos (luego vendrá DB)
  const datosAntes = {
    nombre: "Carlos Pérez",
    curso: "3A",
    estado: "Activo",
    telefono: "7777777"
  };

  const datosDespues = {
    nombre: "Carlos Pérez",
    curso: "4A",
    estado: "Activo",
    telefono: "7777777"
  };

  verDetalleAuditoria(datosAntes, datosDespues);
});

function verDetalleAuditoria(antes, despues) {
  Swal.fire({
    title: "Auditoría - Vista Técnica",
    width: 950,
    background: "#0f172a",
    color: "#e5e7eb",
    html: `
      <div style="text-align:left; font-family:monospace;">

        <h6 style="color:#f87171;">📄 DATOS ANTERIORES</h6>
        <pre style="background:#020617; color:#e2e8f0; padding:12px; border-radius:8px; max-height:220px; overflow:auto;">
${JSON.stringify(antes, null, 2)}
        </pre>

        <h6 style="color:#4ade80;" class="mt-3">🆕 DATOS NUEVOS</h6>
        <pre style="background:#020617; color:#e2e8f0; padding:12px; border-radius:8px; max-height:220px; overflow:auto;">
${JSON.stringify(despues, null, 2)}
        </pre>

      </div>
    `,
    confirmButtonText: "Cerrar",
    confirmButtonColor: "#0d6efd"
  });
}




}





window.cargaradministrador = cargaradministrador;
