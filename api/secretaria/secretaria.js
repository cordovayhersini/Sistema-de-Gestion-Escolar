
function cargarsecretaria(){
let TK=`
    <section class="d-flex">
      <!-- Menú a la izquierda -->
      <div class="bg-info text-white p-3 shadow menu-lateral" style="height: 100vh;">
        <ul class="list-unstyled">
      
         <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="control.html">
                <img src="api/res/ad1.png" alt="Maestro">
                <span>Cuenta</span>
            </a>
          </li>



<div class="menu-izquierdo-celeste">

<li class="nav-item mb-3 submenu-container">
    <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="listaestudiantes()">
        <img src="api/res/est.png" alt="Estudiantes">
        <span>Estudiantes</span>
    </a>
    <ul class="submenu">
     <li>
            <a class="text-dark w-100 mb-2 nav-link-pq" href="#" onclick="registroestudiante()">
                <img src="api/res/registro.png" alt="Registro">
                <span>Inscripcion</span>
            </a>
        </li>
        <li>
            <a class="text-dark w-100 mb-2 nav-link-pq" href="#" onclick="notassecretaria()">
                <img src="api/res/notas.png" alt="Notas">
                <span>Notas</span>
            </a>
        </li>
        <li>
            <a class="text-dark w-100 mb-2 nav-link-pq" href="#" onclick="asistenciaestudiante()">
                <img src="api/res/asistencia.png" alt="Asistencia">
                <span>Asistencia</span>
            </a>
        </li>

        <li>
            <a class="text-dark w-100 mb-2 nav-link-pq" href="#" onclick="kardexsecretaria()">
                <img src="api/res/kardex.png" alt="Kardex">
                <span>Kardex</span>
            </a>
        </li>


  <li>
            <a class="text-dark w-100 mb-2 nav-link-pq" href="#" onclick="registrosentradasalida()">
                <img src="api/res/qr.png" alt="Registros">
                <span>EntradasQR</span>
            </a>
        </li>


    </ul>
</li>



 
<li class="nav-item mb-3 submenu-container">
    <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="listamaestros()">
        <img src="api/res/maestro.png" alt="Maestro">
        <span>Maestros</span>
    </a>

</li>


<li class="nav-item mb-3 submenu-container">
    <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="registroProfesor()">
        <img src="api/res/bloqueo.png" alt="Lectores">
        <span>Lectores</span>
    </a>

</li>



      <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="secretariacursos()">
               <img src="api/res/curso.png" alt="Cursos">
               <span>Cursos</span>
            </a>
          </li>
      <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="secretariamaterias()">
               <img src="api/res/materias.png" alt="Materias">
               <span>Materias</span>
            </a>
          </li>

<li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="relacionessecre()">
               <img src="api/res/relacion.png" alt="Relacion">
               <span>Relaciones</span>
            </a>
          </li>

   <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="periodoEstudio()">
               <img src="api/res/calendario.png" alt="Periodo">
               <span>Periodos</span>
            </a>
          </li>



   <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="rankingestudiantes()">
               <img src="api/res/ranking.png" alt="Ranking">
               <span>Ranking</span>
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
      </div>

      <!-- Contenido principal (NO SE MUEVE) -->
      <div class="contenido flex-grow-1 p-3">
      
        <!-- Navbar superior -->
        <section class="bg-white shadow p-3 navbar-superior">
          <div class="d-flex justify-content-end align-items-center">
            <img src="api/res/ad1.png" alt="Maestro" style="width: 30px; height: 30px; margin-right: 10px;">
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
    <h2 class="mt-3 titu display-5">Bienvenido</h2>
  </div>

  <!-- Foto y cards de nombre/apellido en fila -->
  <div class="row align-items-start ">
    <!-- Foto perfil -->
    <div class="col-md-2">
      <img id="fotoPerfil" src="api/res/carnet.png" alt="Foto de perfil" class="shadow perfil-img mb-3" >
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
              <h5 id="cargo1">Cargando...</h5>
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
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-calendar-heart"></i> Fecha de Nacimiento:</h6>
          <h5 id="fechn">Cargando...</h5>
        </div>
      </div>
    </div>

    <!-- Fecha de Registro -->
    <div class="col-md-6 mb-4">
      <div class="card shadow h-100">
        <div class="card-body">
          <h6 class="text-muted"><i class="bi bi-calendar-check"></i> Fecha de Registro:</h6>
          <h5 id="fechr">Cargando...</h5>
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
  <img src="api/res/211.png" class="img-fluid rounded" alt="Imagen Estudiante" style="max-height: 500px;">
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
          <span>Lectores</span>
        </a>
      </li>

  <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2 off-sub"
           onclick="registrosentradasalida()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-person-plus-fill"></i>
          <span>EntradasQR</span>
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
      <img src="api/res/logo1.png" class="offcanvas-logo mb-2" alt="Logo" style="width:7rem">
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

.materias-grid .list-group-item {
  border: none;
  border-bottom: 1px solid #dee2e6;
  padding: 8px 12px;
  background: #fff;
  transition: background 0.2s;
}

.materias-grid .list-group-item:hover {
  background: #f1f1f1;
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
  color: #007bff;
  animation: fadeInDown 1s ease forwards;
  letter-spacing: 4px;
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
  border-radius: 15px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.6);
  filter: drop-shadow(0 0 6px rgba(0, 123, 255, 0.7));
}

</style>

`;


    document.getElementById('C1').innerHTML = TK;

let idSecretaria = localStorage.getItem('IdSecretaria');
let userCI       = localStorage.getItem('user_ci');
let userCargo    = localStorage.getItem('user_cargo');

if (!localStorage.getItem('IdSecretaria') || !localStorage.getItem('user_ci')) {
    window.location.href = "login.html";
}
document.getElementById('C1').innerHTML = TK;

document.getElementById('cargo').innerText  = userCargo ?? 'No disponible';
document.getElementById('cargo1').innerText = userCargo ?? 'No disponible';

document.getElementById('ci').innerText = userCI ?? 'CI no disponible';

obtenerDatosSecretaria();

function obtenerDatosSecretaria() {

    fetch('api/mostrar_secretaria_unico', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            IdSecretaria: idSecretaria,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        if (!data.resp) {
            console.error(data.msg);
            return;
        }

        let secretaria = data.secretaria;

        // 🔹 Nombre completo
        let nombreCompleto = secretaria.Nombre + ' ' + secretaria.Apellido;

        document.getElementById('nombre1').innerText = secretaria.Nombre;
        document.getElementById('nombrescompletos').innerText = nombreCompleto;
        document.getElementById('apellidos').innerText = secretaria.Apellido;

        // 🔹 Datos personales
        document.getElementById('correo').innerText   = secretaria.Correo;
        document.getElementById('genero').innerText   = secretaria.Genero;
        document.getElementById('celular').innerText  = secretaria.Celular ?? 'No disponible';
        document.getElementById('celfam').innerText   = secretaria.Celfam ?? 'No disponible';
        document.getElementById('direccion').innerText = secretaria.Direccion ?? 'No disponible';

        document.getElementById('fechn').innerText = secretaria.Fech_Nac;
        document.getElementById('fechr').innerText = secretaria.Fech_Reg;

    })
    .catch(err => {
        console.error("Error al obtener datos de la secretaria:", err);
    });
}


}


async function generarCredencial() {

    let ci = localStorage.getItem('user_ci') || '';
    let cargo = localStorage.getItem('user_cargo') || 'Secretaria';

    // ============================
    // 1. API obtener_usuario_detallado
    // ============================
    let formData = new FormData();
    formData.append("peticion", "obtener_usuario_detallado");
    formData.append("ci", ci);
    formData.append("cargo", cargo);

    let usuario = null;

    try {
        let res = await fetch("api/obtener_usuario_detallado", {
            method: "POST",
            body: formData
        });

        let json = await res.json();
        if (json.resp) usuario = json.usuario;

    } catch (e) {
        console.log("Error API:", e);
    }

    // ============================
    // 2. DATOS
    // ============================
    let nombre = usuario ? usuario.Nombre : localStorage.getItem('user_primernombre') || '';
    let apellidos = usuario ? usuario.Apellido : localStorage.getItem('user_apellidos') || '';
    let foto = usuario && usuario.Foto ? usuario.Foto : 'api/res/carnet.png';
    let ciMostrar = usuario ? usuario.CI : ci;
    let cargoMostrar = usuario ? usuario.Cargo || "Estudiante" : cargo;
    let celularFam = usuario ? usuario.Celfam || '' : '';
    let genero = usuario ? usuario.Genero : '';
    let direccion = usuario ? usuario.Direccion || '' : '';
    let fechaNacimiento = usuario ? usuario.FechaNacimiento || '' : '';
    let fechaRegistro = usuario ? usuario.FechaRegistro || '' : '';
    let correo = usuario ? usuario.Correo || '' : '';
    let celular = usuario ? usuario.Celular || '' : '';



    let contenedor = document.getElementById("contenido-maestro");

    // ============================
    // 3. CATEGORÍAS
    // ============================
let categoriaData = {
    "Estudiante": { letra: "E", icon: "🎓", color: "#4A90E2" },
    "Maestro": { letra: "M", icon: "🧑‍🏫", color: "#27AE60" },
    "Secretaria": { letra: "S", icon: "📋", color: "#0B2D48" }, // CAMBIADO
    "Director": { letra: "D", icon: "🏛️", color: "#884EA0" },
    "Admin": { letra: "A", icon: "🖥️", color: "#C0392B" }
};


    let cat = categoriaData[cargoMostrar] || categoriaData["Estudiante"];

    // ============================
    // 4. HTML — NUEVO DISEÑO PREMIUM
    // ============================
  let cred = `
<br>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">

<style>

    /* --- TARJETA GENERAL --- */
    .cred-card {
        width: 520px;
        height: 310px;
        border-radius: 18px;
        overflow: hidden;
        font-family: 'Poppins', sans-serif !important;
        position: relative;

        /* 🎨 Fondo moderno */
        background: #ffffff;
        background-image:
            radial-gradient(circle at top left, rgba(0,0,0,0.05), transparent 60%),
            radial-gradient(circle at bottom right, rgba(0,0,0,0.06), transparent 60%),
            linear-gradient(135deg, rgba(0,0,0,0.03), transparent 70%);
        backdrop-filter: blur(3px);
    }

    /* --- CABECERA --- */
    .header {
        background: #0B2D48;
        color: white;
        padding: 8px 18px;
        display:flex;
        justify-content:space-between;
        align-items:center;
    }

    .header img {
        height: 40px;
    }

    /* --- CUERPO FRONTAL --- */
    .front-body {
        display: flex;
        padding: 18px;
        height: 250px;
        position:relative;
    }

    /* --- FOTO --- */
    .photo-box img {
        width: 135px;
        height: 170px;
        border-radius: 12px;
        object-fit: cover;
        box-shadow: 0 3px 8px rgba(0,0,0,.25);
    }

    .info-box {
        margin-left: 18px;
        font-size: 14px;
        flex: 1;
        z-index: 2;
    }

    .info-box b {
        color: #0B2D48;
    }

    /* --- BADGE CATEGORÍA --- */
    .badge-cat {
        position: absolute;
        right: 18px;
        bottom: 80px;
        width: 95px;
        height: 95px;
        border-radius: 14px;
        background: ${cat.color};
        color: white;
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        box-shadow: 0 4px 10px rgba(0,0,0,.25);
    }

    /* --- PARTE TRASERA --- */
    .back-body {
        padding: 18px;
        position:relative;
    }

    .qr-box {
        width: 150px;
        height: 150px;
        border-radius: 12px;
        background: white;
        display:flex;
        justify-content:center;
        align-items:center;
        border:2px solid #0B2D48;
        box-shadow: 0 3px 8px rgba(0,0,0,.2);
    }

</style>

<div class="container mt-4">

    <!-- PARTE FRONTAL -->
    <div class="cred-card shadow mb-4">

        <div class="header">
            <span class="fw-bold">UNIDAD EDUCATIVA WALTER ALPIRE DURÁN</span>
            <img src="api/res/logo1.png">
        </div>

        <div class="front-body">

            <div class="photo-box text-center">
                <img src="${foto}">
                <div class="mt-2 fw-bold">CI: ${ciMostrar}</div>
            </div>

            <div class="info-box">
                <p class="mb-1"><b>Nombre:</b> </p>
                <p class="mb-1">${nombre} ${apellidos}</p>

                <p class="mb-1"><b>Cargo:</b> </p>
                <p class="mb-1"> ${cargoMostrar}</p>

                <p class="mb-1"><b>Género:</b></p>
                <p class="mb-1">${genero}</p>

                <p class="mb-1" style="font-size:0.7rem;"><b> Fecha Nacimiento:</b> <b></b><b>Fecha Registro:</b></p>
                <p class="mb-1">${fechaNacimiento} ${fechaRegistro} </p>

             

            </div>

            <div class="badge-cat">
                <div style="font-size:34px ">${cat.icon}</div>
                <div style="font-size:22px; margin-top:-4px">${cat.letra}</div>
            </div>

        </div>
    </div>

    <!-- PARTE TRASERA -->
    <div class="cred-card shadow">

        <div class="header" style="background:#0B2D48;"> 
            <span class="fw-bold">IDENTIFICACIÓN QR</span>
        </div>

        <div class="back-body d-flex">

            <div class="qr-box mb-3">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${ciMostrar}">
            </div>

            <div class="ms-3 small" style="flex:1;">
                <p class="mb-1"><b>Institución:</b> Walter Alpire Durán</p>

                <p class="mb-1"><b>Correo:</b> ${correo}</p>
                <p class="mb-1"><b>Dirección:</b> ${direccion}</p>
                <p class="mb-1"><b>Celular Personal:</b> ${celular}</p>

                <p class="mb-1"><b>Celular Familiar:</b> ${celularFam}</p>

                <p class="mt-3 text-secondary" style="line-height: 1.4;">
                    Esta credencial pertenece al portador. El uso indebido puede ser sancionado.
                </p>
            </div>

        </div>
    </div>

    <div class="text-center mt-3">
        <button class="btn btn-primary" onclick="window.print()">Imprimir</button>
    </div>

</div>
`;

    contenedor.innerHTML = cred;
}


function asistenciaestudiante() {

    let tablaAsistencia = `
       <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Asistencia del Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
  <div class="d-flex gap-2 flex-wrap">


<select id="selectCursoAsistencia" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Curso</option>
</select>

<select id="selectMateriaAsistencia" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Materia</option>
</select>



  
    <input type="text" id="selectBusquedaAsistencia" class="form-control rounded-3 select-desactivado" 
placeholder="Buscar estudiante, CI o curso..." style="width:200px;"   onkeyup="buscarEstudiantesAsistencia()">

<select id="selectMeses" class="form-select select-desactivado" onchange="actualizarSemanas(); actualizarCabecera()" style="width:150px;">
  <option value="">Mes</option>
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

<select id="selectSemanas" class="form-select select-desactivado" onchange="actualizarCabecera()" style="width:150px;">
  <option value="">Semana</option>
</select>


  </div>


</div>

 <div class="table-responsive">
        <table class="table table-bordered text-center tabla-notas">
          <thead class="thead-dark" id="tabla-head">
            <tr>
<th  class="fw-normal" style="background-color: transparent; border: none;"></th>
<th class="fw-normal" style="background-color: transparent; border: none;"></th>
<th class="fw-normal" style="background-color: transparent; border: none;"></th>
<th  class="fw-normal" style="background-color: transparent; border: none;"></th>

         
              <!-- 🔹 aquí van los periodos dinámicos -->
        <th class="vertical-text fw-normal">Dia</th>

              <th class="vertical-text fw-normal">Dia</th>
              <th class="vertical-text fw-normal">Dia</th>
              <th class="vertical-text fw-normal">Dia</th>
              <th class=" vertical-text fw-normal">Dia</th>

            </tr>
      <tr>
            <th class="fw-normal">Apellido</th>
              <th class="fw-normal">Nombre</th>
              <th class="fw-normal">Curso</th>
              <th class="fw-normal">CI</th> 
    
      <th class="vertical-text fw-normal">Fecha</th>
              <th class="vertical-text fw-normal">Fecha</th>
              <th class="vertical-text fw-normal">Fecha</th>
              <th class=" vertical-text fw-normal">Fecha</th>
              <th class=" vertical-text fw-normal">Fecha</th>



      </tr>
          </thead>
          <tbody id="tabla-estudiantes-body-asistencia">
            <tr><td colspan="99">Cargando estudiantes...</td></tr>
          </tbody>
        </table>
      </div>


       <div class="" id="asistencia-datos" style="font-size: 1.1rem;"> </div> 


        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="imprimirPDFAsistencia()">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;" >
              Imprimir
            </button>
          </div>
<div class="d-flex justify-content-start bg-info rounded-5 align-items-center gap-2">
  <div class="input-group" style="width: auto;">
<select id="selectFecha" class="form-select rounded-start-3" style="width:110px;">
  <option value="">Seleccionar día...</option>
</select>

<button class="btn btn-info text-white btn-animado rounded-end-3 d-flex align-items-center gap-2" 
        onclick="InsertarAsistenciaSwal(document.getElementById('selectFecha').value)">
  <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
  Registrar
</button>

  </div>
        
</div>
    

        
      </div>

      <style>

.bg-secondary {
  background-color: #d6d6d6 !important;
  color: #555 !important;
      text-align: center;
      writing-mode: vertical-rl;
      transform: rotate(180deg);
}


.vertical-text {
  writing-mode: vertical-rl;  /* Texto de arriba a abajo */
  transform: rotate(180deg);  /* Opcional, para invertir si quieres abajo→arriba */
  text-align: center;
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

        /* Buscador animado */
        .buscador-wrapper {
          display: flex;
          align-items: center;
          position: relative;
          width: 35px;
          transition: width 0.4s ease;
        }
        .buscador-wrapper.abierto {
          width: 200px;
        }
        .buscador-input {
          padding-left: 35px; 
          border: 2px solid #ddd;
          border-radius: 25px;
          font-size: 14px;
          background-color: #fff;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
          opacity: 0;
          width: 100%;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .buscador-wrapper.abierto .buscador-input {
          opacity: 1;
          pointer-events: auto;
        }

.icono-lupa {
  position: absolute;
  left: 6px;
 

  font-size: 18px;
  color: #007bff;
  pointer-events: auto;
  cursor: pointer;
  transition: transform 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
  animation: latido 1.2s infinite alternate;

  /* Estilo de botón circular */
  width: 36px;
  height: 36px;
  background-color: #fff;
  border: 2px solid #007bff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0,123,255,0.3);
}


/* Al pasar el mouse */
.icono-lupa:hover {
  transform: scale(1.4);
  color: #007bff; /* azul más brillante */
  text-shadow: 0 0 5px rgba(0,123,255,0.7);
}

/* Cuando el input está abierto */
.buscador-wrapper.abierto .icono-lupa {
  transform: scale(1.1);
  color: #1e90ff;
  text-shadow: 0 0 5px rgba(30,144,255,0.6);
}
      .buscador-wrapper.abierto .icono-lupa {
  transform: scale(1.1);
  color: #1e90ff;
  text-shadow: 0 0 5px rgba(30,144,255,0.6);

  /* Quitar borde, fondo y sombra */
  border: none;
  background-color: transparent;
  box-shadow: none;
}

        .buscador-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: #fff;
          border: 1px solid #ddd;
          border-top: none;
          border-radius: 0 0 10px 10px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.15);
          z-index: 10;
          padding: 5px 0;
          display: none;
        }
        .buscador-item {
          padding: 10px 15px;
          cursor: pointer;
          background: transparent;
          border: none;
          width: 100%;
          text-align: left;
          font-size: 14px;
          color: #333;
          transition: background 0.2s ease, padding-left 0.2s ease;
        }
        .buscador-item:hover {
          background: #f0f8ff;
          padding-left: 20px;
        }
        .buscador-highlight { background-color:#ffff00; font-weight:bold; }
        .buscador-empty { padding:10px; text-align:center; color:#999; font-style:italic; }

      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}



      </style>
    `;

    // Insertar el HTML
    document.getElementById('contenido-maestro').innerHTML = tablaAsistencia;
  


// ============================
// Cargar cursos al iniciar
// ============================
function cargarCursosAsistencia() {
  fetch("api/cursos", { method: "POST" })
    .then(r => r.json())
    .then(data => {
      let selectCurso = document.getElementById("selectCursoAsistencia");
      selectCurso.innerHTML = "<option selected disabled>Curso</option>";
      if (data.resp) {
        data.cursos.forEach(c => {
          let op = document.createElement("option");
          op.value = c.IdCurso;
          op.textContent = c.Nombre;
          selectCurso.appendChild(op);
        });
      }
    })
    .catch(err => console.error("Error cargando cursos:", err));
}



// ============================
// Cargar materias al seleccionar curso
// ============================
function cargarMateriasAsistencia(idCurso) {
  fetch("api/mostrar_relaciones", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "IdCurso=" + idCurso
  })
  .then(r => r.json())
  .then(data => {
    let selectMateria = document.getElementById("selectMateriaAsistencia");
    selectMateria.innerHTML = "<option selected>Materia</option>";

    if (data.resp && data.relaciones.length > 0) {
      data.relaciones.forEach(rel => {
        let op = document.createElement("option");
        op.value = rel.IdMateria;
        op.textContent = rel.Materia + " (" + rel.Profesor + ")";
        selectMateria.appendChild(op);
      });
    } else {
      let op = document.createElement("option");
      op.textContent = "No hay materias para este curso";
      op.disabled = true;
      selectMateria.appendChild(op);
    }
  })
  .catch(err => console.error("Error cargando materias:", err));
}







//CARGA DE CURSOS 
cargarCursosAsistencia();




// ============================
// Cargar estudiantes base (sin asistencia aún)
// ============================
async function cargarEstudiantesBase(idCurso, idMateria = '') {
  try {
    const res = await fetch("api/mostrar_estudiantes_curso", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `IdCurso=${idCurso}&IdMateria=${idMateria}`
    });
    const data = await res.json();

    let tbody = document.getElementById("tabla-estudiantes-body-asistencia");
    tbody.innerHTML = "";

    if (data.resp && data.estudiantes.length > 0) {
      data.estudiantes.forEach(est => {
        let fila = document.createElement("tr");
        fila.dataset.idest = est.IdEst;
        fila.innerHTML = `
          <td>${est.Apellido}</td>
          <td>${est.Nombre}</td>
          <td>${est.Curso}</td>
          <td>${est.CI}</td>
        `;
        tbody.appendChild(fila);
      });
    } else {
      tbody.innerHTML = '<tr><td colspan="99">No hay estudiantes</td></tr>';
    }
  } catch (err) {
    console.error("Error cargando estudiantes base:", err);
  }
}

// ============================
// Evento: seleccionar curso o materia
// ============================
document.addEventListener("change", async (e) => {
  if (e.target.id === "selectCursoAsistencia") {
    let idCurso = e.target.value;
    cargarMateriasAsistencia(idCurso);
    await cargarEstudiantesBase(idCurso, '');
  }

if (e.target.id === "selectMateriaAsistencia") {
  let idCurso = document.getElementById("selectCursoAsistencia").value;
  let idMateria = e.target.value || '';
  await cargarEstudiantesBase(idCurso, idMateria);

  // ================================
  //  🔹 AUTO-SELECCIONAR MES Y SEMANA
  // ================================
  const hoy = new Date();
  const mesActual = hoy.getMonth(); // 0-11
  const semanaActual = obtenerSemanaDelMes(hoy);

  const selectMes = document.getElementById("selectMeses");
  const selectSemana = document.getElementById("selectSemanas");

  // Seleccionar mes actual
  selectMes.value = mesActual;

  // Regenerar semanas del mes seleccionado
  actualizarSemanas();

  // Seleccionar semana actual automáticamente
  selectSemana.value = semanaActual;

  // Actualizar la cabecera con el mes y semana actual
  actualizarCabecera();
}

});




//CARGAR ASISTENCIA



    // Evento al seleccionar mes
    const selectMes = document.getElementById("selectMes");
    selectMes.addEventListener("change", function() {
        generarTablaMensual(parseInt(this.value), estudiantes);
    });

    // Función para generar tabla con días del mes
    function generarTablaMensual(mesIndex, estudiantes) {
        const fechaActual = new Date();
        const anio = fechaActual.getFullYear();
        const diasEnMes = new Date(anio, mesIndex + 1, 0).getDate(); // días del mes
        const tabla = document.getElementById("tablaAsistenciaMensual");

        // Cabecera
        let thead = `<thead class="thead-dark"><tr><th>Estudiante</th>`;
        for (let d=1; d<=diasEnMes; d++) {
            thead += `<th>${d}</th>`;
        }
        thead += `</tr></thead>`;

        // Cuerpo con datos aleatorios (✓ o ✗)
        let tbody = `<tbody>`;
        estudiantes.forEach(est => {
            tbody += `<tr><td>${est.Nombre}</td>`;
            for (let d=1; d<=diasEnMes; d++) {
                const asistencia = Math.random() < 0.8 ? "✓" : "✗"; // 80% presente
                tbody += `
                    <td>
                        <select class="form-select form-select-sm" id="asistencia_${est.IdEst}_${d}">
                            <option value="Presente" ${asistencia==="✓" ? "selected" : ""}>✓</option>
                            <option value="Ausente" ${asistencia==="✗" ? "selected" : ""}>✗</option>
                        </select>
                    </td>`;
            }
            tbody += `</tr>`;
        });
        tbody += `</tbody>`;

        tabla.innerHTML = thead + tbody;
    }

    // Función dummy para guardar
    window.guardarAsistenciaMensual = function() {
        alert("Simulación de guardado completada. Revisa consola para ver los datos.");
        console.log("Datos de asistencia generados aleatoriamente.");
    }
}



function generarDiasSemana(mesSeleccionado, semanaSeleccionada) {
  const year = new Date().getFullYear(); // Año actual
  const primerDiaMes = new Date(year, mesSeleccionado, 1);
  const primerDiaSemana = new Date(primerDiaMes);

  // Ajustamos para que empiece en lunes (0 = domingo)
  let diaSemana = primerDiaMes.getDay();
  if (diaSemana === 0) diaSemana = 7; // Domingo como 7
  primerDiaSemana.setDate(primerDiaMes.getDate() - (diaSemana - 1));

  // Semana seleccionada → mover semanas
  primerDiaSemana.setDate(primerDiaSemana.getDate() + (semanaSeleccionada - 1) * 7);

  let dias = [];
  for (let i = 0; i < 7; i++) {
    const fecha = new Date(primerDiaSemana);
    fecha.setDate(primerDiaSemana.getDate() + i);
    dias.push(fecha);
  }

  return dias;
}

// 🔹 Generar cabecera dinámica
// 🔹 Generar cabecera dinámica + cargar datos de asistencia
async function actualizarCabecera() {
  const selectMes = document.getElementById("selectMeses");
  const selectSemana = document.getElementById("selectSemanas");
  const thead = document.getElementById("tabla-head");

  const mesSeleccionado = parseInt(selectMes.value);
  const semanaSeleccionada = parseInt(selectSemana.value);

  if (isNaN(mesSeleccionado)) return; 

  const hoy = new Date();
  const diasLetras = ["L", "M", "M", "J", "V", "S", "D"];
  let diasSemana = [];

  if (!isNaN(semanaSeleccionada)) {
    diasSemana = generarDiasSemana(mesSeleccionado, semanaSeleccionada);
  } else {
    const anio = hoy.getFullYear();
    const diasEnMes = new Date(anio, mesSeleccionado + 1, 0).getDate();
    for (let d = 1; d <= diasEnMes; d++) {
      diasSemana.push(new Date(anio, mesSeleccionado, d));
    }
  }

  // Fila de letras
  let filaCabeceraLetras = "<tr>";
  // Fila de fechas
  let filaCabeceraFechas = "<tr>";

  diasSemana.forEach(dia => {
    let clase = dia.getMonth() !== mesSeleccionado ? "bg-secondary text-white" : "vertical-text fw-normal";

    const esHoy = dia.getDate() === hoy.getDate() &&
                  dia.getMonth() === hoy.getMonth() &&
                  dia.getFullYear() === hoy.getFullYear();

    if (esHoy) clase += " bg-warning text-dark fw-bold";

    filaCabeceraLetras += `<th class="fw-normal">${diasLetras[dia.getDay() === 0 ? 6 : dia.getDay()-1]}</th>`;
    filaCabeceraFechas += `<th class="${clase} fw-normal">${dia.getDate()}/${dia.getMonth()+1}</th>`;
  });

  filaCabeceraLetras += "</tr>";
  filaCabeceraFechas += "</tr>";

  let filaCabeceraNombres = `
    <tr>
<th rowspan="2" class="fw-normal" style="background-color: transparent; border: none;"></th>
<th rowspan="2" class="fw-normal" style="background-color: transparent; border: none;"></th>
<th rowspan="2" class="fw-normal" style="background-color: transparent; border: none;"></th>
<th rowspan="2" class="fw-normal" style="background-color: transparent; border: none;"></th>
    </tr>
  `;

    let filaCabeceraNombres1 = `
    <tr>
      <th rowspan="2" class="fw-normal">Apellido</th>
      <th rowspan="2" class="fw-normal">Nombre</th>
      <th rowspan="2" class="fw-normal">Curso</th>
      <th rowspan="2" class="fw-normal">CI</th>
    </tr>
  `;
  thead.innerHTML = filaCabeceraNombres + filaCabeceraLetras + filaCabeceraNombres1 + filaCabeceraFechas;


    // --- 🔹 ACTUALIZAR EL SELECTOR DE FECHA ---
// --- 🔹 ACTUALIZAR EL SELECTOR DE FECHA ---
// --- 🔹 ACTUALIZAR EL SELECTOR DE FECHA ---
const selectFecha = document.getElementById("selectFecha");
if (selectFecha) {
  selectFecha.innerHTML = "";

  diasSemana.forEach(dia => {
    const fechaTexto = `${dia.getDate()}/${dia.getMonth() + 1}`;
    // ✅ Formato local sin desfase
    const valorLocal = `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;

    const option = document.createElement("option");
    option.value = valorLocal;
    option.textContent = fechaTexto;
    selectFecha.appendChild(option);
  });

  // ✅ Selecciona el día actual si está disponible
  const hoy = new Date();
  const hoyLocal = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
  if ([...selectFecha.options].some(opt => opt.value === hoyLocal)) {
    selectFecha.value = hoyLocal;
  }

  // Cargar asistencia del día seleccionado
  selectFecha.addEventListener("change", () => {
    const fechaElegida = new Date(selectFecha.value + "T00:00:00"); // hora local
    console.log("📅 Nueva fecha seleccionada:", fechaElegida.toLocaleDateString());
    cargarAsistenciaFechaUnica(fechaElegida);
  });
}





  // 🔹 Ahora que ya está la cabecera → cargamos la asistencia de estudiantes
  await cargarAsistenciaDiariaConConteo(diasSemana);
}


async function cargarAsistenciaFechaUnica(fecha) {
  const idCurso = document.getElementById("selectCursoAsistencia").value;
  const idMateria = document.getElementById("selectMateriaAsistencia").value;
  if (!idCurso || !idMateria) return;

  // ✅ Formato de fecha local sin toISOString()
  const fechaLocal = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;

  try {
    const response = await fetch("api/cargar_asistencias_dia_unico", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        IdCurso: idCurso,
        IdMateria: idMateria,
        Fecha: fechaLocal,  // ✅ formato correcto
        Gestion: new Date().getFullYear()
      })
    });

    const data = await response.json();
    console.log("📋 Asistencia cargada para:", fechaLocal, data);

    // Aquí puedes actualizar tus selects o tabla según tu estructura
  } catch (error) {
    console.error("Error cargando asistencia:", error);
  }
}



// ================================
// Cargar asistencia diaria (rellenar filas según cabecera)
// ================================
// ================================
// Cargar asistencia diaria con colores por estado
// ================================
async function cargarAsistenciaDiaria(diasSemana) {
  try {
    const idCurso = document.getElementById("selectCursoAsistencia").value;
    const idMateria = document.getElementById("selectMateriaAsistencia").value;
    const gestion = new Date().getFullYear();

    if (!idCurso || !idMateria) {
      Swal.fire({
        icon: "warning",
        title: "Datos incompletos",
        text: "Debe seleccionar un curso y una materia antes de mostrar la asistencia."
      });
      return;
    }

    // Fechas de inicio y fin
    const fechaInicio = diasSemana[0];
    const fechaFin = diasSemana[diasSemana.length - 1];

    const inicioStr = `${fechaInicio.getFullYear()}-${String(fechaInicio.getMonth()+1).padStart(2,"0")}-${String(fechaInicio.getDate()).padStart(2,"0")}`;
    const finStr = `${fechaFin.getFullYear()}-${String(fechaFin.getMonth()+1).padStart(2,"0")}-${String(fechaFin.getDate()).padStart(2,"0")}`;

    let params = `accion=mostrar_estudiantes_asistencia&IdCurso=${idCurso}&IdMateria=${idMateria}&gestion=${gestion}`;
    if (diasSemana.length > 7) {
      params += `&mes=${fechaInicio.getMonth()+1}`;
    } else {
      params += `&fechaInicio=${inicioStr}&fechaFin=${finStr}`;
    }

    const res = await fetch("api/mostrar_estudiantes_asistencia", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });

    const data = await res.json();
    const tbody = document.getElementById("tabla-estudiantes-body-asistencia");
    tbody.innerHTML = "";

    if (data.resp && data.estudiantes.length > 0) {
      data.estudiantes.forEach(est => {
        const fila = document.createElement("tr");
        fila.dataset.idest = est.IdEst;

        // Columnas fijas
        fila.innerHTML = `
          <td>${est.Apellido}</td>
          <td>${est.Nombre}</td>
          <td>${est.Curso}</td>
          <td>${est.CI}</td>
        `;

        // Columnas de asistencia por día
        diasSemana.forEach(dia => {
          const fechaClave = `${dia.getFullYear()}-${String(dia.getMonth()+1).padStart(2,"0")}-${String(dia.getDate()).padStart(2,"0")}`;
          const asistencia = est.Asistencias?.[fechaClave] ?? "-";

          const td = document.createElement("td");
          td.textContent = asistencia;
          aplicarEstiloCeldaAsistencia(td, asistencia);
          fila.appendChild(td);
        });

        tbody.appendChild(fila);
      });
    } else {
      tbody.innerHTML = '<tr><td colspan="99">No hay registros de asistencia</td></tr>';
    }

  } catch (err) {
    console.error("Error cargando asistencia diaria:", err);
  }
}

// ================================
// Función helper para colorear celdas
// ================================
function aplicarEstiloCeldaAsistencia(td, estado) {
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
// ================================
// Contador de asistencias, faltas, atrasos y licencias
// ================================
function contarAsistencias() {
  const tbody = document.getElementById("tabla-estudiantes-body-asistencia");
  if (!tbody) return;

  let conteo = { P: 0, F: 0, A: 0, L: 0 };

  // Recorremos todas las filas y celdas de asistencia
  tbody.querySelectorAll("tr").forEach(fila => {
    fila.querySelectorAll("td").forEach((td, index) => {
      if (index < 4) return; // Saltamos columnas fijas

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
  });

  // Mostramos resultados en el div existente
  const resumenDiv = document.getElementById("asistencia-datos");
  if (resumenDiv) {
    resumenDiv.style.textAlign = "center";
    resumenDiv.style.marginTop = "10px";
    resumenDiv.style.fontWeight = "";


    resumenDiv.innerHTML = `
      ✅ Presentes: ${conteo.P} &nbsp;&nbsp;
      ❌ Faltas: ${conteo.F} &nbsp;&nbsp;
      ⏰ Atrasos: ${conteo.A} &nbsp;&nbsp;
      📄 Licencias: ${conteo.L}
    `;
  }
}


// ================================
// Llamar al contador automáticamente
// ================================
async function cargarAsistenciaDiariaConConteo(diasSemana) {
  await cargarAsistenciaDiaria(diasSemana);
  contarAsistencias(); // contar después de cargar
}


function calcularSemanasMes(mes, year) {
  // día 1 del mes
  const primerDia = new Date(year, mes, 1);
  // último día del mes
  const ultimoDia = new Date(year, mes + 1, 0);

  // semana empieza el lunes → normalizamos
  let inicio = new Date(primerDia);
  let diaSemana = inicio.getDay();
  if (diaSemana === 0) diaSemana = 7; // domingo = 7
  inicio.setDate(inicio.getDate() - (diaSemana - 1));

  let semanas = [];
  let semana = 1;

  while (inicio <= ultimoDia) {
    semanas.push("Semana " + semana);
    inicio.setDate(inicio.getDate() + 7);
    semana++;
  }
  return semanas;
}

function actualizarSemanas() {
  const selectMes = document.getElementById("selectMeses");
  const selectSemana = document.getElementById("selectSemanas");
  const year = new Date().getFullYear();
  const mes = parseInt(selectMes.value);

  if (isNaN(mes)) {
    selectSemana.innerHTML = `<option value="">Semana</option>`;
    return;
  }

  const semanas = calcularSemanasMes(mes, year);

  let opciones = `<option value="">Semana</option>`;
  semanas.forEach((semana, index) => {
    opciones += `<option value="${index + 1}">${semana}</option>`;
  });

  selectSemana.innerHTML = opciones;
}


function obtenerSemanaDelMes(fecha) {
  const year = fecha.getFullYear();
  const mes = fecha.getMonth();

  // primer día del mes
  const primerDia = new Date(year, mes, 1);
  let diaSemana = primerDia.getDay();
  if (diaSemana === 0) diaSemana = 7; // domingo = 7
  const inicioMes = new Date(primerDia);
  inicioMes.setDate(primerDia.getDate() - (diaSemana - 1));

  let semana = 1;
  let cursor = new Date(inicioMes);

  while (cursor <= fecha) {
    let finSemana = new Date(cursor);
    finSemana.setDate(cursor.getDate() + 6);

    if (fecha >= cursor && fecha <= finSemana) {
      return semana;
    }
    cursor.setDate(cursor.getDate() + 7);
    semana++;
  }
  return semana;
}

function actualizarSemanas() {
  const selectMes = document.getElementById("selectMeses");
  const selectSemana = document.getElementById("selectSemanas");
  const year = new Date().getFullYear();
  const mes = parseInt(selectMes.value);

  if (isNaN(mes)) {
    selectSemana.innerHTML = `<option value="">Semana</option>`;
    return;
  }

  const semanas = calcularSemanasMes(mes, year);
  let opciones = `<option value="">Semana</option>`;
  semanas.forEach((semana, index) => {
    opciones += `<option value="${index + 1}">${semana}</option>`;
  });

  selectSemana.innerHTML = opciones;

  // ✅ Seleccionar automáticamente la semana actual si es el mes actual
  const fechaHoy = new Date();
  if (fechaHoy.getMonth() === mes && fechaHoy.getFullYear() === year) {
    const semanaActual = obtenerSemanaDelMes(fechaHoy);
    selectSemana.value = semanaActual;
  } else {
    selectSemana.value = ""; // si no es el mes actual, no selecciona nada
  }

  actualizarCabecera(); // generar días de inmediato
}



window.onload = function() {
  const selectMes = document.getElementById("selectMeses");
  const hoy = new Date();

  // Seleccionar mes actual
  selectMes.value = hoy.getMonth();

  // Esto genera semanas y marca la actual
  actualizarSemanas();

  // Y luego genera la cabecera con días y fechas
  actualizarCabecera();
};
// --------------------------
// Helpers de fecha
// --------------------------
// --------------------------
// Helpers de fecha
// --------------------------
function fechaLocalDesdeInput(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day); // mes 0-indexado
}

function toFechaLocalISO(fecha) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}


//BUSQUEDA ESTUDIANTE ASISTENCIA
async function buscarEstudiantesAsistencia() {
    const input = document.getElementById("selectBusquedaAsistencia");
    const filtro = input.value.toLowerCase().trim();

    // Contenedor de la tabla
    const tbody = document.getElementById("tabla-estudiantes-body-asistencia");

    if (!tbody) return;

    // Convertir filas a array
    const filas = Array.from(tbody.querySelectorAll("tr"));

    filas.forEach(fila => {
        const apellido = fila.children[0]?.textContent.toLowerCase() || "";
        const nombre = fila.children[1]?.textContent.toLowerCase() || "";
        const curso = fila.children[2]?.textContent.toLowerCase() || "";
        const ci = fila.children[3]?.textContent.toLowerCase() || "";

        // Comparación
        const coincide =
            apellido.includes(filtro) ||
            nombre.includes(filtro) ||
            curso.includes(filtro) ||
            ci.includes(filtro);

        fila.style.display = coincide ? "" : "none";
    });
}

function leerTablaAsistencia() {
  const head = document.querySelector("#tabla-head");
  const tbody = document.querySelector("#tabla-estudiantes-body-asistencia");

  // Leer fila de días
  let filaDias = [...head.querySelectorAll("tr:nth-child(2) th")]
      .map(th => th.textContent.trim());

  // Leer fila de fechas
  let filaFechas = [...head.querySelectorAll("tr:nth-child(4) th")]
      .map(th => th.textContent.trim());

  // Filtrar los vacíos
  filaDias = filaDias.filter(d => d !== "");
  filaFechas = filaFechas.filter(f => f !== "");

  // Alinearlos (mantener cantidad igual)
  const max = Math.min(filaDias.length, filaFechas.length);
  const columnasDias = filaDias.slice(0, max);
  const columnasFechas = filaFechas.slice(0, max);

  // Leer asistencia
  const filasAsistencia = [...tbody.querySelectorAll("tr")].map(tr => {
    const tds = tr.querySelectorAll("td");

    return {
      Apellido: tds[0]?.textContent.trim(),
      Nombre: tds[1]?.textContent.trim(),
      Curso: tds[2]?.textContent.trim(),
      CI: tds[3]?.textContent.trim(),

      Asistencias: Array.from(tds).slice(4).map(td => {
        if (td.querySelector(".fa-check") || td.querySelector(".bi-check")) return "✓";
        if (td.querySelector(".fa-times") || td.querySelector(".bi-x")) return "X";

        const span = td.querySelector("span");
        if (span) return span.textContent.trim() || "-";

        const txt = td.textContent.trim();
        return txt !== "" ? txt : "-";
      })
    };
  });
  console.log(filaDias);
  console.log(filaFechas);




  return { columnasDias, columnasFechas, filasAsistencia };
}


function imprimirPDFAsistencia() {

  const selectCurso = document.getElementById("selectCursoAsistencia");
  const selectMateria = document.getElementById("selectMateriaAsistencia");
  const selectMes = document.getElementById("selectMeses");
  const selectSemana = document.getElementById("selectSemanas");

  const filtros = {
    "Curso": selectCurso ? (selectCurso.options[selectCurso.selectedIndex]?.text || "Todos los cursos") : "Todos los cursos",
    "Materia": selectMateria ? (selectMateria.options[selectMateria.selectedIndex]?.text || "Todas") : "Todas",
    "Meses": selectMes ? (selectMes.options[selectMes.selectedIndex]?.text || "No especificado") : "No especificado",
    "Semana": selectSemana ? (selectSemana.options[selectSemana.selectedIndex]?.value || "Todas") : "No especificado"
  };

  const { columnasDias, columnasFechas, filasAsistencia } = leerTablaAsistencia();

  generarPDFAssistencias(
    "Reporte de Asistencias",
    "asistencias.pdf",
    filtros,
    columnasDias,
    columnasFechas,
    filasAsistencia
  );
}





















// --------------------------
// Insertar Asistencia con Swal
// --------------------------
async function InsertarAsistenciaSwal() {
  const selectCurso = document.getElementById("selectCursoAsistencia");
  const selectMateria = document.getElementById("selectMateriaAsistencia");
  const selectFecha = document.getElementById("selectFecha");

  const idCurso = selectCurso?.value;
  const idMateria = selectMateria?.value;
  const fechaSeleccionada = selectFecha?.value;
  const gestion = new Date().getFullYear();

  if (!idCurso || !idMateria || !fechaSeleccionada) {
    Swal.fire("Error", "Debe seleccionar un curso, una materia y una fecha", "error");
    return;
  }

  const [year, month, day] = fechaSeleccionada.split("-");
  const fechaObj = new Date(Number(year), Number(month) - 1, Number(day));
  const opcionesDia = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  const tituloFecha = fechaObj.toLocaleDateString("es-BO", opcionesDia);
  const fechaTexto = `${day}/${month}/${year}`;

  const tablaOriginal = document.querySelector(".tabla-notas");
  if (!tablaOriginal) {
    Swal.fire("Error", "No se encontró la tabla de asistencia en la página", "error");
    return;
  }

  let tablaClone = tablaOriginal.cloneNode(true);
  let filas = tablaClone.querySelectorAll("tbody tr");
  let thead = tablaClone.querySelector("thead");

  thead.innerHTML = `
    <tr style="background-color:#198754;color:white;text-align:center;">
      <th class="fw-normal">Apellido</th>
      <th class="fw-normal">Nombre</th>
      <th class="fw-normal">Curso</th>
      <th class="fw-normal">CI</th>
      <th class="fw-normal">${fechaTexto}</th>
    </tr>
  `;

  let asistenciaExistente = [];
  try {
    const resp = await fetch("api/cargar_asistencias_dia_unico", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ IdCurso: idCurso, IdMateria: idMateria, Fecha: fechaSeleccionada, Gestion: gestion })
    });
    const data = await resp.json();
    if (data.resp && Array.isArray(data.estudiantes)) {
      asistenciaExistente = data.estudiantes.map(est => ({ IdEst: est.IdEst, Estado: est.Estado || est.estado || "Sin Registro" }));
    }
  } catch (err) {
    console.error("Error al cargar asistencia previa:", err);
  }

  // Rellenar filas con select de asistencia
  filas.forEach(fila => {
    const celdas = fila.querySelectorAll("td");
    const idEst = fila.dataset.idest;
    const asistencia = asistenciaExistente.find(a => String(a.IdEst) === String(idEst));
    const estadoPrevio = asistencia ? asistencia.Estado : "Sin Registro";

    fila.innerHTML = `
      <td>${celdas[0]?.innerText || ""}</td>
      <td>${celdas[1]?.innerText || ""}</td>
      <td>${celdas[2]?.innerText || ""}</td>
      <td>${celdas[3]?.innerText || ""}</td>
      <td>
        <select class="form-select form-select-sm text-center asistencia-select">
          <option value="-" ${estadoPrevio === "Sin Registro" || estadoPrevio === "-" ? "selected" : ""}>-</option>
          <option value="P" ${estadoPrevio === "Presente" || estadoPrevio === "P" ? "selected" : ""}>P</option>
          <option value="F" ${estadoPrevio === "Ausente" || estadoPrevio === "F" ? "selected" : ""}>F</option>
          <option value="L" ${estadoPrevio === "L" ? "selected" : ""}>L</option>
          <option value="A" ${estadoPrevio === "Atraso" ? "selected" : ""}>A</option>
        </select>
      </td>
    `;
    fila.dataset.idest = idEst;
  });

  Swal.fire({
    title: `Registrar asistencia del día ${tituloFecha}`,
    html: `  
                <p class="text-center" style="font-size: 1.1rem:">Para un registro rapido Presione : </p>

      <div style="font-size:1.1rem; margin-bottom:10px; display:flex; gap:15px; flex-wrap: wrap; justify-content: center;">
      <div style="display:flex; align-items:center; gap:5px;">
        <span style="width:16px; height:16px; background-color:#28a745; display:inline-block; border-radius:3px;"></span>
        Q = Presente
      </div>
      <div style="display:flex; align-items:center; gap:5px;">
        <span style="width:16px; height:16px; background-color:#dc3545; display:inline-block; border-radius:3px;"></span>
        W = Falta
      </div>
      <div style="display:flex; align-items:center; gap:5px;">
        <span style="width:16px; height:16px; background-color:#0d6efd; display:inline-block; border-radius:3px;"></span>
        E = Licencia
      </div>
      <div style="display:flex; align-items:center; gap:5px;">
        <span style="width:16px; height:16px; background-color:#fd7e14; display:inline-block; border-radius:3px;"></span>
        A = Atraso
      </div>
    </div>` + tablaClone.outerHTML,
    width: "80%",
    showCancelButton: true,
    confirmButtonText: "Guardar Asistencia",
    cancelButtonText: "Cancelar",
    didOpen: () => {
      const filasSwal = Swal.getPopup().querySelectorAll("tbody tr");
      let indexActivo = 0;
      filasSwal[indexActivo].querySelector("select").focus();

  const actualizarEstilo = (select) => {
  switch (select.value) {
    case "F": // Falta
      select.style.backgroundColor = "#fef2f2"; // fondo muy suave
      select.style.color = "#dc3545";           // letra roja
      select.style.textShadow = "3px 3px 2px #f5c6cb"; // sombreado rojo
      break;
    case "P": // Presente
      select.style.backgroundColor = "#f2f9f2"; // fondo muy suave verde
      select.style.color = "#000000";           // letra verde
      select.style.textShadow = "1px 1px 2px #d4edda"; // sombreado verde
      break;
    case "L": // Licencia
      select.style.backgroundColor = "#e7f1ff"; // fondo azul muy suave
      select.style.color = "#0d6efd";           // letra azul
      select.style.textShadow = "1px 1px 2px #cfe2ff"; // sombreado azul
      break;
    case "A": // Atraso
      select.style.backgroundColor = "#fff9e6"; // fondo naranja muy suave
      select.style.color = "#ffc107";           // letra naranja
      select.style.textShadow = "1px 1px 2px #ffe8a1"; // sombreado naranja
      break;
    default: // Sin registro
      select.style.backgroundColor = "";
      select.style.color = "";
      select.style.textShadow = "";
  }
};

      // Aplicar estilo inicial
      filasSwal.forEach(fila => actualizarEstilo(fila.querySelector("select")));

      // Escucha teclas rápidas
      Swal.getPopup().addEventListener("keydown", (e) => {
        const selectActual = filasSwal[indexActivo].querySelector("select");
        if (!selectActual) return;

        switch (e.key.toUpperCase()) {
          case "Q": selectActual.value = "P"; break;
          case "W": selectActual.value = "F"; break;
          case "A": selectActual.value = "A"; break;
          case "E": selectActual.value = "L"; break;
          case "S": selectActual.value = "-"; break;

          default: return;
        }

        actualizarEstilo(selectActual);

        if (indexActivo < filasSwal.length - 1) {
          indexActivo++;
          filasSwal[indexActivo].querySelector("select").focus();
        }
        e.preventDefault();
      });

      // Cambiar color al seleccionar manualmente
      filasSwal.forEach(fila => {
        const select = fila.querySelector("select");
        select.addEventListener("change", () => actualizarEstilo(select));
      });
    },
    preConfirm: () => {
      let datos = [];
      let filasSwal = Swal.getPopup().querySelectorAll("tbody tr");
      filasSwal.forEach(fila => {
        const idEst = fila.dataset.idest;
        const select = fila.querySelector("select");
        if (idEst && select) datos.push({ IdEst: idEst, Estado: select.value });
      });
      if (datos.length === 0) Swal.showValidationMessage("No hay datos para guardar");
      return { datos };
    }
  }).then(result => {
    if (result.isConfirmed) {
      const { datos } = result.value;
      fetch("api/insertar_asistencias_dia_unico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ IdCurso: idCurso, IdMateria: idMateria, Fecha: fechaSeleccionada, Gestion: gestion, asistencias: datos })
      })
      .then(r => r.json())
      .then(data => {
        if (data.resp) {
          Swal.fire("Éxito", data.msg || "Asistencia registrada correctamente", "success");
          actualizarCabecera();
        } else {
          Swal.fire("Error", data.msg || "Error al registrar asistencia", "error");
        }
      })
      .catch(err => {
        console.error(err);
        Swal.fire("Error", "No se pudo registrar la asistencia", "error");
      });
    }
  });
}



function registroestudiante() {
  let contenido = `
  <br><br>
  <div class="mt-4">
    <h4 class="mb-4 titu text-center">Inscripción de Estudiantes por Curso y Año</h4>

    <div class="container d-flex justify-content-between align-items-start flex-wrap gap-3">

      <!-- 🔹 Selects -->
      <div class="d-flex gap-2 flex-wrap">
        <select id="selectGestion" class="form-select rounded-3 select-desactivado" style="width:150px;">
          <option selected>Gestión</option>
      
        </select>

        <select id="selectCurso" class="form-select rounded-3 select-desactivado" style="width:150px;">
          <option value="0" selected>Todos los cursos</option>
        </select>

        <select id="selectFiltro" class="form-select rounded-3 select-desactivado" style="width:150px;">
          <option value="todos" selected>Todos</option>
          <option value="inscritos">Solo inscritos</option>
          <option value="no_inscritos">Solo no inscritos</option>
        </select>

    <input type="text" id="selectBusqueda" class="form-control rounded-3 select-desactivado" 
placeholder="Buscar estudiante, CI o curso..." style="width:200px;">

  <input type="date" class="select-desactivado rounded-3" id="fechaBusqueda" onchange="buscarEstudiante()" />

<select id="selectPaginas" class="form-select rounded-3 select-desactivado" style="width:160px;">
  <option value="10">10 registros</option>
  <option value="20" selected>20 registros</option>
  <option value="50">50 registros</option>
  <option value="100">100 registros</option>
  <option value="0">Mostrar todos</option>
</select>

    <div id="contenedorPaginacion" class="d-flex justify-content-between align-items-center mt-2">
    <span id="infoRegistros" class="text-muted"></span>

    <nav>
        <ul id="paginacion" class="pagination pagination-sm mb-0"></ul>
    </nav>
</div>


      </div>

    </div>

    <!-- 🔹 Tabla de inscripciones -->
    <div class="table-responsive mt-3">
      <table class="table table-bordered text-center tabla-notas">
        <thead class="thead-dark">
          <tr>
            <th class="fw-normal">Estudiante</th>
            <th class="fw-normal">CI</th>
            <th class="fw-normal">Curso</th>
            <th class="fw-normal">Gestión</th>
            <th class="fw-normal">Fecha de Registro</th>
            <th class="fw-normal">Estado</th>
          </tr>
        </thead>
        <tbody id="tabla-inscripciones-body">
          <tr><td colspan="6">Cargando inscripciones...</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 🔹 Botones de acción -->
    <div class="container d-flex justify-content-between align-items-center mt-3">
      <div>
 <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="mostrarOpcionesImpresion();">
  <img src="api/res/imprimir.png" alt="icono" style="width:24px; height:24px;">
  Imprimir
</button>

      </div>

      <div class="d-flex gap-2">
        <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="mostrarOpcionesInscripcion()">
          <img src="api/res/guardar.png" alt="icono" style="width:24px; height:24px;">
          Inscribir
        </button>
        <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="modificarInscripcionSwal()">
          <img src="api/res/modificar.png" alt="icono" style="width:24px; height:24px;">
          Modificar
        </button>
      </div>
    </div>
  </div>

  <style>
    .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2rem; }
    .table thead th { background-color:#198754; color:white; vertical-align:middle; }
    .btn-animado { transition: all .3s ease-in-out; border-radius:12px; padding:6px 18px; box-shadow:0 5px 15px rgba(0,123,255,.2); letter-spacing:.5px; border:none; font-size:14px; position:relative; overflow:hidden; }
    .btn-animado:hover { transform:scale(1.06); box-shadow:0 8px 20px rgba(0,123,255,.35); background:linear-gradient(135deg,#0056b3,#1e90ff); cursor:pointer; }
    .btn-animado::after { content:''; position:absolute; top:0; left:-75%; width:50%; height:100%; background:rgba(255,255,255,.2); transform:skewX(-20deg); transition:left .4s; }
    .btn-animado:hover::after { left:130%; }
    .select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }


    @keyframes fadeInDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
  </style>
  `;

  // ============================
// Inicialización general
// ============================

// 🔹 Cargar contenido HTML dinámico
document.getElementById("contenido-maestro").innerHTML = contenido;
activarPDFPorFila(); // por defecto usa "tabla-inscripciones-body"

// 🔹 Función para cargar cursos
function cargarCursos() {
  return fetch("api/cursos", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "accion=cursos"
  })
    .then(r => r.json())
    .then(data => {
      let selectCurso = document.getElementById("selectCurso");
      if (!selectCurso) return;
      selectCurso.innerHTML = '<option value="0" selected>Todos los cursos</option>';
      if (data.resp) {
        data.cursos.forEach(c => {
          let op = document.createElement("option");
          op.value = c.IdCurso;
          op.textContent = c.Nombre;
          selectCurso.appendChild(op);
        });
      }
    })
    .catch(err => console.error("Error cargando cursos:", err));
}


// =====================================================
// 🔹 Cargar GESTIONES en un <select>
// =====================================================
async function cargarGestiones() {
  try {
    const res = await fetch("api/gestiones_inscripcion", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestion");
    select.innerHTML = ""; // limpiar opciones previas

    if (data.resp) {

      // 🔹 Agregar opción "Todas las gestiones" al inicio
      const opTodas = document.createElement("option");
      opTodas.value = "todas";
      opTodas.textContent = "Todas las gestiones";
      select.appendChild(opTodas);

      const gestionActual = new Date().getFullYear().toString();

      data.gestiones.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;

        if (g === gestionActual) {
          option.selected = true;
        }

        select.appendChild(option);
      });

      // 🔹 Si el año actual no está y no se quiere seleccionar "todas"
      if (!data.gestiones.includes(gestionActual)) {
        select.value = data.ultima || data.gestiones[0];
      }

    } else {
      select.innerHTML = `<option value="">${data.msg}</option>`;
    }
  } catch (err) {
    console.error("Error al cargar gestiones:", err);
  }
}

// =====================================================
// 🔹 Cargar ESTUDIANTES según curso, filtro y gestión
// =====================================================
// =====================================================
// 🔹 Cargar ESTUDIANTES según curso, filtro y gestión
// =====================================================



// =====================================================
// 🔹 EVENTOS para actualizar automáticamente
// =====================================================
document.getElementById("selectCurso").addEventListener("change", cargarEstudiantes);
document.getElementById("selectFiltro").addEventListener("change", cargarEstudiantes);
document.getElementById("selectGestion").addEventListener("change", cargarEstudiantes);
document.getElementById("selectBusqueda").addEventListener("input", buscarEstudiante);
document.getElementById("selectPaginas").addEventListener("change", renderPaginacion);


// =====================================================
// 🔹 INICIALIZACIÓN SECUENCIAL
// =====================================================
(async () => {
  await cargarGestiones();  // primero gestiones
  await cargarCursos();     // luego cursos
  cargarEstudiantes();      // y finalmente la tabla
})();

}


let cantidadPorPagina = 20;
let paginaActual = 1;


async function renderPaginacion() {
    const totalRegistros = memoriaInscripciones.length;
    const select = document.getElementById("selectPaginas");
    cantidadPorPagina = parseInt(select.value);

    // Si selecciona "Todos" (0)
    if (cantidadPorPagina === 0) {
        paginaActual = 1;
        mostrarTabla(memoriaInscripciones);
        actualizarControlesPaginacion(totalRegistros, totalRegistros);
        return;
    }

    const inicio = (paginaActual - 1) * cantidadPorPagina;
    const fin = inicio + cantidadPorPagina;

    const datosPagina = memoriaInscripciones.slice(inicio, fin);

    mostrarTabla(datosPagina);
    actualizarControlesPaginacion(totalRegistros, datosPagina.length);
}

const memoriaInscripciones = []; // 🔹 Almacena la tabla completa

function actualizarControlesPaginacion(totalRegistros, registrosMostrados) {
    const info = document.getElementById("infoRegistros");
    const ul = document.getElementById("paginacion");

    if (!info || !ul) return;

    const inicioMostrar = totalRegistros === 0 ? 0 : (paginaActual - 1) * cantidadPorPagina + 1;
    const finMostrar = inicioMostrar + registrosMostrados - 1;

    info.innerText = `Mostrando ${inicioMostrar}–${finMostrar} de ${totalRegistros} registros`;

    ul.innerHTML = "";

    if (cantidadPorPagina === 0) return; // si es "Todos", no mostrar paginación

    const totalPaginas = Math.ceil(totalRegistros / cantidadPorPagina);

    function crearBoton(texto, pagina, deshabilitado = false, activo = false) {
        const li = document.createElement("li");
        li.className = `page-item ${deshabilitado ? "disabled" : ""} ${activo ? "active" : ""}`;
        const btn = document.createElement("button");
        btn.className = "page-link";
        btn.textContent = texto;
        btn.onclick = () => {
            if (!deshabilitado) {
                paginaActual = pagina;
                renderPaginacion();
            }
        };
        li.appendChild(btn);
        ul.appendChild(li);
    }

    // Primera y anterior
    crearBoton("«", 1, paginaActual === 1);
    crearBoton("‹", paginaActual - 1, paginaActual === 1);

    // Números de páginas (máx 5 visibles)
    let inicio = Math.max(1, paginaActual - 2);
    let fin = Math.min(totalPaginas, paginaActual + 2);

    if (inicio > 1) crearBoton("1", 1);
    if (inicio > 2) {
        const li = document.createElement("li");
        li.className = "page-item disabled";
        li.innerHTML = `<span class="page-link">...</span>`;
        ul.appendChild(li);
    }

    for (let p = inicio; p <= fin; p++) {
        crearBoton(p, p, false, p === paginaActual);
    }

    if (fin < totalPaginas - 1) {
        const li = document.createElement("li");
        li.className = "page-item disabled";
        li.innerHTML = `<span class="page-link">...</span>`;
        ul.appendChild(li);
    }
    if (fin < totalPaginas) crearBoton(totalPaginas, totalPaginas);

    // Siguiente y última
    crearBoton("›", paginaActual + 1, paginaActual === totalPaginas);
    crearBoton("»", totalPaginas, paginaActual === totalPaginas);
}



async function cargarEstudiantes() {
    const idCurso = document.getElementById("selectCurso").value || 0;
    const filtro  = document.getElementById("selectFiltro").value || "todos";
    const gestion = document.getElementById("selectGestion").value || "";
    const tbody = document.getElementById("tabla-inscripciones-body");
    if (!tbody) return;

    try {
        const resp = await fetch('api/mostrar_estudiantes_curso_inscripcion', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `IdCurso=${idCurso}&Filtro=${filtro}&Gestion=${gestion}&accion=mostrar_estudiantes`
        });

        const data = await resp.json();

        if (data.resp && data.estudiantes.length > 0) {
            memoriaInscripciones.length = 0; // limpiar
            data.estudiantes.forEach(est => memoriaInscripciones.push({
                Estudiante: `${est.Nombre} ${est.Apellido}`,
                CI: est.CI,
                Curso: est.Curso || "-",
                Gestion: est.Gestion || "-",
                Fecha: est.Fecha || "-",
                Estado: est.IdInscripcion ? "Inscrito" : "No inscrito",
                Badge: est.IdInscripcion ? "bg-success" : "bg-secondary"
            }));
        } else {
            memoriaInscripciones.length = 0;
        }

renderPaginacion();


    } catch (err) {
        console.error("Error cargando estudiantes:", err);
        tbody.innerHTML = `<tr><td colspan="6">Error al cargar estudiantes</td></tr>`;
    }
}

function mostrarTabla(inscripciones) {
    const tbody = document.getElementById("tabla-inscripciones-body");
    tbody.innerHTML = "";

    if (inscripciones.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No hay registros</td></tr>`;
        return;
    }

    inscripciones.forEach(ins => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${ins.Estudiante}</td>
            <td>${ins.CI}</td>
            <td>${ins.Curso}</td>
            <td>${ins.Gestion}</td>
            <td>${ins.Fecha}</td>
            <td><span class="badge ${ins.Badge}">${ins.Estado}</span></td>
        `;
        tbody.appendChild(fila);
    });
}

async function buscarEstudiante() {
    const input = document.getElementById("selectBusqueda");
    const fechaInput = document.getElementById("fechaBusqueda");
    const filtro = input.value.toLowerCase().trim();
    const fechaFiltro = fechaInput.value.trim();

    if (fechaFiltro) {
        // 🔹 Si hay fecha, usar API de fecha
        try {
            const resp = await fetch('api/mostrar_inscripciones_fecha', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accion: 'mostrar_inscripciones_fecha', fecha: fechaFiltro })
            });
            const data = await resp.json();
            mostrarTabla(data.resp ? data.inscripciones.map(ins => ({
                Estudiante: ins.Estudiante,
                CI: ins.CI,
                Curso: ins.Curso || "-",
                Gestion: ins.Gestion || "-",
                Fecha: ins.Fecha || "-",
                Estado: ins.Estado || "Inscrito",
                Badge: "bg-success"
            })) : []);
        } catch (err) {
            console.error("Error al cargar inscripciones:", err);
        }
    } else {
        // 🔹 Si no hay fecha, filtrar sobre la memoria
        const filtrados = memoriaInscripciones.filter(ins =>
            ins.Estudiante.toLowerCase().includes(filtro) ||
            ins.CI.toLowerCase().includes(filtro) ||
            ins.Curso.toLowerCase().includes(filtro)
        );
        if (cantidadPorPagina === 0) {
    mostrarTabla(filtrados);
} else {
    mostrarTabla(filtrados.slice(0, cantidadPorPagina));
}

    }
}

// 🔹 Escuchar cambios en fecha para restaurar la tabla completa
document.getElementById("fechaBusqueda").addEventListener("input", () => {
    if (!document.getElementById("fechaBusqueda").value) {
        document.getElementById("selectBusqueda").value = ""; // limpiar búsqueda
        mostrarTabla(memoriaInscripciones); // restaurar tabla normal
    }
});

// 🔹 Escuchar cambios en búsqueda
document.getElementById("selectBusqueda").addEventListener("input", buscarEstudiante);



async function imprimirInscripcionesPDF(modo = "mostrado") {
  let filas = [];

  // 🔹 MODO 1 → IMPRIMIR LO MOSTRADO (DOM)
  if (modo === "mostrado") {
    const tbody = document.getElementById("tabla-inscripciones-body");
    filas = Array.from(tbody.querySelectorAll("tr"));
  }

  // 🔹 MODO 2 → IMPRIMIR TODO (MEMORIA ORIGINAL)
  if (modo === "todo") {
    filas = memoriaInscripciones.map(ins => ({
      Estudiante: ins.Estudiante,
      CI: ins.CI,
      Curso: ins.Curso,
      Gestion: ins.Gestion,
      Fecha: ins.Fecha,
      Estado: ins.Estado,
      Badge: ins.Badge
    }));
  }

  if (filas.length === 0) {
    Swal.fire("Sin datos", "No hay registros para imprimir", "warning");
    return;
  }

  // CONTADORES
  let inscritos = 0, noInscritos = 0;

  if (modo === "mostrado") {
    filas.forEach(tr => {
      const span = tr.querySelector("td:last-child span");
      const clases = span?.className || "";
      const texto = span?.textContent?.trim().toLowerCase() || "";

      if (clases.includes("bg-success")) inscritos++;
      else noInscritos++;
    });
  } else {
    filas.forEach(ins => {
      if (ins.Badge.includes("bg-success")) inscritos++;
      else noInscritos++;
    });
  }

  // 🔹 Enviar a la función PDF
  generarPDFDesdeTabla(
    "tabla-inscripciones-body",
    "Listado de Inscripciones de los Estudiantes",
    "inscripciones.pdf",
    {
      "Gestión": document.getElementById("selectGestion")?.value || "No especificada",
      "Curso": document.getElementById("selectCurso")?.selectedOptions[0]?.text || "Todos",
      "Filtro": document.getElementById("selectFiltro")?.selectedOptions[0]?.text || "Todos"
    },
    filas.length,
    inscritos,
    noInscritos,
    filas // envío directamente las filas exactas
  );
}



async function mostrarOpcionesImpresion() {
  Swal.fire({
    title: "¿Qué deseas imprimir?",
    icon: "question",
    showCancelButton: true,
    showDenyButton: true,
    cancelButtonText: "Cancelar",
    confirmButtonText: "Imprimir mostrado",
    denyButtonText: "Imprimir todo"
  }).then((result) => {
    if (result.isConfirmed) imprimirPDFMostrado();
    if (result.isDenied) imprimirPDFCompleto();
  });
}


async function imprimirPDFMostrado() {
  const tbody = document.getElementById("tabla-inscripciones-body");
  const filas = Array.from(tbody.querySelectorAll("tr"));

  if (filas.length === 0) {
    Swal.fire("Sin datos", "No hay registros visibles para imprimir", "warning");
    return;
  }

  // Contar inscritos / no inscritos en DOM
  let inscritos = 0;
  let noInscritos = 0;

  filas.forEach(tr => {
    const span = tr.querySelector("td:last-child span");
    const clases = span?.className || "";
    if (clases.includes("bg-success")) inscritos++;
    else noInscritos++;
  });

  generarPDFDesdeTabla(
    "tabla-inscripciones-body",
    "Listado de Inscripciones (Mostrado)",
    "inscripciones_mostrado.pdf",
    {
      "Gestión": document.getElementById("selectGestion")?.value || "No especificada",
      "Curso": document.getElementById("selectCurso")?.selectedOptions[0]?.text || "Todos",
      "Filtro": document.getElementById("selectFiltro")?.selectedOptions[0]?.text || "Todos"
    },
    filas.length,  // total registros mostrados
    inscritos,
    noInscritos,
    null // ← MODO DOM
  );
}


function imprimirPDFCompleto() {

  if (!memoriaInscripciones || memoriaInscripciones.length === 0) {
    Swal.fire("Sin datos", "No existen registros completos para imprimir", "warning");
    return;
  }

  // Contadores en memoria
  let inscritos = 0;
  let noInscritos = 0;

  memoriaInscripciones.forEach(ins => {
    if (ins.Badge.includes("bg-success")) inscritos++;
    else noInscritos++;
  });

  generarPDFDesdeTabla(
    "tabla-inscripciones-body", 
    "Listado Completo de Inscripciones",
    "inscripciones_completo.pdf",
    {
      "Gestión": document.getElementById("selectGestion")?.value || "No especificada",
      "Curso": document.getElementById("selectCurso")?.selectedOptions[0]?.text || "Todos",
      "Filtro": document.getElementById("selectFiltro")?.selectedOptions[0]?.text || "Todos"
    },
    memoriaInscripciones.length,  // total real
    inscritos,
    noInscritos,
    memoriaInscripciones  // ← LISTA COMPLETA
  );
}



// 🔹 Función para activar la generación de PDF al hacer clic en una fila
async function activarPDFPorFila(tablaId = "tabla-inscripciones-body") {
  const tabla = document.getElementById(tablaId);
  if (!tabla) return console.error(`No existe la tabla con ID '${tablaId}'`);

  tabla.replaceWith(tabla.cloneNode(true));
  const nuevaTabla = document.getElementById(tablaId);

  nuevaTabla.addEventListener("click", async (e) => {
    const fila = e.target.closest("tr");
    if (!fila || fila.cells.length < 2) return;

    const ci = fila.cells[1].innerText.trim();
    if (!ci) return;

    // 👉 GESTIÓN SELECCIONADA
    const gestion = document.getElementById("selectGestion")?.value || "";

    if (!gestion) {
      Swal.fire("Atención", "Debe seleccionar una gestión", "warning");
      return;
    }

    try {
      const resp = await fetch("api/mostrar_inscripcion_detalle", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `accion=mostrar_inscripcion_detalle&CI=${encodeURIComponent(ci)}&Gestion=${encodeURIComponent(gestion)}`
      });

      const data = await resp.json();
      if (!data.resp) {
        Swal.fire(
          "Sin datos",
          data.msg || "No existe inscripción en la gestión seleccionada",
          "warning"
        );
        return;
      }

      generarPDFConstancia(data.estudiante);
    } catch (err) {
      console.error("Error al obtener datos:", err);
      Swal.fire("Error", "No se pudo generar el PDF", "error");
    }
  });
}




document.addEventListener("DOMContentLoaded", () => {
  const tabla = document.getElementById("tabla-inscripciones-body");
  if (!tabla) return;

  // Efecto de selección al hacer clic
  tabla.addEventListener("click", (e) => {
    const fila = e.target.closest("tr");
    if (!fila) return;

    // Quita selección previa
    tabla.querySelectorAll("tr").forEach(tr => tr.classList.remove("selected"));

    // Marca la fila actual
    fila.classList.add("selected");
  });
});


// ============================
// 🔹 Conversión segura de imagen a Base64
// ============================
// ============================
// Función para convertir imágenes a Base64
// ============================
async function urlToBase64(url) {
  try {
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) throw new Error("Error al cargar imagen");
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.warn("No se pudo convertir la imagen a Base64:", url, err);
    return ""; // evita romper el PDF si la imagen falla
  }
}

// ============================
// Función para generar el PDF
// ============================
async function generarPDFConstancia(estudiante) {
  try {
    Swal.fire({
      title: "Generando Constancia...",
      html: `<div class="d-flex flex-column align-items-center">
        <div class="spinner-border text-primary mb-3" role="status" style="width: 3rem; height: 3rem;"></div>
        <p class="text-muted mb-0">Por favor espere unos segundos...</p>
      </div>`,
      allowOutsideClick: false,
      showConfirmButton: false,
      background: "#f8f9fa",
      didOpen: () => Swal.showLoading()
    });

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageW = doc.internal.pageSize.width;
    const pageH = doc.internal.pageSize.height;

    const fechaActual = new Date();
    const fechaTexto = fechaActual.toLocaleDateString("es-BO", { year:"numeric", month:"long", day:"numeric" });
    const horaTexto = fechaActual.toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });

    // ========================== LOGO ==========================
    const logoUrl = "api/res/logo1.png";
    let logoBase64 = "";
    try {
      logoBase64 = await urlToBase64(logoUrl);
    } catch (err) {
      console.warn("Logo no cargado:", err);
    }

    if (logoBase64 && logoBase64.startsWith("data:image")) {
      try {
        // Marca de agua
        doc.setGState(new doc.GState({ opacity: 0.05 }));
        doc.addImage(logoBase64, "PNG", pageW / 2 - 55, pageH / 2 - 55, 110, 110);
        doc.setGState(new doc.GState({ opacity: 1 }));

        // Logo superior
        doc.addImage(logoBase64, "PNG", 16, 12, 25, 25);
      } catch (imgErr) {
        console.warn("No se pudo agregar logo:", imgErr);
      }
    }

    // ========================== ENCABEZADO ==========================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(15, 45, 100);
    doc.text("UNIDAD EDUCATIVA", pageW / 2, 18, { align: "center" });

    doc.setFontSize(20);
    doc.setTextColor(0, 85, 180);
    doc.text("WALTER ALPIRE DURÁN", pageW / 2, 26, { align: "center" });

    doc.setDrawColor(0, 85, 180);
    doc.setLineWidth(0.6);
    doc.line(25, 40, pageW - 25, 40);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(12);
    doc.setTextColor(40);
    doc.text("Constancia Oficial de Inscripción", pageW / 2, 48, { align: "center" });

    doc.setFontSize(10);
    doc.text(`Emitido el ${fechaTexto} a horas ${horaTexto}`, pageW / 2, 54, { align: "center" });

    // ========================== FOTO DEL ESTUDIANTE ==========================
// ========================== FOTO DEL ESTUDIANTE ==========================
let fotoUrl = "";

if (estudiante.Foto && estudiante.Foto.trim() !== "") {
  // Evitar duplicar la ruta si ya viene completa desde la BD
  if (estudiante.Foto.includes("api/")) {
    fotoUrl = estudiante.Foto;
  } else {
    fotoUrl = `api/fotosperfil/${estudiante.Foto}`;
  }
} else {
  fotoUrl = estudiante.Genero === "Masculino"
    ? "api/res/perfilM1.jpg"
    : estudiante.Genero === "Femenino"
      ? "api/res/perfilF1.jpg"
      : "api/res/perfil_generico.jpg";
}


let fotoBase64 = "";

try {
  // Intentar cargar imagen
  const resp = await fetch(fotoUrl, { cache: "no-cache" });
  if (resp.ok && resp.headers.get("Content-Type")?.startsWith("image/")) {
    const blob = await resp.blob();
    fotoBase64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } else {
    console.warn(`No se encontró la imagen en: ${fotoUrl}`);
  }
} catch (e) {
  console.warn("Error al cargar la foto:", e);
}

// Si no se pudo cargar la imagen personalizada, usar la por defecto
if (!fotoBase64 || !fotoBase64.startsWith("data:image")) {
  try {
    const defaultUrl = estudiante.Genero === "Masculino"
      ? "api/res/perfilM1.jpg"
      : estudiante.Genero === "Femenino"
        ? "api/res/perfilF1.jpg"
        : "api/res/perfil_generico.jpg";

    const defaultResp = await fetch(defaultUrl);
    if (defaultResp.ok) {
      const blob = await defaultResp.blob();
      fotoBase64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    }
  } catch (e) {
    console.warn("No se pudo cargar la imagen por defecto:", e);
  }
}

// Finalmente, agregarla si se cargó correctamente
if (fotoBase64 && fotoBase64.startsWith("data:image")) {
  try {
    doc.setDrawColor(0, 85, 180);
    doc.setLineWidth(0.5);
    doc.roundedRect(pageW - 75, 64, 60, 60, 4, 4);
    doc.addImage(fotoBase64, "JPEG", pageW - 74, 65, 58, 58);
  } catch (imgErr) {
    console.warn("Error al agregar imagen:", imgErr);
  }
}


    // ========================== DATOS DEL ESTUDIANTE ==========================
    let posY = 70;
    const margenX = 20;
    const espacio = 13;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(0);

    const datos = [
      ["Nombre completo", `${estudiante.Nombre} ${estudiante.Apellido}`],
      ["Cédula de Identidad", estudiante.CI],
      ["Curso", estudiante.CursoDescripcion],
      ["Gestión", estudiante.Gestion],
      ["Fecha de inscripción", new Date(estudiante.FechaInscripcion).toLocaleDateString("es-BO")],
      ["Género", estudiante.Genero || "-"],
      ["Fecha de nacimiento", estudiante.Fech_Nac ? new Date(estudiante.Fech_Nac).toLocaleDateString("es-BO") : "-"],
      ["Celular personal", estudiante.Celular || "-"],
      ["Celular familiar", estudiante.Celfam || "-"],
      ["Correo electrónico", estudiante.Correo || "-"],
      ["Dirección", estudiante.Direccion || "-"]
    ];

    doc.setDrawColor(180);
    doc.roundedRect(margenX - 3, posY - 6, pageW - 95, datos.length * espacio + 10, 4, 4);

    datos.forEach(([campo, valor]) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${campo}:`, margenX, posY);
      doc.setFont("helvetica", "normal");
      doc.text(valor, margenX + 5, posY + 6);
      posY += espacio;
    });

    // ========================== MATERIAS ==========================
    if (estudiante.Materias && estudiante.Materias.length > 0) {
      const boxX = pageW - 75;
      const boxY = 130;
      const ancho = 60;
      const alto = estudiante.Materias.length * 12 + 28;

      doc.setDrawColor(0, 85, 180);
      doc.setLineWidth(0.6);
      doc.roundedRect(boxX, boxY, ancho, alto, 4, 4);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(0, 85, 180);
      doc.text("Materias:", boxX + 4, boxY + 6);

      doc.setFont("helvetica", "italic");
      doc.setFontSize(9);
      doc.setTextColor(0);
  

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(0);

      let yText = boxY + 11;
      estudiante.Materias.forEach(m => {
        doc.text(`• ${m.Materia || m.Descripcion}`, boxX + 6, yText);
        if (m.Profesor && m.Profesor.trim() !== "") {
          doc.setFontSize(8.5);
          doc.setTextColor(70);
          doc.text(`Prof: ${m.Profesor}`, boxX + 10, yText + 4);
          doc.setFontSize(9.5);
          doc.setTextColor(0);
          yText += 10;
        } else {
          yText += 6;
        }
      });
    }

    // ========================== FIRMA Y PIE ==========================
    posY += 20;
    doc.setDrawColor(100);
    doc.line(pageW / 2 - 30, posY, pageW / 2 + 30, posY);
    posY += 6;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    doc.text("Firma del Responsable", pageW / 2, posY, { align: "center" });

    doc.setDrawColor(0, 85, 180);
    doc.setLineWidth(0.8);
    doc.line(0, pageH - 15, pageW, pageH - 15);

    doc.setFontSize(9);
    doc.setTextColor(90);
    doc.text("© Unidad Educativa Walter Alpire Durán — La Paz, Bolivia", pageW / 2, pageH - 8, { align: "center" });

    // ========================== QR ==========================
    const textoQR = `Constancia emitida el ${fechaTexto} (${horaTexto}) para ${estudiante.Nombre} ${estudiante.Apellido}`;
    const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(textoQR)}`;
    try {
      const qrBase64 = await urlToBase64(qrURL);
      if (qrBase64 && qrBase64.startsWith("data:image")) {
        doc.addImage(qrBase64, "PNG", pageW - 38, pageH - 48, 25, 25);
      }
    } catch {
      console.warn("No se pudo generar QR.");
    }

    // ========================== DESCARGA / VISTA ==========================
    const pdfBlob = doc.output("blob");
    const pdfBlobUrl = URL.createObjectURL(pdfBlob);
    const nombreArchivo = `Constancia_${estudiante.Nombre}_${estudiante.CI}.pdf`;

    Swal.fire({
      title: "Constancia generada ✅",
      html: `<iframe src="${pdfBlobUrl}" width="100%" height="420px" style="border:none; border-radius:8px;"></iframe>
             <p class="mt-2 text-muted">Emitido el ${fechaTexto} — ${horaTexto}</p>`,
      width: 750,
      showCancelButton: true,
      showDenyButton: true,
      confirmButtonText: "📄 Abrir",
      denyButtonText: "⬇ Descargar",
      cancelButtonText: "❌ Cerrar",
      confirmButtonColor: "#198754",
      denyButtonColor: "#0d6efd",
      cancelButtonColor: "#dc3545",
      background: "#f8f9fa",
    }).then(result => {
      if (result.isConfirmed) {
        window.open(pdfBlobUrl, "_blank");
      } else if (result.isDenied) {
        doc.save(nombreArchivo);
      }
    });

  } catch (e) {
    Swal.close();
    console.error("Error al generar PDF:", e);
    Swal.fire("Error", "No se pudo generar la constancia", "error");
  }
}




async function mostrarOpcionesInscripcion() {
  Swal.fire({
    title: "Tipo de inscripción",
    icon: "question",
    showCancelButton: true,
    showDenyButton: true,
    confirmButtonText: "Inscripción normal",
    denyButtonText: "Inscripción año siguiente",
    cancelButtonText: "Cancelar"
  }).then((res) => {
    if (res.isConfirmed) insertarInscripcionSwal();
    if (res.isDenied) inscripcionAnioSiguienteSwal();
  });
}


async function insertarInscripcionSwal() {
    try {
    const gestionSeleccionada = document.getElementById("selectGestion")?.value || "";

const respEstudiantes = await fetch('api/mostrar_estudiantes_curso_inscripcion', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `IdCurso=0&Filtro=no_inscritos&Gestion=${gestionSeleccionada}&accion=mostrar_estudiantes`
});

        const dataEstudiantes = await respEstudiantes.json();

        if (!dataEstudiantes.resp || dataEstudiantes.estudiantes.length === 0) {
            Swal.fire("Información", "No hay estudiantes sin inscripción", "info");
            return;
        }

        // 🔹 Crear tabla de estudiantes no inscritos
        const filasEstudiantes = dataEstudiantes.estudiantes.map(est => `
            <tr>
                <td>${est.Nombre} ${est.Apellido}</td>
                <td>${est.CI}</td>
                <td><input type="checkbox" class="swal-estudiante" 
                    data-idest="${est.IdEst}" 
                    data-nombre="${est.Nombre}" 
                    data-apellido="${est.Apellido}" 
                    data-ci="${est.CI}">
                </td>
            </tr>
        `).join("");

        const tabla = `
            <table class="table table-bordered text-center">
                <thead>
                    <tr>
                        <th>Estudiante</th>
                        <th>CI</th>
                        <th>Seleccionar</th>
                    </tr>
                </thead>
                <tbody>${filasEstudiantes}</tbody>
            </table>
        `;

        // 🔹 Cargar cursos
        const respCursos = await fetch('api/cursos', {
            method: 'POST',
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "accion=cursos"
        });
        const dataCursos = await respCursos.json();
        const opcionesCursos = dataCursos.resp
            ? dataCursos.cursos.map(c => `<option value="${c.IdCurso}">${c.Nombre}</option>`).join("")
            : "";

        // 🔹 Fecha y gestión inicial
        const hoy = new Date();
        const offset = hoy.getTimezoneOffset();
        const fechaLocal = new Date(hoy.getTime() - offset * 60000).toISOString().split("T")[0];
        const gestionActual = hoy.getFullYear();

        // 🔹 Mostrar SweetAlert
        const result = await Swal.fire({
            title: 'Inscribir estudiantes',
            html: `
                <div class="mb-3">
                    <label>Curso:</label>
                    <select id="swal-curso" class="form-select">
                        <option value="" disabled selected>Seleccionar curso</option>
                        ${opcionesCursos}
                    </select>
                </div>
                <div class="mb-3">
                    <label>Gestión:</label>
                    <input type="number" id="swal-gestion" class="form-control" value="${gestionActual}" readonly>
                </div>
                <div class="mb-3">
                    <label>Fecha de inscripción:</label>
                    <input type="date" id="swal-fecha" class="form-control" value="${fechaLocal}">
                </div>
                <div style="max-height:300px; overflow:auto;">${tabla}</div>
            `,
            width: '70%',
            showCancelButton: true,
            confirmButtonText: 'Siguiente',
            cancelButtonText: 'Cancelar',
            didOpen: () => {
                // 🔹 Obtener los inputs del Swal
                const inputFecha = Swal.getPopup().querySelector("#swal-fecha");
                const inputGestion = Swal.getPopup().querySelector("#swal-gestion");

                // 🔹 Actualizar la gestión automáticamente al cambiar la fecha
                inputFecha.addEventListener("change", () => {
                    if (inputFecha.value) {
                        const anio = new Date(inputFecha.value).getFullYear();
                        inputGestion.value = anio;
                    }
                });
            },
            preConfirm: () => {
                const idCurso = document.getElementById('swal-curso').value;
                const fecha = document.getElementById('swal-fecha').value;
                const gestion = document.getElementById('swal-gestion').value;
                const checkboxes = Swal.getPopup().querySelectorAll('.swal-estudiante:checked');

                if (!idCurso) Swal.showValidationMessage("Debes seleccionar un curso");
                if (!fecha) Swal.showValidationMessage("Debes ingresar una fecha válida");
                if (!checkboxes.length) Swal.showValidationMessage("Debes seleccionar al menos un estudiante");

                return Array.from(checkboxes).map(cb => ({
                    IdEst: parseInt(cb.dataset.idest),
                    Nombre: cb.dataset.nombre,
                    Apellido: cb.dataset.apellido,
                    CI: cb.dataset.ci,
                    IdCurso: parseInt(idCurso),
                    Fecha: fecha,
                    Gestion: parseInt(gestion)
                }));
            }
        });

        if (!result.isConfirmed) return;

        const inscripciones = result.value;
        const nombreCurso = document.getElementById('swal-curso').selectedOptions[0].text;
        const fechaSeleccionada = inscripciones[0].Fecha;

        // 🔹 Confirmación final
        const listaEstudiantes = inscripciones.map(i => `${i.Nombre} ${i.Apellido} (CI: ${i.CI})`).join('<br>');
        const confirmar = await Swal.fire({
            title: `Confirmar inscripción`,
            html: `¿Está seguro de inscribir a los siguientes estudiantes al curso <b>${nombreCurso}</b> en la gestión <b>${inscripciones[0].Gestion}</b>?<br>
                   <b>Fecha:</b> ${fechaSeleccionada}<br><br>${listaEstudiantes}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, inscribir',
            cancelButtonText: 'Cancelar',
            width: '60%'
        });

        if (!confirmar.isConfirmed) return;

        // 🔹 Insertar inscripciones en la base de datos
        const respInsert = await fetch('api/insertar_inscripciones', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ inscripciones })
        });
        const dataInsert = await respInsert.json();

        if (dataInsert.resp) {
            Swal.fire("Éxito", dataInsert.msg, "success");
            cargarEstudiantes(); // recargar tabla principal
        } else {
            const msg = dataInsert.errores ? dataInsert.errores.join("<br>") : dataInsert.msg || "Ocurrió un error";
            Swal.fire("Error", msg, "error");
        }
            cargarEstudiantes(); // recargar tabla principal


    } catch (err) {
        console.error(err);
        Swal.fire("Error", "Error al cargar estudiantes o cursos", "error");
    }

}



async function inscripcionAnioSiguienteSwal() {
  try {
    const gestionOrigen = document.getElementById("selectGestion")?.value;

    if (!gestionOrigen || gestionOrigen === "todas") {
      Swal.fire("Atención", "Debes seleccionar una gestión específica", "warning");
      return;
    }

    // 🔹 Cursos
    const respCursos = await fetch('api/cursos', {
      method: 'POST',
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "accion=cursos"
    });
    const dataCursos = await respCursos.json();
    if (!dataCursos.resp) throw "Error cursos";

    const opcionesCursos = dataCursos.cursos
      .map(c => `<option value="${c.IdCurso}">${c.Nombre}</option>`)
      .join("");

    // 🔹 Fechas
    const hoy = new Date();
    const offset = hoy.getTimezoneOffset();
    const fechaHoy = new Date(hoy.getTime() - offset * 60000)
      .toISOString().split("T")[0];

    const gestionDestino = parseInt(gestionOrigen) + 1;

    const result = await Swal.fire({
      title: "Inscripción año siguiente",
      width: "70%",
      html: `
        <div class="row g-2">
          <div class="col-md-6">
            <label>Curso origen (${gestionOrigen}):</label>
            <select id="curso-origen" class="form-select">
              <option value="">Seleccionar curso</option>
              ${opcionesCursos}
            </select>
          </div>

          <div class="col-md-6">
            <label>Curso destino (${gestionDestino}):</label>
            <select id="curso-destino" class="form-select">
              <option value="">Seleccionar curso</option>
              ${opcionesCursos}
            </select>
          </div>
        </div>

        <hr>

        <label class="mt-2">Estudiantes inscritos:</label>
        <div id="lista-estudiantes"
             style="max-height:180px; overflow:auto; border:1px solid #ddd; border-radius:6px; padding:6px; font-size:0.9rem;">
          <em class="text-muted">Seleccione un curso origen</em>
        </div>

        <div class="row mt-3">
          <div class="col-md-6">
            <label>Gestión destino:</label>
            <input class="form-control" value="${gestionDestino}" readonly>
          </div>
          <div class="col-md-6">
            <label>Fecha de inscripción:</label>
            <input type="date" id="fecha-nueva" class="form-control" value="${fechaHoy}">
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Continuar",
      didOpen: () => {
        document
          .getElementById("curso-origen")
          .addEventListener("change", () =>
            cargarEstudiantesCursoOrigen(gestionOrigen)
          );
      },
      preConfirm: () => {
        const origen = document.getElementById("curso-origen").value;
        const destino = document.getElementById("curso-destino").value;
        const fecha = document.getElementById("fecha-nueva").value;

        if (!origen || !destino) {
          Swal.showValidationMessage("Selecciona curso origen y destino");
          return false;
        }
        if (origen === destino) {
          Swal.showValidationMessage("El curso origen y destino no pueden ser iguales");
          return false;
        }

        return {
          origen,
          destino,
          gestionOrigen: parseInt(gestionOrigen),
          gestionDestino,
          fecha
        };
      }
    });

    if (!result.isConfirmed) return;

    await confirmarYEnviarPromocion(result.value);

  } catch (e) {
    console.error(e);
    Swal.fire("Error", "Error en la promoción", "error");
  }
}



async function confirmarYEnviarPromocion(datos) {
  const confirmar = await Swal.fire({
    title: "Confirmar inscripción",
    html: `
      Se inscribirá a los estudiantes del curso seleccionado
      a la <b>gestión ${datos.gestionDestino}</b>.
      <br><br>¿Deseas continuar?
    `,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, inscribir",
    cancelButtonText: "Cancelar"
  });

  if (!confirmar.isConfirmed) return;

const params = new URLSearchParams({
  accion: "inscripcion_anio_siguiente",
  GestionOrigen: datos.gestionOrigen,
  GestionDestino: datos.gestionDestino,
  IdCursoOrigen: datos.origen,
  IdCursoDestino: datos.destino
});

const resp = await fetch("api/inscripcion_anio_siguiente", {
  method: "POST",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded"
  },
  body: params.toString()
});


  const data = await resp.json();

  if (data.resp) {
    Swal.fire("Éxito", data.msg, "success");
    cargarEstudiantes();
  } else {
    Swal.fire("Error", data.msg || "Error al inscribir", "error");
  }
}


async function modificarInscripcionSwal() {
    // 🔹 Cargar cursos disponibles
    const respCursos = await fetch("api/cursos", { method: "POST" });
    const dataCursos = await respCursos.json();

    if (!dataCursos.resp || dataCursos.cursos.length === 0) {
        Swal.fire("Información", "No hay cursos disponibles", "info");
        return;
    }

    // 🔹 Crear select de cursos
    let opcionesCursos = `<option value="" disabled selected>Seleccionar curso</option>`;
    dataCursos.cursos.forEach(c => {
        opcionesCursos += `<option value="${c.IdCurso}">${c.Nombre}</option>`;
    });

    // 🔹 Mostrar swal principal
    Swal.fire({
        title: "Modificar inscripción",
        html: `
            <div class="mb-3 text-start">
                <label class="form-label">Curso:</label>
                <select id="swal-curso" class="form-select">${opcionesCursos}</select>
            </div>
            <div class="mb-3 text-start">
                <label class="form-label">Estudiante:</label>
                <select id="swal-estudiante" class="form-select" disabled>
                    <option value="" selected>Seleccione un curso primero</option>
                </select>
            </div>
            <hr>
            <div id="swal-datos-modificar" class="text-start" style="display:none;">
                <h6 class="fw-bold mb-2">Datos a modificar</h6>
                <div class="mb-3">
                    <label class="form-label">Nuevo curso (opcional):</label>
                    <select id="swal-nuevo-curso" class="form-select">${opcionesCursos}</select>
                </div>
                <div class="mb-3">
                    <label class="form-label">Gestión:</label>
                    <input type="number" id="swal-gestion" class="form-control" value="${new Date().getFullYear()}">
                </div>
                <div class="mb-3">
                    <label class="form-label">Fecha de inscripción:</label>
                    <input type="date" id="swal-fecha" class="form-control" value="${new Date().toISOString().split('T')[0]}">
                </div>
            </div>
            <div class="text-end">
                <button id="btn-quitar" class="btn btn-danger mt-2" disabled>
                    <i class="bi bi-trash"></i> Quitar inscripción
                </button>
            </div>

<div class="text-end mt-2">
    <button id="btn-quitar-todo" class="btn btn-warning">
        <i class="bi bi-trash"></i> Quitar todas las inscripciones del curso
    </button>
</div>

        `,
        width: "60%",
        showCancelButton: true,
        confirmButtonText: "Guardar cambios",
        cancelButtonText: "Cancelar",
        didOpen: async () => {
            const selectCurso = Swal.getPopup().querySelector("#swal-curso");
            const selectEstudiante = Swal.getPopup().querySelector("#swal-estudiante");
            const datosModificar = Swal.getPopup().querySelector("#swal-datos-modificar");
            const inputGestion = Swal.getPopup().querySelector("#swal-gestion");
            const inputFecha = Swal.getPopup().querySelector("#swal-fecha");
            const btnQuitar = Swal.getPopup().querySelector("#btn-quitar");
            const selectGestionPrincipal = document.getElementById("selectGestion");
const btnQuitarTodo = Swal.getPopup().querySelector("#btn-quitar-todo");

btnQuitarTodo.addEventListener("click", async () => {
    const idCurso = selectCurso.value;
    const gestion = selectGestionPrincipal?.value;

    if (!idCurso || !gestion) {
        Swal.fire("Aviso", "Selecciona un curso y gestión primero", "warning");
        return;
    }

    const confirmar = await Swal.fire({
        title: "¿Eliminar todas las inscripciones?",
        html: `¿Seguro que deseas eliminar todas las inscripciones del curso <b>${selectCurso.selectedOptions[0].text}</b> para la gestión <b>${gestion}</b>?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar todo",
        cancelButtonText: "Cancelar",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6"
    });

    if (!confirmar.isConfirmed) return;

    // 🔹 Llamada a la API para eliminar todo el curso
    const resp = await fetch("api/eliminar_inscripciones_curso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ IdCurso: parseInt(idCurso), Gestion: parseInt(gestion) })
    });

    const data = await resp.json();

    if (data.resp) {
        Swal.fire("Éxito", `Se eliminaron ${data.total} inscripciones del curso`, "success");
        cargarEstudiantes();
        selectEstudiante.innerHTML = `<option>Seleccione un curso primero</option>`;
        datosModificar.style.display = "none";
        btnQuitar.disabled = true;
    } else {
        Swal.fire("Error", data.msg || "No se pudieron eliminar las inscripciones", "error");
    }
});


            // 🔹 Cargar estudiantes del curso seleccionado
            selectCurso.addEventListener("change", async () => {
                const idCurso = selectCurso.value;
                if (!idCurso) return;

                selectEstudiante.disabled = true;
                selectEstudiante.innerHTML = `<option>Cargando estudiantes...</option>`;

           const gestion = selectGestionPrincipal?.value || "";

if (!gestion) {
    Swal.fire("Aviso", "Seleccione una gestión primero", "warning");
    selectCurso.value = "";
    selectEstudiante.innerHTML = `<option>Seleccione un curso</option>`;
    return;
}

const respEst = await fetch("api/mostrar_estudiantes_curso_inscripcion", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `IdCurso=${idCurso}&Filtro=inscritos&Gestion=${gestion}&accion=mostrar_estudiantes`
});


                const dataEst = await respEst.json();
                if (!dataEst.resp || dataEst.estudiantes.length === 0) {
                    selectEstudiante.innerHTML = `<option>No hay estudiantes inscritos en este curso</option>`;
                    datosModificar.style.display = "none";
                    btnQuitar.disabled = true;
                    return;
                }

                let opciones = `<option value="" disabled selected>Seleccionar estudiante</option>`;
                dataEst.estudiantes.forEach(est => {
                    opciones += `
                        <option value="${est.IdEst}"
                            data-idinscripcion="${est.IdInscripcion}"
                            data-curso="${est.Curso}"
                            data-gestion="${est.Gestion}"
                            data-fecha="${est.Fecha ? est.Fecha.split(' ')[0] : ''}">
                            ${est.Nombre} ${est.Apellido} (CI: ${est.CI})
                        </option>`;
                });

                selectEstudiante.innerHTML = opciones;
                selectEstudiante.disabled = false;
            });

            // 🔹 Mostrar datos cuando selecciona estudiante
            selectEstudiante.addEventListener("change", (e) => {
                const opt = e.target.selectedOptions[0];
                if (!opt) return;

                datosModificar.style.display = "block";
                inputGestion.value = opt.dataset.gestion || new Date().getFullYear();
                inputFecha.value = opt.dataset.fecha || new Date().toISOString().split("T")[0];
                btnQuitar.disabled = false;
                btnQuitar.dataset.idinscripcion = opt.dataset.idinscripcion;
                btnQuitar.dataset.nombre = opt.textContent.split(" (CI")[0];
                btnQuitar.dataset.curso = opt.dataset.curso;
            });

            // 🔹 Botón eliminar inscripción con confirmación
            btnQuitar.addEventListener("click", async () => {
                const idInscripcion = btnQuitar.dataset.idinscripcion;
                const nombre = btnQuitar.dataset.nombre || "Estudiante";
                const curso = btnQuitar.dataset.curso || "Curso";

                const confirmar = await Swal.fire({
                    title: "¿Eliminar inscripción?",
                    html: `¿Seguro que deseas eliminar la inscripción de <b>${nombre}</b> del curso <b>${curso}</b>?`,
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonText: "Sí, eliminar",
                    cancelButtonText: "Cancelar",
                    confirmButtonColor: "#d33",
                    cancelButtonColor: "#3085d6"
                });

                if (!confirmar.isConfirmed) return;

                const resp = await fetch("api/eliminar_inscripcion", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ IdInscripcion: idInscripcion })
                });
                const data = await resp.json();

                if (data.resp) {
                    await Swal.fire({
                        icon: "success",
                        title: "Eliminado con éxito",
                        text: `La inscripción de ${nombre} fue eliminada correctamente.`,
                        timer: 2000,
                        showConfirmButton: false
                    });
                    cargarEstudiantes();
                } else {
                    Swal.fire("Error", data.msg || "No se pudo eliminar la inscripción", "error");
                }
            });
        },
        preConfirm: () => {
            const cursoOriginal = document.getElementById("swal-curso").selectedOptions[0]?.text || "";
            const idEst = parseInt(document.getElementById("swal-estudiante").value);
            const nombreEst = document.getElementById("swal-estudiante").selectedOptions[0]?.text.split(" (CI")[0] || "";
            const idCursoNuevo = parseInt(document.getElementById("swal-nuevo-curso").value);
            const cursoNuevo = document.getElementById("swal-nuevo-curso").selectedOptions[0]?.text || "";
            const gestion = parseInt(document.getElementById("swal-gestion").value);
            const fecha = document.getElementById("swal-fecha").value;

            if (!idEst || !gestion || !fecha) {
                Swal.showValidationMessage("Todos los campos son obligatorios");
                return false;
            }

            return { IdEst: idEst, Nombre: nombreEst, IdCurso: idCursoNuevo, Curso: cursoNuevo, Gestion: gestion, Fecha: fecha, CursoAnterior: cursoOriginal };
        }
    }).then(async (result) => {
        if (!result.isConfirmed) return;
        const mod = result.value;

        const confirmar = await Swal.fire({
            title: "Confirmar modificación",
            html: `
                ¿Deseas modificar los datos de <b>${mod.Nombre}</b>?<br>
                <b>Curso actual:</b> ${mod.CursoAnterior}<br>
                <b>Nuevo curso:</b> ${mod.Curso}<br>
                <b>Gestión:</b> ${mod.Gestion}
            `,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, modificar",
            cancelButtonText: "Cancelar"
        });

        if (!confirmar.isConfirmed) return;

        const resp = await fetch("api/modificar_inscripciones", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ modificaciones: [mod] })
        });

        const data = await resp.json();
        if (data.resp) {
            Swal.fire("Éxito", "Inscripción modificada correctamente", "success");
            cargarEstudiantes();
        } else {
            Swal.fire("Error", data.msg || "No se pudo modificar la inscripción", "error");
        }
        cargarEstudiantes();
    });
}




async function cargarEstudiantesPorCurso(idCurso = 0, gestion = "") {
    try {
        const resp = await fetch('api/mostrar_estudiantes_curso_inscripcion', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `IdCurso=${idCurso}&Filtro=inscritos&Gestion=${gestion}&accion=mostrar_estudiantes`
        });
        return await resp.json();
    } catch (err) {
        console.error(err);
        return { resp: false, estudiantes: [] };
    }
}

async function cargarEstudiantesCursoOrigen(gestion) {
    const idCurso = document.getElementById("curso-origen").value;
    const contenedor = document.getElementById("lista-estudiantes");

    if (!idCurso) {
        contenedor.innerHTML = "<em class='text-muted'>Seleccione un curso</em>";
        return;
    }

    contenedor.innerHTML = "Cargando estudiantes...";

    const data = await cargarEstudiantesPorCurso(idCurso, gestion);

    if (!data.resp || data.estudiantes.length === 0) {
        contenedor.innerHTML = "<em>No hay estudiantes inscritos</em>";
        return;
    }

    contenedor.innerHTML = data.estudiantes
        .map(e => `• ${e.Nombre} ${e.Apellido}`)
        .join("<br>");
}



function notassecretaria() {
    let contenido = `
      <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Notas de los Estudiantes</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
  <div class="d-flex gap-2 flex-wrap">


<select id="selectCurso" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Curso</option>
</select>

<select id="selectMateria" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Materia</option>
</select>

<select id="selectGestionNotas" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Gestion</option>
</select>

   <input type="text" id="selectBusquedaNotas" class="form-control rounded-3 select-desactivado" 
placeholder="Buscar estudiante, CI o curso..." style="width:200px;">

<select id="selectFiltroNotas" class="form-select select-desactivado   rounded-3  " style="width  :150px;">
    <option value="todos">📋 Mostrar todos</option>
    <option value="riesgo">⚠️ En riesgo de aplazo</option>
    <option value="ok">✅ Rendimiento satisfactorio</option>
</select>

  </div>



</div>

<br></br>
 <div class="table-responsive">
        <table class="table table-bordered text-center tabla-notas">
          <thead class="thead-dark" id="tabla-head">
            <tr>
              <th class="fw-normal">Apellido</th>
              <th class="fw-normal">Nombre</th>
              <th class="fw-normal">Curso</th>
              <th class="fw-normal">CI</th>
              <!-- 🔹 aquí van los periodos dinámicos -->
              <th>Promedio Final</th>
            </tr>
          </thead>
          <tbody id="tabla-estudiantes-body">
            <tr><td colspan="99">Cargando estudiantes...</td></tr>
          </tbody>
        </table>
      </div>


        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="imprimirNotasPDF();">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;" >
              Imprimir
            </button>
          </div>
<div class="d-flex justify-content-start bg-info rounded-5 align-items-center gap-2">
  <div class="input-group" style="width: auto;">
    <select id="selectPeriodo" class="form-select rounded-start-3 select-desactivado" style="width:180px;">
      <option value="1">Primer Trimestre</option>
      <option value="2">Segundo Trimestre</option>
      <option value="3">Tercer Trimestre</option>
    </select>
    <button class="btn btn-info text-white btn-animado rounded-end-3 d-flex align-items-center gap-2" 
            onclick="insertarNotasTablaSwal()">
      <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
      Registrar
    </button>
  </div>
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

      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}

.fila-modificada {
    background-color: #fff3cd !important;
}


      </style>
    `;

document.getElementById('contenido-maestro').innerHTML = contenido;


  // 🔹 Función para traer periodos de la gestión
  // ============================
// 🔹 Función para traer periodos de la gestión
function cargarPeriodos(gestion) {
    return fetch("api/periodos", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "gestion=" + gestion
    })
    .then(r => r.json())
    .then(data => data.periodos || []);
}


// 🔹 Función principal para cargar estudiantes y notas
window.cargarEstudiantesNotas = async function (idCurso, idMateria) {
    try {
        // 🔹 Obtener gestión desde el select
        const selectGestion = document.getElementById("selectGestionNotas");
        const gestion = selectGestion?.value || new Date().getFullYear();

        // 🔹 Traer todos los periodos de esa gestión
        const periodos = await cargarPeriodos(gestion);

        // 🔹 Filtrar solo trimestres de la gestión seleccionada
        const periodosFiltrados = periodos.filter(
            p => parseInt(p.Gestion) === parseInt(gestion) && p.Tipo === "Trimestre"
        );

        // 🔹 Construir cabecera dinámica
        let thead = `
            <tr>
                <th class="fw-normal">Apellido</th>
                <th class="fw-normal">Nombre</th>
                <th class="fw-normal">Curso</th>
                <th class="fw-normal">CI</th>`;

        periodosFiltrados.forEach(p => {
            thead += `<th class="fw-normal">Trimestre ${p.Numero}</th>`;
        });

        thead += `<th class="fw-normal">Promedio Final</th></tr>`;
        document.getElementById("tabla-head").innerHTML = thead;

        // 🔹 Enviar gestión seleccionada a la API
        const body = `accion=mostrar_estudiantes_notas`
            + `&IdCurso=${idCurso}`
            + `&IdMateria=${idMateria}`
            + `&gestion=${gestion}`;

        const res = await fetch("api/mostrar_estudiantes_notas", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body
        });

        const data = await res.json();

        let tbody = document.getElementById("tabla-estudiantes-body");
        tbody.innerHTML = "";

        if (data.resp && data.estudiantes.length > 0) {
            data.estudiantes.forEach(est => {
                let fila = document.createElement("tr");
                fila.dataset.idest = est.IdEst;

                fila.innerHTML = `
                    <td>${est.Apellido}</td>
                    <td>${est.Nombre}</td>
                    <td>${est.Curso}</td>
                    <td>${est.CI}</td>`;

                // 🔹 Notas por trimestre
                periodosFiltrados.forEach(p => {
                    let nota = est[`Trimestre${p.Numero}`] ?? "-";
                    let estilo = (nota !== "-" && nota < 51)
                        ? "color:red;font-weight:bold;"
                        : "";
                    fila.innerHTML += `<td style="${estilo}">${nota}</td>`;
                });

                // 🔹 Promedio Final
                let estiloPromedio =
                    (est.PromedioFinal !== "-" && est.PromedioFinal < 51)
                        ? "color:red;font-weight:bold;"
                        : "";

                fila.innerHTML += `
                    <td style="font-size:1.1rem; ${estiloPromedio}">
                        ${est.PromedioFinal ?? "-"}
                    </td>`;

                tbody.appendChild(fila);
            });

            // 🔥 Reaplicar filtros y resaltados si existen
            filtrarNotasPorRendimiento?.();
            buscarNotasEstudiantes?.();

        } else {
            tbody.innerHTML =
                '<tr><td colspan="99">No hay notas registradas</td></tr>';
        }

    } catch (err) {
        console.error("Error cargando estudiantes:", err);
    }
};


document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "selectBusquedaNotas") {
        buscarNotasEstudiantes();
    }
});

document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "selectFiltroNotas") {
        filtrarNotasPorRendimiento();
    }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "selectGestionNotas") {
    let idCurso = document.getElementById("selectCurso").value;
    if (idCurso) {
      cargarMaterias(idCurso);
      cargarEstudiantesNotas(idCurso, '');
    }
  }
});


// ============================
// Cargar cursos al iniciar
// ============================
function cargarCursos() {
  fetch("api/cursos", { method: "POST" })
    .then(r => r.json())
    .then(data => {
      let selectCurso = document.getElementById("selectCurso");
      selectCurso.innerHTML = "<option selected disabled>Curso</option>";
      if (data.resp) {
        data.cursos.forEach(c => {
          let op = document.createElement("option");
          op.value = c.IdCurso;
          op.textContent = c.Nombre;
          selectCurso.appendChild(op);
        });
      }
    })
    .catch(err => console.error("Error cargando cursos:", err));
}

// ============================
// Cargar materias al seleccionar curso
// ============================
function cargarMaterias(idCurso) {

  const gestion = document.getElementById("selectGestionNotas")?.value 
                  || new Date().getFullYear();

  fetch("api/mostrar_relaciones", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "IdCurso=" + idCurso + "&Gestion=" + gestion
  })
  .then(r => r.json())
  .then(data => {
    let selectMateria = document.getElementById("selectMateria");
    selectMateria.innerHTML = "<option selected>Materia</option>";

    if (data.resp && data.relaciones.length > 0) {
      data.relaciones.forEach(rel => {
        let op = document.createElement("option");
        op.value = rel.IdMateria;
        op.textContent = rel.Materia + " (" + rel.Profesor + ")";
        selectMateria.appendChild(op);
      });
    } else {
      let op = document.createElement("option");
      op.textContent = `⚠️ No hay materias para este curso en ${gestion}`;
      op.disabled = true;
      selectMateria.appendChild(op);
    }
  })
  .catch(err => console.error("Error cargando materias:", err));
}

// ============================
// Eventos de cambio en selects
// ============================
document.addEventListener("change", (e) => {
  if (e.target.id === "selectCurso") {
    let idCurso = e.target.value;
    cargarMaterias(idCurso);
    cargarEstudiantesNotas(idCurso, ''); // carga estudiantes aunque no haya materia
  }

  if (e.target.id === "selectMateria") {
    let idCurso = document.getElementById("selectCurso").value;
    let idMateria = e.target.value || ''; // vacio si no hay seleccion
    cargarEstudiantesNotas(idCurso, idMateria);
  }



});

// ============================
// Cargar estudiantes para el buscador
// ============================




// ============================
// Inicializar
// ============================
cargarCursos();
cargarGestionesNotas();
}

//GENERAR PDF NOTAS
function imprimirNotasPDF() {
  generarPDFDesdeTabla("tabla-estudiantes-body", "Listado de Inscripciones de los Estudiantes", "inscripciones.pdf", {
    "Gestión": document.getElementById("selectGestion")?.value || "No especificada",
    "Curso": document.getElementById("selectCurso")?.value || "Todos los cursos",
    "Filtro": document.getElementById("selectFiltro")?.value || "Todos inscritos y no inscritos"
  });
}


async function cargarGestionesNotas() {
  try {
    const res = await fetch("api/gestiones", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestionNotas");
    select.innerHTML = ""; // limpiar opciones previas

    if (data.resp) {
      const gestionActual = new Date().getFullYear().toString(); // 🔹 año actual (por ejemplo "2025")

      data.gestiones.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;

        // 🔹 Si la gestión coincide con el año actual, la seleccionamos
        if (g === gestionActual) {
          option.selected = true;
        }

        select.appendChild(option);
      });

      // 🔹 Si el año actual no está en la lista, selecciona la más reciente
      if (!data.gestiones.includes(gestionActual)) {
        select.value = data.ultima || data.gestiones[0];
      }

    } else {
      select.innerHTML = `<option value="">${data.msg}</option>`;
    }
  } catch (err) {
    console.error("Error al cargar gestiones:", err);
  }
}

async function buscarNotasEstudiantes() {
    const input = document.getElementById("selectBusquedaNotas");
    if (!input) return;

    const filtro = input.value.toLowerCase().trim();
    const filas = document.querySelectorAll("#tabla-estudiantes-body tr");

    filas.forEach(fila => {
        const apellido = fila.children[0]?.textContent.toLowerCase() || "";
        const nombre   = fila.children[1]?.textContent.toLowerCase() || "";
        const ci       = fila.children[3]?.textContent.toLowerCase() || "";

        const coincide =
            apellido.includes(filtro) ||
            nombre.includes(filtro) ||
            ci.includes(filtro);

        fila.style.display = coincide ? "" : "none";
    });
}



async function filtrarNotasPorRendimiento() {
    const filtro = document.getElementById("selectFiltroNotas")?.value || "todos";
    const filas = document.querySelectorAll("#tabla-estudiantes-body tr");

    filas.forEach(fila => {
        const celdas = fila.querySelectorAll("td");

        // 🔹 Índices:
        // 0 Apellido | 1 Nombre | 2 Curso | 3 CI
        // 4 T1 | 5 T2 | 6 T3 | 7 Promedio (puede variar)
        let notas = [];

        for (let i = 4; i < celdas.length; i++) {
            let valor = parseFloat(celdas[i].textContent);
            if (!isNaN(valor)) notas.push(valor);
        }

        const enRiesgo = notas.some(n => n <= 51);
        const buenCamino = notas.length > 0 && notas.every(n => n > 51);

        if (filtro === "riesgo") {
            fila.style.display = enRiesgo ? "" : "none";
        } 
        else if (filtro === "ok") {
            fila.style.display = buenCamino ? "" : "none";
        } 
        else {
            fila.style.display = "";
        }
    });
}


async function insertarNotasTablaSwal() {


    const selectMateria = document.getElementById("selectMateria");
    const selectPeriodo = document.getElementById("selectPeriodo");
    const selectCurso   = document.getElementById("selectCurso");

    const idMateria = selectMateria.value;
    const idPeriodo = parseInt(selectPeriodo.value);
    const gestion   = new Date().getFullYear(); // puedes hacerlo dinámico

    if (!idMateria) {
        Swal.fire("Error", "Debes seleccionar una materia", "error");
        return;
    }

    if (!idPeriodo || isNaN(idPeriodo)) {
        Swal.fire("Error", "Debes seleccionar un periodo válido", "error");
        return;
    }

    // 1. Obtener tabla original
    let tablaOriginal = document.querySelector(".tabla-notas");
    if (!tablaOriginal) {
        Swal.fire("Error", "No se encontró la tabla de estudiantes", "error");
        return;
    }

    // 2. Clonamos la tabla
    let tablaClone = tablaOriginal.cloneNode(true);

    // 3. Identificar la columna del periodo dinámicamente
    let ths = tablaClone.querySelectorAll("thead th");
    let colIndex = Array.from(ths).findIndex(th => th.innerText.includes(`Trimestre ${idPeriodo}`));
    if (colIndex === -1) {
        Swal.fire("Error", `No se encontró la columna para el Trimestre ${idPeriodo}`, "error");
        return;
    }

    // 4. Ocultar columnas que no interesan (solo mostrar datos básicos + columna de notas)
    ths.forEach((th, idx) => {
        if (![0,1,2,3,colIndex].includes(idx)) th.style.display = "none";
    });

    let filas = tablaClone.querySelectorAll("tbody tr");
    filas.forEach(fila => {
        let celdas = fila.querySelectorAll("td");
        celdas.forEach((td, idx) => {
            if (idx === colIndex) {
                let valor = td.innerText.trim();
                td.innerHTML = `<input type="number" min="0" max="100" value="${valor === '-' ? '' : valor}" style="width:70px; text-align:center;" />`;
            } else if (![0,1,2,3,colIndex].includes(idx)) {
                td.style.display = "none";
            }
        });
    });

    // 5. Mostrar en SweetAlert
    Swal.fire({
         title: `Insertar Notas - Trimestre ${idPeriodo}`,
    html: `
        <input 
            type="text" 
            id="buscarNotasSwal" 
            class="swal2-input"
            placeholder="Buscar por apellido, nombre o CI"
            style="width:60%; margin-bottom:10px;"
        >
        ${tablaClone.outerHTML}
    `,
        width: "80%",
        showCancelButton: true,
        confirmButtonText: "Guardar",
        cancelButtonText: "Cancelar",
    didOpen: () => {
    const popup = Swal.getPopup();

    // 🔍 Buscador
    popup.querySelector("#buscarNotasSwal")
        .addEventListener("input", buscarNotasSwal);

    // ✏️ Detectar cambios en notas
    popup.querySelectorAll("tbody input[type='number']")
        .forEach(input => {
            input.addEventListener("input", () => {
                const fila = input.closest("tr");
                fila.classList.add("fila-modificada");
            });
        });
},


        preConfirm: () => {
            let datos = [];
            let filasSwal = Swal.getPopup().querySelectorAll("tbody tr");

            filasSwal.forEach(fila => {
                let idEst = fila.dataset.idest; // <- debe estar en <tr data-idest="...">
                let nota  = fila.querySelectorAll("td")[colIndex]?.querySelector("input")?.value;

                if (idEst && nota !== "") {
                    datos.push({ IdEst: idEst, Nota: Math.round(Number(nota)) });
                }
            });

            if (datos.length === 0) {
                Swal.showValidationMessage("No hay notas válidas para enviar.");
            }

            console.log("Datos a enviar:", datos);
            return datos;
        }
    }).then(result => {
        if (result.isConfirmed) {
            let notas = result.value;
            if (!notas || notas.length === 0) return;

            fetch("api/insertar_varias_notas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    accion: "insertar_varias_notas",
                    IdMateria: idMateria,
                    IdPeriodo: idPeriodo,
                    Gestion: gestion,
                    notas
                })
            })
            .then(r => r.json())
            .then(data => {
                if (data.resp) {
                    Swal.fire("Éxito", data.msg, "success");
                    let idCurso = selectCurso.value;
                    window.cargarEstudiantesNotas(idCurso, idMateria, gestion);
                } else {
                    let msg = data.msg || "No se pudieron insertar las notas";
                    if (data.errores && data.errores.length) {
                        msg += "<br>" + data.errores.join("<br>");
                    }
                    Swal.fire("Error", msg, "error");
                }
            })
            .catch(err => {
                console.error("Error al insertar notas:", err);
                Swal.fire("Error", "Ocurrió un problema al insertar las notas", "error");
            });
        }
    });
}


async function buscarNotasSwal() {
    const popup = Swal.getPopup();
    const filtro = popup.querySelector("#buscarNotasSwal").value.toLowerCase().trim();
    const filas = popup.querySelectorAll("tbody tr");

    filas.forEach(fila => {
        const apellido = fila.children[0]?.textContent.toLowerCase() || "";
        const nombre   = fila.children[1]?.textContent.toLowerCase() || "";
        const ci       = fila.children[3]?.textContent.toLowerCase() || "";

        const coincide =
            apellido.includes(filtro) ||
            nombre.includes(filtro) ||
            ci.includes(filtro);

        fila.style.display = coincide ? "" : "none";
    });
}

//INSERTAR NOTA ESTUDIANTE





function secretariacursos()
{

   let contenido = `
      <br><br>
      <div class=" mt-4">
      <br><br>
   

        <h2 class="mb-4 titu text-center display-5  ">Cursos Registrados</h2>
      <br><br>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">



</div>

    
 <div class="table-responsive">
  <table class="table table-bordered text-center tabla-notas">
    <thead class="thead-dark">
      <tr>
        <th class="fw-normal" >IdCurso:</th>
        <th class="fw-normal">Nombre</th>
        <th class="fw-normal" ">Descripcion</th>

      </tr>
    </thead>
    <tbody id="tabla-cursos-body">
      <tr><td colspan="5">Cargando materias...</td></tr>
    </tbody>
  </table>
</div>


        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
              Imprimir
            </button>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" data-bs-toggle="modal" data-bs-target="#modalCurso">
              <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
              Nuevo
            </button>
       <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" 
        data-bs-toggle="modal" 
        data-bs-target="#modalModificarCurso"
        onclick="abrirEditarCurso('1', 'Matemáticas', 'Curso de álgebra')">
    <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
    Modificar
</button>
          </div>
        </div>
      </div>



<!-- Modal Modificar Curso -->
<div class="modal fade" id="modalModificarCurso" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header bg-warning text-white">
        <h5 class="modal-title">Modificar Curso</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <div class="modal-body">
        <!-- Select IdCurso -->
        <label class="form-label">Seleccionar Curso:</label>
        <select id="selectIdCurso" class="form-select mb-2">
          <option value="">Cargando cursos...</option>
        </select>

        <label class="form-label">Nombre:</label>
        <input type="text" id="modNombre" class="form-control mb-2" placeholder="Nombre del curso">

        <label class="form-label">Descripción:</label>
        <input type="text" id="modDescripcion" class="form-control" placeholder="Descripción del curso">
      </div>

      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
        <button class="btn btn-warning fw-normal" onclick="modificarCurso()">Guardar cambios</button>
    <button class="btn btn-danger fw-normal" onclick="eliminarCurso()">Eliminar</button>
      </div>
    </div>
  </div>
</div>





<!-- Modal -->
<div class="modal fade" id="modalCurso" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header bg-success text-white">
        <h5 class="modal-title">Registrar Curso</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>

<!-- Modal INSERTAR Curso -->
      <div class="modal-body">
        <label class="form-label ">Id Curso:</label>
        <input type="text" id="IdCurso" class="form-control mb-2" placeholder="Ej: 21">

        <label class="form-label ">Abreviacion:</label>
        <input type="text" id="Nombre" class="form-control mb-2" placeholder="Ej: 2'A'">

        <label class="form-label ">Nombre:</label>
        <input type="text" id="Descripcion" class="form-control" placeholder="Ej: Segundo A">
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
        <button class="btn btn-success fw-normal" onclick="insertarCurso()">Insertar</button>
      </div>




    </div>
  </div>
</div>

      <style>
    .titu {
  color: #007bff;
  animation: fadeInDown 1s ease forwards;
  letter-spacing: 4px; /* Ajusta este valor a tu gusto */
}
        .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2.5rem; }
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

   
      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}



      </style>
    `;

    document.getElementById('contenido-maestro').innerHTML = contenido;

setTimeout(() => {
    fetch('api/cursos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
       
    })
    .then(response => response.json())
    .then(data => {
        let tbody = document.getElementById('tabla-cursos-body');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (data.resp && data.cursos && data.cursos.length > 0) {
            data.cursos.forEach(curso => {
                let fila = `
                    <tr>
                        <td>${curso.IdCurso}</td>
                        <td>${curso.Nombre}</td>
                        <td>${curso.Descripcion}</td>
                    </tr>
                `;
                tbody.insertAdjacentHTML('beforeend', fila);
            });
        } else {
            tbody.innerHTML = '<tr><td colspan="3">No tienes cursos asignados.</td></tr>';
        }
    })
    .catch(error => {
        console.error("Error al cargar cursos:", error);
        let tbody = document.getElementById('tabla-cursos-body');
        if (tbody) {
            tbody.innerHTML = '<tr><td colspan="3">Error al cargar los cursos.</td></tr>';
        }
    });
}, 0); // Espera que el DOM se pinte



function cargarCursosSelect() {
  fetch('api/cursos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  })
  .then(res => res.json())
  .then(data => {
    const select = document.getElementById('selectIdCurso');
    if (!select) return;
    
    select.innerHTML = '<option value="">Selecciona un curso</option>';
    if (data.resp && data.cursos) {
      data.cursos.forEach(curso => {
        select.innerHTML += `<option value="${curso.IdCurso}" data-nombre="${curso.Nombre}" data-descripcion="${curso.Descripcion}">${curso.IdCurso}</option>`;
      });
    }
  })
  .catch(err => console.error('Error cargando cursos:', err));
}

// Cuando cambie el select, llenar los campos
document.getElementById('selectIdCurso').addEventListener('change', function() {
  const selected = this.options[this.selectedIndex];
  document.getElementById('modNombre').value = selected.dataset.nombre || '';
  document.getElementById('modDescripcion').value = selected.dataset.descripcion || '';
});

// Función para enviar cambios

// Llamar a cargar cursos cada vez que se abre el modal
const modalModificar = document.getElementById('modalModificarCurso');
modalModificar.addEventListener('show.bs.modal', cargarCursosSelect);


}



function modificarCurso() {
  const IdCurso = document.getElementById('selectIdCurso').value;
  const Nombre = document.getElementById('modNombre').value.trim();
  const Descripcion = document.getElementById('modDescripcion').value.trim();

  if (!IdCurso || !Nombre || !Descripcion) {
    Swal.fire("Atención", "Por favor, completa todos los campos.", "warning");
    return;
  }

  fetch('api/modificarCurso', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ IdCurso, Nombre, Descripcion })
  })
  .then(res => res.json())
  .then(data => {
    console.log("Respuesta del servidor:", data); // <-- Depuración

    if (data.resp) {
      Swal.fire("Éxito", data.msg, "success");

      let modal = bootstrap.Modal.getInstance(document.getElementById('modalModificarCurso'));
      if (modal) modal.hide();

      // Refresca tabla y select
      secretariacursos();
      cargarCursosSelect();
    } else {
      Swal.fire("Error", data.msg, "error");
    }
  })
  .catch(err => {
    console.error("Error en la petición:", err);
      Swal.fire("Éxito", data.msg, "success");

  });
}




function insertarCurso() {
    let IdCurso = document.getElementById("IdCurso").value.trim();
    let Nombre = document.getElementById("Nombre").value.trim();
    let Descripcion = document.getElementById("Descripcion").value.trim();

    if (!IdCurso || !Nombre || !Descripcion) {
        Swal.fire("Atención", "Por favor, completa todos los campos.", "warning");
        return;
    }

    fetch('api/insertarCurso', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            IdCurso: IdCurso,
            Nombre: Nombre,
            Descripcion: Descripcion
        })
    })
    .then(res => res.json()) // 👈 convertir la respuesta a JSON
    .then(data => {
        if (data.resp) {
            Swal.fire("Éxito", data.msg, "success");

            // Cierra modal si lo estás usando
            let modal = bootstrap.Modal.getInstance(document.getElementById('modalCurso'));
            if (modal) modal.hide();

            // Limpia los campos
            document.getElementById("IdCurso").value = "";
            document.getElementById("Nombre").value = "";
            document.getElementById("Descripcion").value = "";

            // Refresca tabla
            secretariacursos();
        } else {
            Swal.fire("Error", data.msg, "error");
        }
    })
    .catch(err => {
        console.error("Error en la petición:", err);
        Swal.fire("Error", "Hubo un problema con la conexión.", "error");
    });

    
}
function eliminarCurso() {
    const IdCurso = document.getElementById("selectIdCurso").value;

    if (!IdCurso) {
        Swal.fire("Atención", "Por favor, selecciona un curso para eliminar.", "warning");
        return;
    }

    // Confirmación antes de eliminar
    Swal.fire({
        title: "¿Estás seguro?",
        text: `Se eliminará el curso con Id ${IdCurso}`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (!result.isConfirmed) return;

        fetch("api/eliminarCurso", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ IdCurso })
        })
        .then(res => res.json())
        .then(data => {
            if (data.resp) {
                // Mostramos el SweetAlert y luego ejecutamos la limpieza y refresco
                Swal.fire("Éxito", data.msg, "success").then(() => {

                    // Cerrar modal si existe
                    const modal = bootstrap.Modal.getInstance(document.getElementById('modalModificarCurso'));
                    if (modal) modal.hide();

                    // Refrescar tabla de cursos
                    if (typeof secretariacursos === "function") secretariacursos();

                    // Refrescar select de cursos
                    if (typeof cargarCursosSelect === "function") cargarCursosSelect();

                    // Limpiar selección y campos
                    const select = document.getElementById("selectIdCurso");
                    const nombre = document.getElementById("modNombre");
                    const descripcion = document.getElementById("modDescripcion");
                    if (select) select.value = "";
                    if (nombre) nombre.value = "";
                    if (descripcion) descripcion.value = "";
                });
            } else {
                Swal.fire("Error", data.msg, "error");
            }
        })
        .catch(err => {
            console.error("Error en la petición:", err);
            Swal.fire("Error", "Hubo un problema con la conexión.", "error");
        });
    });
}



//CARGARMATERIAS




function secretariamaterias()
{

   let contenido = `
      <br><br>
      <div class=" mt-4">
      <br><br>
   

        <h2 class="mb-4 titu text-center display-5  ">Control de Materias</h2>
      <br><br>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">



</div>

    
 <div class="table-responsive">
  <table class="table table-bordered text-center tabla-notas">
    <thead class="thead-dark">
      <tr>
        <th class="fw-normal" >IdMateria:</th>
        <th class="fw-normal">Nombre</th>
        <th class="fw-normal" ">Descripcion</th>

      </tr>
    </thead>
    <tbody id="tabla-materias-body">
      <tr><td colspan="5">Cargando materias...</td></tr>
    </tbody>
  </table>
</div>


        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
              Imprimir
            </button>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" data-bs-toggle="modal" data-bs-target="#modalMateria">
              <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
              Nuevo
            </button>
 <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" 
        data-bs-toggle="modal" 
        data-bs-target="#modalModificarMateria"
        onclick="abrirEditarMateria('101', 'Matemáticas', 'Curso de álgebra')">
    <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
    Modificar
</button>

          </div>
        </div>
      </div>



<!-- Modal Modificar Materia -->
<div class="modal fade" id="modalModificarMateria" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header bg-warning text-white">
        <h5 class="modal-title">Modificar Materia</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <div class="modal-body">
        <!-- Select IdMateria -->
        <label class="form-label">Seleccionar Materia:</label>
        <select id="selectIdMateria" class="form-select mb-2">
          <option value="">Cargando materias...</option>
        </select>

        <label class="form-label">Nombre:</label>
        <input type="text" id="modNombreMateria" class="form-control mb-2" placeholder="Nombre de la materia">

        <label class="form-label">Descripción:</label>
        <input type="text" id="modDescripcionMateria" class="form-control" placeholder="Descripción de la materia">
      </div>

      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
        <button class="btn btn-warning fw-normal" onclick="modificarMateria()">Guardar cambios</button>
        <button class="btn btn-danger fw-normal" onclick="eliminarMateria()">Eliminar</button>
      </div>
    </div>
  </div>
</div>



    <!-- Modal para Materias -->
      <div class="modal fade" id="modalMateria" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header bg-primary text-white">
              <h5 class="modal-title">Registrar Materia</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <label class="form-label">Id Materia:</label>
              <input type="text" id="IdMateria" class="form-control mb-2" placeholder="Ej: 101">

              <label class="form-label">Nombre:</label>
              <input type="text" id="NombreMateria" class="form-control mb-2" placeholder="Ej: MAT">

              <label class="form-label">Descripción:</label>
              <input type="text" id="DescripcionMateria" class="form-control" placeholder="Ej: Matemáticas">
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
              <button class="btn btn-primary" onclick="insertarMateria()">Insertar</button>
            </div>
          </div>
        </div>
      </div>


    </div>
  </div>
</div>

      <style>
    .titu {
  color: #007bff;
  animation: fadeInDown 1s ease forwards;
  letter-spacing: 4px; /* Ajusta este valor a tu gusto */
}
        .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2.5rem; }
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

   
      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}



      </style>
    `;

    document.getElementById('contenido-maestro').innerHTML = contenido;

setTimeout(() => {
    fetch('api/materiassecre', {
      
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
    })
    .then(response => response.json())
    .then(data => {
        let tbody = document.getElementById('tabla-materias-body');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (data.resp && data.materias && data.materias.length > 0) {
            data.materias.forEach(materia => {
                let fila = `
                    <tr>
                        <td>${materia.IdMateria}</td>
                        <td>${materia.Nombre}</td>
                        <td>${materia.Descripcion}</td>
                    </tr>
                `;
                tbody.insertAdjacentHTML('beforeend', fila);
            });
        } else {
            tbody.innerHTML = '<tr><td colspan="3">No hay materias registradas.</td></tr>';
        }
    })
    .catch(error => {
        console.error("Error al cargar materias:", error);
        let tbody = document.getElementById('tabla-materias-body');
        if (tbody) {
            tbody.innerHTML = '<tr><td colspan="3">Error al cargar las materias.</td></tr>';
        }
    });
}, 0); // Espera que el DOM se pinte

// ================== Cargar materias en el select ==================
function cargarMateriasSelect() {
  fetch('api/materiassecre', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  })
  .then(res => res.json())
  .then(data => {
    const select = document.getElementById('selectIdMateria');
    if (!select) return;

    select.innerHTML = '<option value="">Selecciona una materia</option>';
    if (data.resp && data.materias) {
      data.materias.forEach(materia => {
        select.innerHTML += `<option value="${materia.IdMateria}" data-nombre="${materia.Nombre}" data-descripcion="${materia.Descripcion}">${materia.Nombre}</option>`;
      });
    }
  })
  .catch(err => console.error('Error cargando materias:', err));
}
// ================== Cuando cambia el select, llenar los campos ==================
document.getElementById('selectIdMateria').addEventListener('change', function() {
  const selected = this.options[this.selectedIndex];
  document.getElementById('modNombreMateria').value = selected.dataset.nombre || '';
  document.getElementById('modDescripcionMateria').value = selected.dataset.descripcion || '';
});


// ================== Llamar a cargarMateriasSelect al abrir el modal ==================
const modalModificarMateria = document.getElementById('modalModificarMateria');
modalModificarMateria.addEventListener('show.bs.modal', cargarMateriasSelect);


}


function insertarMateria() {
    let IdMateria = document.getElementById("IdMateria").value.trim();
    let Nombre = document.getElementById("NombreMateria").value.trim();
    let Descripcion = document.getElementById("DescripcionMateria").value.trim();

    if (!IdMateria || !Nombre || !Descripcion) {
        Swal.fire("Atención", "Por favor, completa todos los campos.", "warning");
        return;
    }

    fetch('api/insertarMateria', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            IdMateria: IdMateria,
            Nombre: Nombre,
            Descripcion: Descripcion
        })
    })
    .then(res => res.json()) // convertir la respuesta a JSON
    .then(data => {
        if (data.resp) {
            Swal.fire("Éxito", data.msg, "success");

            // Cierra modal
            let modal = bootstrap.Modal.getInstance(document.getElementById('modalMateria'));
            if (modal) modal.hide();

            // Limpia los campos
            document.getElementById("IdMateria").value = "";
            document.getElementById("NombreMateria").value = "";
            document.getElementById("DescripcionMateria").value = "";

            // Refresca tabla de materias
            secretariamaterias(); // función que carga nuevamente la tabla
        } else {
            Swal.fire("Error", data.msg, "error");
        }
    })
    .catch(err => {
        console.error("Error en la petición:", err);
        Swal.fire("Error", "Hubo un problema con la conexión.", "error");
    });
}


// ================== Modificar materia ==================
function modificarMateria() {
  const IdMateria = document.getElementById('selectIdMateria').value;
  const Nombre = document.getElementById('modNombreMateria').value.trim();
  const Descripcion = document.getElementById('modDescripcionMateria').value.trim();

  if (!IdMateria || !Nombre || !Descripcion) {
    Swal.fire("Atención", "Por favor, completa todos los campos.", "warning");
    return;
  }

  fetch('api/modificarMateria', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ IdMateria, Nombre, Descripcion })
  })
  .then(res => res.json()) // Asegúrate que la API devuelva JSON limpio
  .then(data => {
    if (data.resp) {
      Swal.fire("Éxito", data.msg, "success");

      // Cierra el modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalModificarMateria'));
      if (modal) modal.hide();

      // Refresca tabla y select
      secretariamaterias(); // función que refresca la tabla de materias
      cargarMateriasSelect(); // función para llenar el select de materias
    } else {
      Swal.fire("Error", data.msg, "error");
    }
  })
  .catch(err => {
    console.error("Error en la petición:", err);
   // Swal.fire("Error", "Hubo un problema con la conexión o la respuesta del servidor.", "error"); se borro esto por que sale a pesar de modificar
  });
}




function eliminarMateria() {
  const IdMateria = document.getElementById("selectIdMateria").value;

  if (!IdMateria) {
    Swal.fire("Atención", "Por favor, selecciona una materia para eliminar.", "warning");
    return;
  }

  Swal.fire({
    title: "¿Estás seguro?",
    text: `Se eliminará la materia con Id ${IdMateria}`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (!result.isConfirmed) return;

    fetch("api/eliminarMateria", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ IdMateria })
    })
    .then(res => res.json())
    .then(data => {
      if (data.resp) {
        Swal.fire("Éxito", data.msg, "success").then(() => {
          const modal = bootstrap.Modal.getInstance(document.getElementById('modalModificarMateria'));
          if (modal) modal.hide();

          // Refrescar tabla y select
          secretariamaterias();
          cargarMateriasSelect();

          // Limpiar campos
          document.getElementById("selectIdMateria").value = "";
          document.getElementById("modNombreMateria").value = "";
          document.getElementById("modDescripcionMateria").value = "";
        });
      } else {
        Swal.fire("Error", data.msg, "error");
      }
    })
    .catch(err => {
      console.error("Error en la petición:", err);
      Swal.fire("Error", "Hubo un problema con la conexión.", "error");
    });
  });
}

// ================== Llamar select al abrir modal ==================
const modalModificarMateria = document.getElementById('modalModificarMateria');
modalModificarMateria.addEventListener('show.bs.modal', cargarMateriasSelect);



function listaestudiantes()
{
  let contenido = `
      <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Lista de Estudiantes Registrados en el Sistema</h4>
  <div class="d-flex gap-2 flex-wrap">
        <select id="selectGestionListaGeneral" class="form-select rounded-3 select-desactivado" style="width:150px;">
          <option selected>Gestión</option>
      
        </select>

        <select id="selectGeneroListaGeneral" class="form-select rounded-3 select-desactivado" style="width:150px;">
        <option value="todos">Todos</option>
<option value="Masculino">Masculino</option>
<option value="Femenino">Femenino</option>

        </select>

     

    <input type="text" id="selectBusquedaListaGeneral" class="form-control rounded-3 select-desactivado" 
placeholder="Buscar estudiante, CI o curso..." style="width:200px;">

  <input type="date" class="select-desactivado rounded-3" id="fechaBusquedaListaGeneral" onchange="buscarEstudianteLista()" />

<select id="selectPaginasListaGeneral" class="form-select rounded-3 select-desactivado" style="width:160px;">
  <option value="10" >10 registros</option>
  <option value="20" selected>20 registros</option>
  <option value="50">50 registros</option>
  <option value="100">100 registros</option>
  <option value="0">Mostrar todos</option>
</select>

    <div id="contenedorPaginacionListaGeneral" class="d-flex justify-content-between align-items-center mt-2">
    <span id="infoRegistrosListaGeneral" class="text-muted"></span>
    <nav>
        <ul id="paginacionListaGeneral" class="pagination pagination-sm mb-0"></ul>
    </nav>
</div>
</div>
</div>


 <div class="table-responsive mt-4">
  <table class="table table-bordered text-center tabla-notas">
    <thead class="thead-dark">
      <tr>

                <th class="fw-normal" style="width:100px;">Nombre</th>
                <th class="fw-normal" style="width:100px;">Apellido</th>
                <th class="fw-normal" style="width:100px;">CI</th>
            
                <th class="fw-normal" style="width:50px;">Celular</th>
                <th class="fw-normal" style="width:50px;">Celular Familiar</th>
                <th class="fw-normal" style="width:190px;">Direccion</th>
                <th class="fw-normal" style="width:50px;">Fecha Nacimiento</th>
                <th class="fw-normal" style="width:50px;">Fecha Registro</th>
                <th class="fw-normal" style="width:50px;">Genero</th>
 
      </tr>
    </thead>
    <tbody id="tabla-estudiantes-body-general">
      <tr><td colspan="9">Cargando estudiantes...</td></tr>
    </tbody>
  </table>
</div>



        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="mostrarOpcionesImpresionListaGeneral()">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
              Imprimir
            </button>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="insertarEstudianteSwal()">
              <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
              Insertar
            </button>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="modificarEliminarEstudianteSwal()">
              <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
              Modificar
            </button>
          </div>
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

        /* Buscador animado */
        .buscador-wrapper {
          display: flex;
          align-items: center;
          position: relative;
          width: 35px;
          transition: width 0.4s ease;
        }
        .buscador-wrapper.abierto {
          width: 200px;
        }
        .buscador-input {
          padding-left: 35px; 
          border: 2px solid #ddd;
          border-radius: 25px;
          font-size: 14px;
          background-color: #fff;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
          opacity: 0;
          width: 100%;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .buscador-wrapper.abierto .buscador-input {
          opacity: 1;
          pointer-events: auto;
        }


  font-size: 18px;
  color: #007bff;
  pointer-events: auto;
  cursor: pointer;
  transition: transform 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
  animation: latido 1.2s infinite alternate;

  /* Estilo de botón circular */
  width: 36px;
  height: 36px;
  background-color: #fff;
  border: 2px solid #007bff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0,123,255,0.3);
}



/* Cuando el input está abierto */
.buscador-wrapper.abierto .icono-lupa {
  transform: scale(1.1);
  color: #1e90ff;
  text-shadow: 0 0 5px rgba(30,144,255,0.6);
}
      .buscador-wrapper.abierto .icono-lupa {
  transform: scale(1.1);
  color: #1e90ff;
  text-shadow: 0 0 5px rgba(30,144,255,0.6);

  /* Quitar borde, fondo y sombra */
  border: none;
  background-color: transparent;
  box-shadow: none;
}


      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}
#contenido-maestro .imagen-s {
  display: none;
}



      </style>
    `;



// ===============================
// CARGAR CONTENIDO Y ESTUDIANTES
// ===============================
document.getElementById('contenido-maestro').innerHTML = contenido;


setTimeout(() => {
    fetch('api/mostrar_estudiantes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'accion=mostrar_estudiantes'
    })
    .then(response => response.json())
    .then(data => {
        estudiantesGlobal = data.estudiantes || [];
        memoriaEstudiantes = [...estudiantesGlobal]; // copia para búsqueda local
        paginaActual = 1;

        mostrarTablaGeneral(estudiantesGlobal);
        actualizarPaginacionEstudiantesListaGeneral();
    })
    .catch(error => {
        console.error("Error al cargar estudiantes:", error);
        const tbody = document.getElementById('tabla-estudiantes-body-general');
        if (tbody) {
            tbody.innerHTML = '<tr><td colspan="9">Error al cargar los estudiantes.</td></tr>';
        }
    });
}, 0);

// ===============================
// EVENTOS
// ===============================
document.getElementById("selectPaginasListaGeneral").addEventListener("change", renderPaginacionListaGeneral);
document.getElementById("selectBusquedaListaGeneral").addEventListener("input", buscarEstudianteListaGeneral);
document.getElementById("fechaBusquedaListaGeneral").addEventListener("change", buscarEstudianteListaGeneral);
document.getElementById("selectGestionListaGeneral")
    .addEventListener("change", buscarEstudianteListaGeneral);

document.getElementById("selectGeneroListaGeneral")
    .addEventListener("change", buscarEstudianteListaGeneral);

cargarGestionesGeneral();
// ===============================
// FUNCIÓN PRINCIPAL DE PAGINACIÓN
// ===============================
function renderPaginacionListaGeneral() {
    const totalRegistros = memoriaEstudiantes.length;
    const select = document.getElementById("selectPaginasListaGeneral");
    cantidadPorPagina = parseInt(select.value);

    if (cantidadPorPagina === 0) {
        paginaActual = 1;
        mostrarTablaGeneral(memoriaEstudiantes);
        limpiarPaginacionListaGeneral();
        return;
    }

    const totalPaginas = Math.ceil(totalRegistros / cantidadPorPagina);
    if (paginaActual > totalPaginas) paginaActual = totalPaginas;

    mostrarTablaGeneral(memoriaEstudiantes);
    actualizarPaginacionEstudiantesListaGeneral();
}

function limpiarPaginacionListaGeneral() {
    const info = document.getElementById("infoRegistrosListaGeneral");
    const ul = document.getElementById("paginacionListaGeneral");

    if (info) info.innerText = `Mostrando todos los ${memoriaEstudiantes.length} estudiantes`;
    if (ul) ul.innerHTML = "";
}

async function cargarGestionesGeneral() {
  try {
    const res = await fetch("api/gestiones", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestionListaGeneral");
    select.innerHTML = `<option value="todos" selected>Todas</option>`;

    if (data.resp) {
      data.gestiones.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;
        select.appendChild(option);
      });
    } else {
      select.innerHTML = `<option value="todos">Todas</option>`;
    }

  } catch (err) {
    console.error("Error al cargar gestiones:", err);
  }
}

// ===============================
// ACTUALIZA BOTONES DE PAGINACIÓN
// ===============================
function actualizarPaginacionEstudiantesListaGeneral() {
    const info = document.getElementById("infoRegistrosListaGeneral");
    const ul = document.getElementById("paginacionListaGeneral");
    if (!info || !ul) return;

    const totalRegistros = memoriaEstudiantes.length;
    const inicioMostrar = totalRegistros === 0 ? 0 : (paginaActual - 1) * cantidadPorPagina + 1;
    const finMostrar = Math.min(inicioMostrar + cantidadPorPagina - 1, totalRegistros);

    info.innerText = `Mostrando ${inicioMostrar}–${finMostrar} de ${totalRegistros} estudiantes`;

    ul.innerHTML = "";
    const totalPaginas = Math.ceil(totalRegistros / cantidadPorPagina);
    if (totalPaginas <= 1) return;

    function crearBoton(texto, pagina, deshabilitado = false, activo = false) {
        const li = document.createElement("li");
        li.className = `page-item ${deshabilitado ? "disabled" : ""} ${activo ? "active" : ""}`;
        const btn = document.createElement("button");
        btn.className = "page-link";
        btn.textContent = texto;
        btn.onclick = () => {
            if (!deshabilitado) {
                paginaActual = pagina;
                mostrarTablaGeneral(memoriaEstudiantes);
                actualizarPaginacionEstudiantesListaGeneral();
            }
        };
        li.appendChild(btn);
        ul.appendChild(li);
    }

    // Primera y anterior
    crearBoton("«", 1, paginaActual === 1);
    crearBoton("‹", paginaActual - 1, paginaActual === 1);

    let inicio = Math.max(1, paginaActual - 2);
    let fin = Math.min(totalPaginas, paginaActual + 2);

    if (inicio > 1) crearBoton("1", 1);
    if (inicio > 2) {
        const li = document.createElement("li");
        li.className = "page-item disabled";
        li.innerHTML = `<span class="page-link">...</span>`;
        ul.appendChild(li);
    }

    for (let p = inicio; p <= fin; p++) {
        crearBoton(p, p, false, p === paginaActual);
    }

    if (fin < totalPaginas - 1) {
        const li = document.createElement("li");
        li.className = "page-item disabled";
        li.innerHTML = `<span class="page-link">...</span>`;
        ul.appendChild(li);
    }

    if (fin < totalPaginas) crearBoton(totalPaginas, totalPaginas);

    // Siguiente y última
    crearBoton("›", paginaActual + 1, paginaActual === totalPaginas);
    crearBoton("»", totalPaginas, paginaActual === totalPaginas);
}

// ===============================
// RENDERIZAR TABLA
// ===============================
function mostrarTablaGeneral(estudiantes) {
    const tbody = document.getElementById("tabla-estudiantes-body-general");
    if (!tbody) return;

    tbody.innerHTML = "";

    let registros = estudiantes;

    if (cantidadPorPagina !== 0) {
        const inicio = (paginaActual - 1) * cantidadPorPagina;
        const fin = inicio + cantidadPorPagina;
        registros = estudiantes.slice(inicio, fin);
    }

    if (registros.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9">No hay estudiantes en esta página.</td></tr>`;
        return;
    }

    registros.forEach(est => {
        tbody.innerHTML += `
            <tr>
                <td>${est.Estudiante || est.Nombre}</td>
                <td>${est.Apellido || ""}</td>
                <td>${est.CI}</td>
                <td>${est.Celular}</td>
                <td>${est.Celfam}</td>
                <td>${est.Direccion}</td>
                <td>${est.FechaNacimiento || est.Fech_Nac}</td>
                <td>${est.FechaRegistro || est.Fech_Reg}</td>
                <td>${est.Genero}</td>
            </tr>
        `;
    });
}

// ===============================
// BUSQUEDA POR TEXTO Y FECHA
// ===============================
async function buscarEstudianteListaGeneral() {
   const input = document.getElementById("selectBusquedaListaGeneral");
    const fechaInput = document.getElementById("fechaBusquedaListaGeneral");
    const gestionSelect = document.getElementById("selectGestionListaGeneral");
    const generoSelect = document.getElementById("selectGeneroListaGeneral");

    const filtro = input.value.toLowerCase().trim();
    const fechaFiltro = fechaInput.value.trim();
    const gestionFiltro = gestionSelect.value;
    const generoFiltro = generoSelect.value;
    let estudiantesFiltrados = [...estudiantesGlobal];

    // Filtrado por fecha si hay fecha seleccionada
    if (fechaFiltro) {
        try {
            const resp = await fetch('api/mostrar_estudiantes_fecha', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accion: 'mostrar_estudiantes_fecha', fecha: fechaFiltro })
            });
            const data = await resp.json();
            if (data.resp) {
                estudiantesFiltrados = data.estudiantes;
            } else {
                estudiantesFiltrados = [];
            }
        } catch (err) {
            console.error("Error al cargar estudiantes:", err);
            estudiantesFiltrados = [];
        }
    }


    // ===============================
// FILTRO POR GESTIÓN (AÑO DE Fech_Reg)
// ===============================
if (gestionFiltro && gestionFiltro !== "todos") {
    estudiantesFiltrados = estudiantesFiltrados.filter(est => {
        if (!est.Fech_Reg) return false;

        const anioRegistro = new Date(est.Fech_Reg).getFullYear().toString();
        return anioRegistro === gestionFiltro;
    });
}

    // Filtrado por texto
    if (filtro) {
        estudiantesFiltrados = estudiantesFiltrados.filter(est =>
            (est.Estudiante || est.Nombre).toLowerCase().includes(filtro) ||
            (est.Apellido || "").toLowerCase().includes(filtro) ||

            (est.CI || "").toLowerCase().includes(filtro) 
        );
    }


 

// Filtrar por género
if (generoFiltro && generoFiltro !== "todos") {
    estudiantesFiltrados = estudiantesFiltrados.filter(est => {
        const genero = (est.Genero || "").toLowerCase();
        return genero === generoFiltro.toLowerCase();
    });
}

console.log("Filtro genero:", generoFiltro);
console.log("Datos estudiantes:", estudiantesFiltrados);

    memoriaEstudiantes = [...estudiantesFiltrados];
    paginaActual = 1;
    mostrarTablaGeneral(memoriaEstudiantes);
    actualizarPaginacionEstudiantesListaGeneral();
}







}




















async function mostrarOpcionesImpresionListaGeneral() {
  Swal.fire({
    title: "¿Qué deseas hacer?",
    icon: "question",
    showCancelButton: true,
    showDenyButton: true,
    cancelButtonText: "Cancelar",
    confirmButtonText: "🖨 Imprimir mostrado",
    denyButtonText: "🖨 Imprimir todo General",
    footer: `
      <button id="btnExportarGeneral" 
        class="swal2-confirm swal2-styled" 
        style="background-color:#198754; margin-top:10px;">
        📂 Exportar a Excel
      </button>
    `,
    didOpen: () => {
      document.getElementById("btnExportarGeneral")
        .addEventListener("click", () => {
          Swal.close();
          exportarExcelEstudiantes(); 
          // 👆 Si tienes una función específica como:
          // exportarExcelEstudiantesGeneral();
        });
    }
  }).then((result) => {
    if (result.isConfirmed) imprimirPDFMostradoListaGeneral();
    if (result.isDenied) imprimirPDFCompletoListaGeneral();
  });
}





async function imprimirPDFCompletoListaGeneral() {

  if (!memoriaEstudiantes || memoriaEstudiantes.length === 0) {
    Swal.fire("Sin datos", "No existen registros completos para imprimir", "warning");
    return;
  }

  // Contadores en memoria


  generarPDFDesdeTablaGeneral(
    "tabla-estudiantes-body-general", 
    "Listado Completo de Registros en el Sistema",
    "registro_completo.pdf",
    {
      "Gestión": document.getElementById("selectGestionListaGeneral")?.value || "No especificada",
      "Filtro": document.getElementById("selectFiltroListaGeneral")?.selectedOptions[0]?.text || "Todos"
    },
    memoriaEstudiantes.length,  // total real
  
    memoriaEstudiantes  // ← LISTA COMPLETA
  );
}





async function imprimirPDFMostradoListaGeneral() {
  const tbody = document.getElementById("tabla-estudiantes-body-general");
  const filas = Array.from(tbody.querySelectorAll("tr"));

  if (filas.length === 0) {
    Swal.fire("Sin datos", "No hay registros visibles para imprimir", "warning");
    return;
  }

  // Contar inscritos / no inscritos en DOM
  let inscritos = 0;
  let noInscritos = 0;

  filas.forEach(tr => {
    const span = tr.querySelector("td:last-child span");
    const clases = span?.className || "";
    if (clases.includes("bg-success")) inscritos++;
    else noInscritos++;
  });

  generarPDFDesdeTabla(
    "tabla-estudiantes-body-general",
    "Listado de Inscripciones (Mostrado)",
    "inscripciones_mostrado.pdf",
    {
      "Gestión": document.getElementById("selectGestionLista")?.value || "No especificada",
      "Curso": document.getElementById("selectCurso")?.selectedOptions[0]?.text || "Todos",
      "Filtro": document.getElementById("selectFiltroLista")?.selectedOptions[0]?.text || "Todos"
    },
    filas.length,  // total registros mostrados
    inscritos,
    noInscritos,
    null // ← MODO DOM
  );
}

async function exportarExcelEstudiantes() {

  if (!memoriaEstudiantes || memoriaEstudiantes.length === 0) {
    Swal.fire("Sin datos", "No hay estudiantes para exportar", "warning");
    return;
  }

  Swal.fire({
    title: "Generando Excel...",
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading()
  });

  try {

    const datosExcel = memoriaEstudiantes.map(est => ({
      Nombre: est.Estudiante || est.Nombre || "",
      Apellido: est.Apellido || "",
      CI: est.CI || "",
      Celular: est.Celular || "",
      "Celular Familiar": est.Celfam || "",
      Dirección: est.Direccion || "",
      "Fecha Nacimiento": est.FechaNacimiento || est.Fech_Nac || "",
      "Fecha Registro": est.FechaRegistro || est.Fech_Reg || "",
      Género: est.Genero || ""
    }));

    const worksheet = XLSX.utils.json_to_sheet(datosExcel);

    const range = XLSX.utils.decode_range(worksheet['!ref']);

    // 🎨 Estilo base de bordes
    const borderStyle = {
      top: { style: "thin" },
      bottom: { style: "thin" },
      left: { style: "thin" },
      right: { style: "thin" }
    };

    // 🔹 Recorrer todas las celdas
    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {

        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
        if (!worksheet[cellAddress]) continue;

        // 🟢 HEADER (fila 0)
        if (R === 0) {
          worksheet[cellAddress].s = {
            fill: {
              fgColor: { rgb: "66BB6A" } // Verde claro
            },
            font: {
              bold: true,
              color: { rgb: "FFFFFF" }, // Blanco
              sz: 12
            },
            alignment: {
              horizontal: "center",
              vertical: "center"
            },
            border: borderStyle
          };
        } else {
          // 📄 Celdas normales
          worksheet[cellAddress].s = {
            alignment: {
              vertical: "center"
            },
            border: borderStyle
          };
        }
      }
    }

    // 🔹 Auto ancho columnas
    const colWidths = Object.keys(datosExcel[0]).map((key) => {
      const maxLength = Math.max(
        key.length,
        ...datosExcel.map(row => (row[key] ? row[key].toString().length : 0))
      );
      return { wch: maxLength + 3 };
    });

    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Estudiantes");

    const fecha = new Date().toISOString().split("T")[0];

    XLSX.writeFile(workbook, `Listado_Estudiantes_${fecha}.xlsx`, {
      cellStyles: true
    });

Swal.close();

Swal.fire({
  icon: "success",
  title: "Excel generado correctamente",
  showConfirmButton: false,
  timer: 2000,          // ⏳ 2 segundos
  timerProgressBar: true
});


  } catch (error) {
    console.error("Error al exportar:", error);
    Swal.close();
    Swal.fire("Error", "No se pudo generar el Excel", "error");
  }
}





async function mostrarOpcionesImpresionLista() {
  Swal.fire({
    title: "¿Qué deseas hacer?",
    icon: "question",
    showCancelButton: true,
    showDenyButton: true,
    cancelButtonText: "Cancelar",
    confirmButtonText: "🖨 Imprimir mostrado",
    denyButtonText: "🖨 Imprimir todo",
    footer: `
      <button id="btnExportar" class="swal2-confirm swal2-styled" 
        style="background-color:#198754; margin-top:10px;">
        📂 Exportar a Excel
      </button>
    `,
    didOpen: () => {
      document.getElementById("btnExportar").addEventListener("click", () => {
        Swal.close();
        exportarExcelLista(); // 👈 tu función de exportar
      });
    }
  }).then((result) => {
    if (result.isConfirmed) imprimirPDFMostradoLista();
    if (result.isDenied) imprimirPDFCompletoLista();
  });
}


async function imprimirPDFMostradoLista() {
  const tbody = document.getElementById("tabla-estudiantes-body");
  const filas = Array.from(tbody.querySelectorAll("tr"));

  if (filas.length === 0) {
    Swal.fire("Sin datos", "No hay registros visibles para imprimir", "warning");
    return;
  }

  // Contar inscritos / no inscritos en DOM
  let inscritos = 0;
  let noInscritos = 0;

  filas.forEach(tr => {
    const span = tr.querySelector("td:last-child span");
    const clases = span?.className || "";
    if (clases.includes("bg-success")) inscritos++;
    else noInscritos++;
  });

  generarPDFDesdeTabla(
    "tabla-estudiantes-body",
    "Listado de Inscripciones (Mostrado)",
    "inscripciones_mostrado.pdf",
    {
      "Gestión": document.getElementById("selectGestionLista")?.value || "No especificada",
      "Curso": document.getElementById("selectCurso")?.selectedOptions[0]?.text || "Todos",
      "Filtro": document.getElementById("selectFiltroLista")?.selectedOptions[0]?.text || "Todos"
    },
    filas.length,  // total registros mostrados
    inscritos,
    noInscritos,
    null // ← MODO DOM
  );
}


async function imprimirPDFCompletoLista() {

  if (!memoriaEstudiantes || memoriaEstudiantes.length === 0) {
    Swal.fire("Sin datos", "No existen registros completos para imprimir", "warning");
    return;
  }

  // Contadores en memoria
  let inscritos = 0;
  let noInscritos = 0;

  memoriaEstudiantes.forEach(ins => {
   if ((ins.Badge || "").includes("bg-success")) inscritos++;

    else noInscritos++;
  });

  generarPDFDesdeTabla(
    "tabla-estudiantes-body", 
    "Listado Completo de Inscripciones",
    "registro_completo.pdf",
    {
      "Gestión": document.getElementById("selectGestionLista")?.value || "No especificada",
      "Curso": document.getElementById("selectCurso")?.selectedOptions[0]?.text || "Todos",
      "Filtro": document.getElementById("selectFiltroLista")?.selectedOptions[0]?.text || "Todos"
    },
    memoriaEstudiantes.length,  // total real
  
    memoriaEstudiantes  // ← LISTA COMPLETA
  );
}










// INSERTAR DATOS ESTUDIANTES
async function insertarEstudianteSwal() {
  const result = await Swal.fire({
    title: "Registro de Estudiantes",
    text: "Selecciona el tipo de registro que deseas realizar:",
    icon: "question",
    showCancelButton: true,
    showDenyButton: true,
    confirmButtonText: "🧍‍♂️ Registro Individual",
    denyButtonText: "📂 Carga Masiva (Excel)",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#3085d6",
    denyButtonColor: "#198754"
  });

  // 🧍‍♂️ Registro Individual
  if (result.isConfirmed) {
    const { value: formValues } = await Swal.fire({
      title: "Insertar Estudiante",
      width: "60%",
      html: `
        <div class="row g-2 text-start">
          <div class="col-md-6">
            <label class="form-label">Nombre:</label>
            <input id="nombre" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Apellido:</label>
            <input id="apellido" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">CI:</label>
            <input id="ci" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Género:</label>
            <select id="genero" class="form-select mb-2">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
          <div class="col-md-12">
            <label class="form-label">Correo:</label>
            <input type="email" id="correo" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Celular:</label>
            <input id="celular" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Celular Familiar:</label>
            <input id="celfam" class="form-control mb-2">
          </div>
          <div class="col-md-12">
            <label class="form-label">Dirección:</label>
            <input id="direccion" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Fecha Nacimiento:</label>
            <input type="date" id="fech_nac" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Fecha Registro:</label>
            <input type="date" id="fech_reg" class="form-control mb-2">
          </div>
          <div class="col-md-12">
            <label class="form-label">Foto:</label>
            <input id="foto" type="file" class="form-control mb-2" accept="image/*">
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Guardar",
      cancelButtonText: "Cancelar",
      preConfirm: () => {
        const fotoInput = document.getElementById("foto");
        return {
          Nombre: document.getElementById("nombre").value,
          Apellido: document.getElementById("apellido").value,
          CI: document.getElementById("ci").value,
          Correo: document.getElementById("correo").value,
          Celular: document.getElementById("celular").value,
          Celfam: document.getElementById("celfam").value,
          Direccion: document.getElementById("direccion").value,
          Fech_Nac: document.getElementById("fech_nac").value,
          Fech_Reg: document.getElementById("fech_reg").value,
          Genero: document.getElementById("genero").value,
          Foto: fotoInput.files[0] || null
        };
      }
    });

    if (formValues) {
      // Usamos FormData para enviar la foto
      const formData = new FormData();
      for (let key in formValues) {
        if (key === "Foto" && formValues[key]) {
          formData.append(key, formValues[key]);
        } else {
          formData.append(key, formValues[key]);
        }
      }

      Swal.fire({
        title: "Guardando estudiante...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      try {
        const res = await fetch("api/insertar_estudiante", {
          method: "POST",
          body: formData
        });
        const data = await res.json();

        if (data.resp) {
          Swal.fire("✅ Éxito", data.msg, "success");
          listaestudiantes();
        } else {
          Swal.fire("❌ Error", data.msg, "error");
        }
      } catch (error) {
        Swal.fire("⚠️ Error", "No se pudo conectar con el servidor", "error");
      }
    }
  }




// 📂 Carga Masiva
else if (result.isDenied) {
  const { value: file } = await Swal.fire({
    title: "Cargar Excel de Estudiantes",
    width: "60%",
    html: `
      <div style="text-align:left;">
        <p><strong>Formato requerido:</strong></p>
        <ul style="font-size:0.9em;">
          <li>Nombre</li>
          <li>Apellido</li>
          <li>CI</li>
          <li>Celular</li>
          <li>Celular Familiar</li>
          <li>Dirección</li>
          <li>Fecha Nacimiento (YYYY-MM-DD)</li>
          <li>Fecha Registro (YYYY-MM-DD)</li>
          <li>Género</li>
        </ul>

        <button id="btnPlantilla" 
          class="swal2-confirm swal2-styled"
          style="background-color:#0d6efd; margin-bottom:10px;">
          📥 Descargar plantilla de ejemplo
        </button>

        <hr>

        <p>Selecciona un archivo Excel (.xlsx o .xls):</p>
        <input type="file" id="excelFile" class="form-control mb-2" accept=".xlsx, .xls">

        <div id="vistaPreviaExcel" 
          style="margin-top:10px; max-height:300px; overflow:auto; border:1px solid #ccc; padding:5px;">
        </div>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: "Confirmar Subida",
    cancelButtonText: "Cancelar",

    didOpen: () => {

      // 🔹 Botón descargar plantilla
      document.getElementById("btnPlantilla")
        .addEventListener("click", () => {
          window.open("plantillas/Plantilla_Estudiantes.xlsx", "_blank");
        });

      // 🔹 Vista previa
      const input = document.getElementById("excelFile");
      input.addEventListener("change", (e) => {
        const archivo = e.target.files[0];
        if (!archivo) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
          const data = new Uint8Array(evt.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

          let html = '<table class="table table-bordered table-sm">';
          jsonData.slice(0, 20).forEach((row, index) => {
            html += "<tr>";
            row.forEach(cell => {
              html += index === 0
                ? `<th>${cell || ""}</th>`
                : `<td>${cell || ""}</td>`;
            });
            html += "</tr>";
          });
          html += "</table>";

          document.getElementById("vistaPreviaExcel").innerHTML = html;
        };
        reader.readAsArrayBuffer(archivo);
      });
    },

    preConfirm: () => {
      const input = document.getElementById("excelFile");
      if (!input.files.length) {
        Swal.showValidationMessage("⚠️ Debes seleccionar un archivo Excel");
        return false;
      }
      return { excel: input.files[0] };
    }
  });

  // tu código de subida sigue igual...
}

  
}




async function modificarEliminarEstudianteSwal() {
  try {
    const res = await fetch("api/mostrar_estudiantes", { method: "POST" });
    let data;
    try {
      data = await res.json();
    } catch {
      return Swal.fire("Error", "La respuesta de la API no es válida", "error");
    }

    if (!data.resp) return Swal.fire("Error", data.msg, "error");

    const estudiantes = data.estudiantes;
    let options = "";
    estudiantes.forEach(e => {
      options += `<option value="${e.IdEst}">${e.IdEst} - ${e.Nombre} ${e.Apellido}</option>`;
    });

    const result = await Swal.fire({
      title: "Modificar / Eliminar Estudiante",
      html: `
        <div class="row g-2">
          <div class="col-md-12">
            <label>Selecciona un Estudiante:</label>
            <select id="swal-IdEst" class="form-select mb-2">
              <option value="" disabled selected>Seleccione...</option>
              ${options}
            </select>
          </div>
          <div class="col-md-6"><label>Nombre:</label><input id="swal-Nombre" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Apellido:</label><input id="swal-Apellido" class="form-control mb-2"></div>
          <div class="col-md-6"><label>CI:</label><input id="swal-CI" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Género:</label>
            <select id="swal-Genero" class="form-select mb-2">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
          <div class="col-md-12"><label>Correo:</label><input id="swal-Correo" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Celular:</label><input id="swal-Celular" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Celular Familiar:</label><input id="swal-Celfam" class="form-control mb-2"></div>
          <div class="col-md-12"><label>Dirección:</label><input id="swal-Direccion" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Fecha Nacimiento:</label><input type="date" id="swal-Fech_Nac" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Fecha Registro:</label><input type="date" id="swal-Fech_Reg" class="form-control mb-2"></div>
          <div class="col-md-12">
            <label>Foto:</label>
            <input type="file" id="swal-Foto" class="form-control mb-2" accept="image/*">
            <img id="swal-FotoPreview" style="max-width:120px; margin-top:5px;">
          </div>
        </div>
      `,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Modificar",
      denyButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: false,
      didOpen: () => {
        document.getElementById("swal-IdEst").addEventListener("change", e => {
          const est = estudiantes.find(st => st.IdEst == e.target.value);
          if (!est) return;

          document.getElementById("swal-Nombre").value = est.Nombre;
          document.getElementById("swal-Apellido").value = est.Apellido;
          document.getElementById("swal-CI").value = est.CI;
          document.getElementById("swal-Correo").value = est.Correo;
          document.getElementById("swal-Celular").value = est.Celular;
          document.getElementById("swal-Celfam").value = est.Celfam;
          document.getElementById("swal-Direccion").value = est.Direccion;
          document.getElementById("swal-Fech_Nac").value = est.Fech_Nac;
          document.getElementById("swal-Fech_Reg").value = est.Fech_Reg;
          document.getElementById("swal-Genero").value = est.Genero;

          // Vista previa de la foto
          const preview = document.getElementById("swal-FotoPreview");
          if (est.Foto && est.Foto !== "") {
            preview.src = est.Foto.startsWith("api/") 
              ? est.Foto 
              : `api/fotosperfil/${est.Foto}`;
          } else {

            preview.src = est.Genero === "Masculino" 
              ? "api/res/perfilM1.jpg" 
              : (est.Genero === "Femenino" ? "api/res/perfilF1.jpg" : "");
          }
        });
      }
    });

    // ✅ MODIFICAR
    if (result.isConfirmed) {
      const idEst = document.getElementById("swal-IdEst").value;
      if (!idEst) return Swal.fire("Error", "Debes seleccionar un estudiante para modificar", "error");

      const formData = new FormData();
      formData.append("IdEst", idEst);
      formData.append("Nombre", document.getElementById("swal-Nombre").value);
      formData.append("Apellido", document.getElementById("swal-Apellido").value);
      formData.append("CI", document.getElementById("swal-CI").value);
      formData.append("Correo", document.getElementById("swal-Correo").value);
      formData.append("Celular", document.getElementById("swal-Celular").value);
      formData.append("Celfam", document.getElementById("swal-Celfam").value);
      formData.append("Direccion", document.getElementById("swal-Direccion").value);
      formData.append("Fech_Nac", document.getElementById("swal-Fech_Nac").value);
      formData.append("Fech_Reg", document.getElementById("swal-Fech_Reg").value);
      formData.append("Genero", document.getElementById("swal-Genero").value);

      const fotoInput = document.getElementById("swal-Foto");
      if (fotoInput.files[0]) formData.append("Foto", fotoInput.files[0]);

      try {
        const resMod = await fetch("api/modificar_estudiante", { method: "POST", body: formData });
        const dataMod = await resMod.json();
        Swal.fire("Éxito", dataMod.msg, dataMod.resp ? "success" : "error");
        if (dataMod.resp) listaestudiantes();
      } catch (error) {
        Swal.fire("Error", "No se pudo conectar con la API", "error");
      }
    }

    // 🗑️ ELIMINAR
    if (result.isDenied) {
      const id = document.getElementById("swal-IdEst").value;
      if (!id) return Swal.fire("Error", "Debes seleccionar un estudiante", "error");

      const est = estudiantes.find(s => s.IdEst == id);
      const nombreEst = est ? `${est.Nombre} ${est.Apellido}` : "el estudiante seleccionado";

      const confirm = await Swal.fire({
        title: "¿Estás seguro?",
        html: `Se eliminará al estudiante <b>${nombreEst}</b> (ID: ${id}).`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        reverseButtons: false
      });

      if (confirm.isConfirmed) {
        try {
          const resDel = await fetch("api/eliminar_estudiante", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "IdEst=" + id
          });
          const dataDel = await resDel.json();
          Swal.fire("Eliminado", dataDel.msg, "success");
          listaestudiantes();
        } catch {
          Swal.fire("Error", "No se pudo conectar con la API para eliminar", "error");
        }
      } else {
        Swal.fire("Cancelado", "El estudiante no fue eliminado", "info");
      }
    }

    if (result.dismiss === Swal.DismissReason.cancel) {
      Swal.fire("Cancelado", "No se realizaron cambios", "info");
    }

  } catch (error) {
    Swal.fire("Error", "Hubo un problema al cargar los estudiantes", "error");
  }
}




//insertar datos maestro 

function registroProfesor(){
   let contenido = `
  <br><br>
      <div class="mt-4">
        <h4 class="mb-4 titu text-center">Lista de Escaneres Registrados en el Sistema</h4>

        <div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">
          <!-- Contenedor de selects a la izquierda -->
          <div class="d-flex gap-2 flex-wrap">
         
         <br></br>
      

        <div class="table-responsive">
          <table class="table table-bordered text-center tabla-notas">
            <thead class="thead-dark">
              <tr>
                <th class="fw-normal" style="width:100px;">Nombre</th>
                <th class="fw-normal" style="width:100px;">Apellido</th>
                <th class="fw-normal" style="width:100px;">CI</th>
                <th class="fw-normal" style="width:200px;">Correo</th>
                <th class="fw-normal" style="width:50px;">Celular</th>
    
                <th class="fw-normal" style="width:190px;">Direccion</th>
                <th class="fw-normal" style="width:50px;">Fecha Nacimiento</th>
                <th class="fw-normal" style="width:50px;">Fecha Registro</th>
                <th class="fw-normal" style="width:50px;">Genero</th>
                <th class="fw-normal" style="width:50px;">Contraseña</th>

              </tr>
            </thead>
            <tbody id="tabla-escaneres-body">
              <tr><td colspan="7">Cargando maestros...</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <br></br>
      <div class="container d-flex justify-content-between align-items-center">
        <div>
          <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
            <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
            Imprimir
          </button>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="insertarEscaneresSwal()">
            <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
            Insertar
          </button>
          <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2"  onclick="modificarEliminarEscanerSwal();">
            <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
            Modificar
          </button>
        </div>
      </div>


    <style>
/* ================== TITULOS ================== */
.titu { 
  color: #007bff; 
  animation: fadeInDown 1s ease forwards; 
  letter-spacing: 2px; 
  font-size: 2rem; 
}

/* ================== TABLA ================== */
.table thead th { 
  background-color: #198754;
  color: white;
  vertical-align: middle; 
}

.table-responsive { 
  overflow-x: auto; 
}

.tabla-notas { 
  min-width: 550px; /* ancho mínimo total */ 
}

.tabla-notas th, 
.tabla-notas td { 
  min-width: 50px; /* ancho mínimo para cada celda */ 
}

/* ================== BOTONES ================== */
.btn-animado {
  transition: all .3s ease-in-out; 
  border-radius: 12px; 
  padding: 6px 18px;
  box-shadow: 0 5px 15px rgba(0,123,255,.2);
  letter-spacing: .5px; 
  border: none; 
  font-size: 14px;
  position: relative; 
  overflow: hidden;
}

.btn-animado:hover {
  transform: scale(1.06);
  box-shadow: 0 8px 20px rgba(0,123,255,.35);
  background: linear-gradient(135deg, #0056b3, #1e90ff); 
  cursor: pointer; 
}

.btn-animado::after { 
  content: '';
  position: absolute;
  top: 0; 
  left: -75%;
  width: 50%;
  height: 100%;
  background: rgba(255,255,255,.2); 
  transform: skewX(-20deg); 
  transition: left .4s;
}

.btn-animado:hover::after { 
  left: 130%; 
}

/* ================== SELECTS ================== */
.select-desactivado { 
  background-color: #e9f7ff !important; 
  border: 2px solid #0d6efd !important; 
  text-align: center; 
}

/* ================== IMAGEN ================== */
.imagen-s { 
  position: relative; 
  top: 175px; 
}

@media (max-width: 1000px) { 
  .imagen-s { top: 10px; } 
}

@media (max-width: 768px) { 
  .imagen-s { top: 0px; } 
}

#contenido-maestro .imagen-s { 
  display: none; 
}


    </style>

    `;

  document.getElementById('contenido-maestro').innerHTML = contenido;


    cargarescaneres();
}


function cargarescaneres()
{
      // === 2. Cargar maestros en la tabla ===
// === 2. Cargar maestros en la tabla ===
fetch('api/mostrar_escaneres', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'accion=mostrar_escaneres'
})
.then(response => response.json())
.then(data => {
  const tbody = document.getElementById('tabla-escaneres-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  if (data.resp && data.profesores && data.profesores.length > 0) {
    data.profesores.forEach(prof => {
      // Convertir contraseña en asteriscos
      const passAsteriscos = prof.Contrasena ? '*'.repeat(prof.Contrasena.length) : '';

      // Construir fila
      const fila = `
        <tr>
     <td>${prof.Nombre}</td>
      <td>${prof.Apellido}</td>
      <td>${prof.CI}</td>
      <td>${prof.Correo}</td>
      <td>${prof.Celular}</td>

      <td>${prof.Direccion}</td>
      <td>${prof.Fech_Nac}</td>
      <td>${prof.Fech_Reg}</td>
      <td>${prof.Genero}</td>
      <td>${prof.PassAsteriscos}</td> <!-- Contraseña en asteriscos -->

        </tr>
      `;
      tbody.insertAdjacentHTML('beforeend', fila);
    });
  } else {
    tbody.innerHTML = '<tr><td colspan="12">No hay maestros registrados.</td></tr>';
  }


      });



}



// ============================
// INSERTAR ESCANERES
// ============================
async function insertarEscaneresSwal() {

  const { value: formValues } = await Swal.fire({
    title: "Insertar Lector",
    width: "60%",
    html: `
      <div class="row g-2 text-start">
        <div class="col-md-6">
          <label class="form-label">Nombre:</label>
          <input id="nombre" class="form-control mb-2">
        </div>
        <div class="col-md-6">
          <label class="form-label">Apellido:</label>
          <input id="apellido" class="form-control mb-2">
        </div>
        <div class="col-md-6">
          <label class="form-label">CI:</label>
          <input id="ci" class="form-control mb-2">
        </div>
        <div class="col-md-6">
          <label class="form-label">Contraseña:</label>
          <input id="contrasena" type="password" class="form-control mb-2" placeholder="Por defecto: 12345678">
        </div>

        <div class="col-md-6">
          <label class="form-label">Cargo:</label>
          <input id="cargo" class="form-control mb-2" value="Lector" readonly>
        </div>

        <div class="col-md-6">
          <label class="form-label">Género:</label>
          <select id="genero" class="form-select mb-2">
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otros">Otros</option>
          </select>
        </div>

        <div class="col-md-12">
          <label class="form-label">Correo:</label>
          <input type="email" id="correo" class="form-control mb-2">
        </div>

        <div class="col-md-6">
          <label class="form-label">Celular:</label>
          <input id="celular" class="form-control mb-2">
        </div>

   

        <div class="col-md-12">
          <label class="form-label">Dirección:</label>
          <input id="direccion" class="form-control mb-2">
        </div>

        <div class="col-md-6">
          <label class="form-label">Fecha Nacimiento:</label>
          <input type="date" id="fech_nac" class="form-control mb-2">
        </div>

        <div class="col-md-6">
          <label class="form-label">Fecha Registro:</label>
          <input type="date" id="fech_reg" class="form-control mb-2">
        </div>



        <div class="col-md-12">
          <label class="form-label">Foto:</label>
          <input id="foto" type="file" class="form-control mb-2" accept="image/*">
        </div>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: "Guardar",
    cancelButtonText: "Cancelar",
    preConfirm: () => {

      const fotoInput = document.getElementById("foto");

 

      let contrasena = document.getElementById("contrasena").value;
      if (!contrasena) contrasena = "12345678";

      return {
        Nombre: document.getElementById("nombre").value,
        Apellido: document.getElementById("apellido").value,
        CI: document.getElementById("ci").value,
        Contrasena: contrasena,
        Correo: document.getElementById("correo").value,
        Cargo: "Lector",
        Celular: document.getElementById("celular").value,
    
        Direccion: document.getElementById("direccion").value,
        Fech_Nac: document.getElementById("fech_nac").value,
        Fech_Reg: document.getElementById("fech_reg").value,
        Genero: document.getElementById("genero").value,
        Foto: fotoInput.files[0] || null
      };

    }
  });

  if (formValues) {

    const formData = new FormData();
    for (let key in formValues) formData.append(key, formValues[key]);

    Swal.fire({
      title: "Guardando lector...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });

    try {

      const res = await fetch("api/insertar_escaneres", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (data.resp) {
        Swal.fire("✅ Éxito", data.msg, "success");
        registroProfesor();
      } else {
        Swal.fire("❌ Error", data.msg, "error");
      }

    } catch (error) {
      Swal.fire("⚠️ Error", "No se pudo conectar con el servidor", "error");
    }

  }
}



async function modificarEliminarEscanerSwal() {
  try {

    const res = await fetch("api/mostrar_escaneres", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "accion=mostrar_escaneres"
    });

    const data = await res.json();

    if (!data.resp) return Swal.fire("Error", data.msg, "error");

    const lectores = data.profesores;

    let options = "";
    lectores.forEach(l => {
      options += `<option value="${l.IdLector}">${l.IdLector} - ${l.Nombre} ${l.Apellido}</option>`;
    });

    const result = await Swal.fire({
      title: "Modificar / Eliminar Lector",
      width: "60%",
      html: `
        <div class="row g-2">

          <div class="col-md-12">
            <label>Selecciona un Lector:</label>
            <select id="swal-IdLector" class="form-select mb-2">
              <option value="" disabled selected>Seleccione...</option>
              ${options}
            </select>
          </div>

          <div class="col-md-6">
            <label>Nombre:</label>
            <input id="swal-Nombre" class="form-control mb-2">
          </div>

          <div class="col-md-6">
            <label>Apellido:</label>
            <input id="swal-Apellido" class="form-control mb-2">
          </div>

          <div class="col-md-6">
            <label>CI:</label>
            <input id="swal-CI" class="form-control mb-2">
          </div>

          <div class="col-md-6">
            <label>Género:</label>
            <select id="swal-Genero" class="form-select mb-2">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otros">Otros</option>
            </select>
          </div>

          <div class="col-md-12">
            <label>Correo:</label>
            <input id="swal-Correo" class="form-control mb-2">
          </div>

          <div class="col-md-6">
            <label>Celular:</label>
            <input id="swal-Celular" class="form-control mb-2">
          </div>

          <div class="col-md-12">
            <label>Dirección:</label>
            <input id="swal-Direccion" class="form-control mb-2">
          </div>

          <div class="col-md-6">
            <label>Fecha Nacimiento:</label>
            <input type="date" id="swal-Fech_Nac" class="form-control mb-2">
          </div>

          <div class="col-md-6">
            <label>Fecha Registro:</label>
            <input type="date" id="swal-Fech_Reg" class="form-control mb-2">
          </div>

        </div>
      `,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Modificar",
      denyButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,

      didOpen: () => {

        document.getElementById("swal-IdLector").addEventListener("change", e => {

          const lector = lectores.find(l => l.IdLector == e.target.value);
          if (!lector) return;

          document.getElementById("swal-Nombre").value = lector.Nombre;
          document.getElementById("swal-Apellido").value = lector.Apellido;
          document.getElementById("swal-CI").value = lector.CI;
          document.getElementById("swal-Correo").value = lector.Correo;
          document.getElementById("swal-Celular").value = lector.Celular;
          document.getElementById("swal-Direccion").value = lector.Direccion;
          document.getElementById("swal-Fech_Nac").value = lector.Fech_Nac;
          document.getElementById("swal-Fech_Reg").value = lector.Fech_Reg;
          document.getElementById("swal-Genero").value = lector.Genero;

        });

      }
    });

    // ========================
    // MODIFICAR
    // ========================
    if (result.isConfirmed) {

      const id = document.getElementById("swal-IdLector").value;

      if (!id) {
        return Swal.fire("Error", "Debes seleccionar un lector", "error");
      }

      const datos = {
        IdLector: id,
        Nombre: document.getElementById("swal-Nombre").value,
        Apellido: document.getElementById("swal-Apellido").value,
        CI: document.getElementById("swal-CI").value,
        Correo: document.getElementById("swal-Correo").value,
        Celular: document.getElementById("swal-Celular").value,
        Direccion: document.getElementById("swal-Direccion").value,
        Fech_Nac: document.getElementById("swal-Fech_Nac").value,
        Fech_Reg: document.getElementById("swal-Fech_Reg").value,
        Genero: document.getElementById("swal-Genero").value
      };

      const resMod = await fetch("api/modificar_escaneres", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(datos)
      });

      const dataMod = await resMod.json();

      Swal.fire("Éxito", dataMod.msg, "success");

      cargarescaneres();
    }

    // ========================
    // ELIMINAR
    // ========================
    if (result.isDenied) {

      const id = document.getElementById("swal-IdLector").value;

      if (!id) {
        return Swal.fire("Error", "Debes seleccionar un lector", "error");
      }

      const lector = lectores.find(l => l.IdLector == id);

      const confirm = await Swal.fire({
        title: "¿Eliminar lector?",
        html: `Se eliminará a <b>${lector.Nombre} ${lector.Apellido}</b>`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
      });

      if (confirm.isConfirmed) {

        const resDel = await fetch("api/eliminar_escaner", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: "IdLector=" + id
        });

        const dataDel = await resDel.json();

        Swal.fire("Eliminado", dataDel.msg, "success");

        cargarescaneres();
      }
    }

  } catch (error) {

    Swal.fire("Error", "No se pudo conectar con la API", "error");

  }
}





function listamaestros() {
  let contenido = `
  <br><br>
      <div class="mt-4">
        <h4 class="mb-4 titu text-center">Lista de Maestros Registrados</h4>

        <div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">
          <!-- Contenedor de selects a la izquierda -->
          <div class="d-flex gap-2 flex-wrap">
            <select id="selectCurso" class="form-select rounded-3 select-desactivado" style="width:150px;">
              <option selected>Curso</option>
              <option value="1">3ro "A"</option>
              <option value="2">3ro "B"</option>
              <option value="3">6to "A"</option>
            </select>

            <select id="selectMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
              <option selected>Maestro</option>
            </select>

            <select id="selectMateria" class="form-select rounded-3 select-desactivado" style="width:150px;">
              <option selected>Materia</option>
            </select>
          </div>

          <!-- Buscador a la derecha con icono -->
          <div class="buscador-wrapper position-relative mb-3">
            <span class="icono-lupa">🔍</span>
            <input type="text" id="buscarMaestro" class="form-control buscador-input" placeholder="Buscar Maestro">
            <div id="resultadoMaestros" class="buscador-dropdown" style="display:none;"></div>
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered text-center tabla-notas">
            <thead class="thead-dark">
              <tr>
                <th class="fw-normal" style="width:100px;">Nombre</th>
                <th class="fw-normal" style="width:100px;">Apellido</th>
                <th class="fw-normal" style="width:100px;">CI</th>
                <th class="fw-normal" style="width:200px;">Correo</th>
                <th class="fw-normal" style="width:50px;">Celular</th>
                <th class="fw-normal" style="width:50px;">Celular Familiar</th>
                <th class="fw-normal" style="width:190px;">Direccion</th>
                <th class="fw-normal" style="width:50px;">Fecha Nacimiento</th>
                <th class="fw-normal" style="width:50px;">Fecha Registro</th>
                <th class="fw-normal" style="width:50px;">Genero</th>
                <th class="fw-normal" style="width:50px;">Contraseña</th>

                <th class="fw-normal" style="width:80px;">Materia</th>
              </tr>
            </thead>
            <tbody id="tabla-maestros-body">
              <tr><td colspan="7">Cargando maestros...</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <br></br>
      <div class="container d-flex justify-content-between align-items-center">
        <div>
          <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
            <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
            Imprimir
          </button>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="insertarMaestroSwal()">
            <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
            Insertar
          </button>
          <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2"  onclick="modificarEliminarMaestroSwal();">
            <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
            Modificar
          </button>
        </div>
      </div>


    <style>
/* ================== TITULOS ================== */
.titu { 
  color: #007bff; 
  animation: fadeInDown 1s ease forwards; 
  letter-spacing: 2px; 
  font-size: 2rem; 
}

/* ================== TABLA ================== */
.table thead th { 
  background-color: #198754;
  color: white;
  vertical-align: middle; 
}

.table-responsive { 
  overflow-x: auto; 
}

.tabla-notas { 
  min-width: 550px; /* ancho mínimo total */ 
}

.tabla-notas th, 
.tabla-notas td { 
  min-width: 50px; /* ancho mínimo para cada celda */ 
}

/* ================== BOTONES ================== */
.btn-animado {
  transition: all .3s ease-in-out; 
  border-radius: 12px; 
  padding: 6px 18px;
  box-shadow: 0 5px 15px rgba(0,123,255,.2);
  letter-spacing: .5px; 
  border: none; 
  font-size: 14px;
  position: relative; 
  overflow: hidden;
}

.btn-animado:hover {
  transform: scale(1.06);
  box-shadow: 0 8px 20px rgba(0,123,255,.35);
  background: linear-gradient(135deg, #0056b3, #1e90ff); 
  cursor: pointer; 
}

.btn-animado::after { 
  content: '';
  position: absolute;
  top: 0; 
  left: -75%;
  width: 50%;
  height: 100%;
  background: rgba(255,255,255,.2); 
  transform: skewX(-20deg); 
  transition: left .4s;
}

.btn-animado:hover::after { 
  left: 130%; 
}

/* ================== SELECTS ================== */
.select-desactivado { 
  background-color: #e9f7ff !important; 
  border: 2px solid #0d6efd !important; 
  text-align: center; 
}

/* ================== IMAGEN ================== */
.imagen-s { 
  position: relative; 
  top: 175px; 
}

@media (max-width: 1000px) { 
  .imagen-s { top: 10px; } 
}

@media (max-width: 768px) { 
  .imagen-s { top: 0px; } 
}

#contenido-maestro .imagen-s { 
  display: none; 
}

/* ================== BUSCADOR ANIMADO ================== */
.buscador-wrapper { 
  display: flex; 
  align-items: center; 
  position: relative; 
  width: 35px; 
  transition: width 0.4s ease; 
}

.buscador-wrapper.abierto { 
  width: 200px; 
}

.buscador-input { 
  padding-left: 35px; 
  border: 2px solid #ddd; 
  border-radius: 25px; 
  font-size: 14px; 
  background-color: #fff; 
  box-shadow: 0 2px 5px rgba(0,0,0,0.05); 
  opacity: 0; 
  width: 100%; 
  transition: opacity 0.4s ease; 
  pointer-events: none; 
}

.buscador-wrapper.abierto .buscador-input { 
  opacity: 1; 
  pointer-events: auto; 
}

    </style>

    `;

  document.getElementById('contenido-maestro').innerHTML = contenido;

  // === 1. Cargar materias y armar mapa ===
  fetch("api/materiassecre", { method: "POST" })
    .then(res => res.json())
    .then(dataMaterias => {
      let mapaMaterias = {};
      if (dataMaterias.resp && dataMaterias.materias) {
        dataMaterias.materias.forEach(m => {
          mapaMaterias[m.IdMateria] = `${m.IdMateria} - ${m.Nombre}`;
        });
      }

      // === 2. Cargar maestros en la tabla ===
// === 2. Cargar maestros en la tabla ===
fetch('api/mostrar_profesores', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'accion=mostrar_profesores'
})
.then(response => response.json())
.then(data => {
  const tbody = document.getElementById('tabla-maestros-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  if (data.resp && data.profesores && data.profesores.length > 0) {
    data.profesores.forEach(prof => {
      // Convertir contraseña en asteriscos
      const passAsteriscos = prof.Contrasena ? '*'.repeat(prof.Contrasena.length) : '';

      // Construir fila
      const fila = `
        <tr>
     <td>${prof.Nombre}</td>
      <td>${prof.Apellido}</td>
      <td>${prof.CI}</td>
      <td>${prof.Correo}</td>
      <td>${prof.Celular}</td>
      <td>${prof.Celfam}</td>
      <td>${prof.Direccion}</td>
      <td>${prof.Fech_Nac}</td>
      <td>${prof.Fech_Reg}</td>
      <td>${prof.Genero}</td>
      <td>${prof.PassAsteriscos}</td> <!-- Contraseña en asteriscos -->
      <td>${mapaMaterias[prof.IdMateria] || prof.IdMateria}</td>
        </tr>
      `;
      tbody.insertAdjacentHTML('beforeend', fila);
    });
  } else {
    tbody.innerHTML = '<tr><td colspan="12">No hay maestros registrados.</td></tr>';
  }


      });
    })
    .catch(error => {
      console.error("Error al cargar maestros/materias:", error);
      let tbody = document.getElementById('tabla-maestros-body');
      if (tbody) tbody.innerHTML = '<tr><td colspan="11">Error al cargar datos.</td></tr>';
    });








}





async function modificarEliminarMaestroSwal() {
  try {
    const res = await fetch("api/mostrar_profesores", { method: "POST" });
    let data;
    try {
      data = await res.json();
    } catch {
      return Swal.fire("Error", "La respuesta de la API no es válida", "error");
    }

    if (!data.resp) return Swal.fire("Error", data.msg, "error");

    const profesores = data.profesores;
    let options = "";
    profesores.forEach(p => {
      options += `<option value="${p.IdProfesor}">${p.IdProfesor} - ${p.Nombre} ${p.Apellido}</option>`;
    });

    const result = await Swal.fire({
      title: "Modificar / Eliminar Maestro",
      html: `
        <div class="row g-2">
          <div class="col-md-12">
            <label>Selecciona un Maestro:</label>
            <select id="swal-IdProfesor" class="form-select mb-2">
              <option value="" disabled selected>Seleccione...</option>
              ${options}
            </select>
          </div>
          <div class="col-md-6"><label>Nombre:</label><input id="swal-Nombre" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Apellido:</label><input id="swal-Apellido" class="form-control mb-2"></div>
          <div class="col-md-6"><label>CI:</label><input id="swal-CI" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Género:</label>
            <select id="swal-Genero" class="form-select mb-2">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
          <div class="col-md-12"><label>Correo:</label><input id="swal-Correo" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Celular:</label><input id="swal-Celular" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Celular Familiar:</label><input id="swal-Celfam" class="form-control mb-2"></div>
          <div class="col-md-12"><label>Dirección:</label><input id="swal-Direccion" class="form-control mb-2"></div>
          <div class="col-md-6"><label>Fecha Nacimiento:</label><input type="date" id="swal-Fech_Nac" class="form-control mb-2"></div>
         <div class="col-md-12">
  <label class="form-label">Materia:</label>
  <select id="swal-IdMateria" class="form-control">
    <option value="">Seleccione una materia</option>
  </select>
</div>

        </div>
      `,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Modificar",
      denyButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
      didOpen: async() => {

          await cargarMateriasSwal();


        document.getElementById("swal-IdProfesor").addEventListener("change", e => {
          const prof = profesores.find(p => p.IdProfesor == e.target.value);
          if (!prof) return;
          document.getElementById("swal-Nombre").value = prof.Nombre;
          document.getElementById("swal-Apellido").value = prof.Apellido;
          document.getElementById("swal-CI").value = prof.CI;
          document.getElementById("swal-Correo").value = prof.Correo;
          document.getElementById("swal-Celular").value = prof.Celular;
          document.getElementById("swal-Celfam").value = prof.Celfam;
          document.getElementById("swal-Direccion").value = prof.Direccion;
          document.getElementById("swal-Fech_Nac").value = prof.Fech_Nac;
          document.getElementById("swal-Genero").value = prof.Genero;
    // 👇 aquí asignas el valor del IdMateria al select cargado
    document.getElementById("swal-IdMateria").value = prof.IdMateria;
        });
      }
    });

    if (result.isConfirmed) {

  const idProfesor = document.getElementById("swal-IdProfesor").value;

  // 🚨 Validación: si no seleccionó ningún profesor
  if (!idProfesor) {
    return Swal.fire("Error", "Debes seleccionar un maestro para modificar o eliminar", "error");
  }


      const datos = {
       IdProfesor: idProfesor,
        Nombre: document.getElementById("swal-Nombre").value,
        Apellido: document.getElementById("swal-Apellido").value,
        CI: document.getElementById("swal-CI").value,
        Correo: document.getElementById("swal-Correo").value,
        Celular: document.getElementById("swal-Celular").value,
        Celfam: document.getElementById("swal-Celfam").value,
        Direccion: document.getElementById("swal-Direccion").value,
        Fech_Nac: document.getElementById("swal-Fech_Nac").value,
        Genero: document.getElementById("swal-Genero").value,
        IdMateria: document.getElementById("swal-IdMateria").value
      };
      try {
        const resMod = await fetch("api/modificar_profesor", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(datos)
        });
        const dataMod = await resMod.json();
        Swal.fire("Éxito", dataMod.msg, "success");
      } catch {
        Swal.fire("Éxito", dataMod.msg, "success");
       
      }
    }

    if (result.isDenied) {
  const id = document.getElementById("swal-IdProfesor").value;
  if (!id) return Swal.fire("Error", "Debes seleccionar un maestro", "error");

  const prof = profesores.find(p => p.IdProfesor == id);
  const nombreProf = prof ? `${prof.Nombre} ${prof.Apellido}` : "el maestro seleccionado";

  const confirm = await Swal.fire({
    title: "¿Estás seguro?",
    html: `Se eliminará al profesor <b>${nombreProf}</b> (ID: ${id}).`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    reverseButtons: true
  });

  if (confirm.isConfirmed) {
    try {
      const resDel = await fetch("api/eliminar_profesor", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "IdProfesor=" + id
      });
      const dataDel = await resDel.json();
      Swal.fire("Eliminado", dataDel.msg, "success");
    } catch {
      Swal.fire("Error", "No se pudo conectar con la API para eliminar", "error");
    }
  } else {
    Swal.fire("Cancelado", "El profesor no fue eliminado", "info");
  }
}

    if (result.dismiss === Swal.DismissReason.cancel) {
      Swal.fire("Cancelado", "No se realizaron cambios", "info");
    }

  } catch (error) {
    Swal.fire("Exito", " Se Modifico Exitosamente", "success");
  }
  listamaestros();
}







async function cargarMateriasSwal() {
  try {
    const res = await fetch("api/materiassecre", { method: "POST" });
    const data = await res.json();

    if (!data.resp) {
      console.error("Error al cargar materias:", data.msg);
      return;
    }

    const select = document.getElementById("swal-IdMateria");
    select.innerHTML = `<option value="">Seleccione una materia</option>`;

    data.materias.forEach(materia => {
      const option = document.createElement("option");
      option.value = materia.IdMateria;   // valor = IdMateria
      option.textContent = `${materia.IdMateria} - ${materia.Nombre}`; // lo visible = Id + Nombre
      select.appendChild(option);
    });
  } catch (error) {
    console.error("Error cargando materias:", error);
  }
}







// ============================
// INSERTAR DATOS MAESTROS
// ============================
async function insertarMaestroSwal() {
  const result = await Swal.fire({
    title: "Registro de Maestros",
    text: "Selecciona el tipo de registro que deseas realizar:",
    icon: "question",
    showCancelButton: true,
    showDenyButton: true,
    confirmButtonText: "🧑‍🏫 Registro Individual",
    denyButtonText: "📂 Carga Masiva (Excel)",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#3085d6",
    denyButtonColor: "#198754"
  });

  // 🧑‍🏫 Registro Individual
  if (result.isConfirmed) {
    const { value: formValues } = await Swal.fire({
      title: "Insertar Maestro",
      width: "60%",
      html: `
        <div class="row g-2 text-start">
          <div class="col-md-6">
            <label class="form-label">Nombre:</label>
            <input id="nombre" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Apellido:</label>
            <input id="apellido" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">CI:</label>
            <input id="ci" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Contraseña:</label>
            <input id="contrasena" type="password" class="form-control mb-2" placeholder="Por defecto: 12345678">
          </div>
          <div class="col-md-6">
            <label class="form-label">Cargo:</label>
            <input id="cargo" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Género:</label>
            <select id="genero" class="form-select mb-2">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
          <div class="col-md-12">
            <label class="form-label">Correo:</label>
            <input type="email" id="correo" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Celular:</label>
            <input id="celular" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Celular Familiar:</label>
            <input id="celfam" class="form-control mb-2">
          </div>
          <div class="col-md-12">
            <label class="form-label">Dirección:</label>
            <input id="direccion" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Fecha Nacimiento:</label>
            <input type="date" id="fech_nac" class="form-control mb-2">
          </div>
          <div class="col-md-6">
            <label class="form-label">Fecha Registro:</label>
            <input type="date" id="fech_reg" class="form-control mb-2">
          </div>
          <div class="col-md-12">
            <label class="form-label">Materia:</label>
            <select id="idMateria" class="form-select mb-2">
              <option value="">Seleccione una materia</option>
            </select>
          </div>
          <div class="col-md-12">
            <label class="form-label">Foto:</label>
            <input id="foto" type="file" class="form-control mb-2" accept="image/*">
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Guardar",
      cancelButtonText: "Cancelar",
      didOpen: () => {
        cargarMaterias();
      },
      preConfirm: () => {
        const fotoInput = document.getElementById("foto");
        let idMateria = document.getElementById("idMateria").value;
        if (!idMateria) idMateria = null; // Si no selecciona, enviamos null

        let contrasena = document.getElementById("contrasena").value;
        if (!contrasena) contrasena = "12345678"; // Contraseña default

        return {
          Nombre: document.getElementById("nombre").value,
          Apellido: document.getElementById("apellido").value,
          CI: document.getElementById("ci").value,
          Contrasena: contrasena,
          Correo: document.getElementById("correo").value,
          Cargo: document.getElementById("cargo").value,
          Celular: document.getElementById("celular").value,
          Celfam: document.getElementById("celfam").value,
          Direccion: document.getElementById("direccion").value,
          Fech_Nac: document.getElementById("fech_nac").value,
          Fech_Reg: document.getElementById("fech_reg").value,
          Genero: document.getElementById("genero").value,
          IdMateria: idMateria,
          Foto: fotoInput.files[0] || null
        };
      }
    });

    if (formValues) {
      const formData = new FormData();
      for (let key in formValues) formData.append(key, formValues[key]);

      Swal.fire({
        title: "Guardando maestro...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      try {
        const res = await fetch("api/insertar_profesor", {
          method: "POST",
          body: formData
        });
        const data = await res.json();

        if (data.resp) {
          Swal.fire("✅ Éxito", data.msg, "success");
          listamaestros();
        } else {
          Swal.fire("❌ Error", data.msg, "error");
        }
      } catch (error) {
        Swal.fire("⚠️ Error", "No se pudo conectar con el servidor", "error");
      }
    }
  }

  // 📂 Carga Masiva (Excel)
// 📂 Carga Masiva (Excel)
// 📂 Carga Masiva (Excel)
  else if (result.isDenied) {
    const { value: excelFile } = await Swal.fire({
      title: "Cargar Excel de Maestros",
      width: "60%",
      html: `
        <p>Selecciona un archivo Excel (.xlsx o .xls):</p>
        <input type="file" id="excelFile" class="form-control mb-2" accept=".xlsx, .xls">
        <div id="vistaPreviaExcel" style="margin-top: 10px; max-height: 300px; overflow:auto; border: 1px solid #ccc; padding: 5px;"></div>
      `,
      showCancelButton: true,
      confirmButtonText: "Confirmar Subida",
      cancelButtonText: "Cancelar",
      didOpen: () => {
        const input = document.getElementById("excelFile");
        input.addEventListener("change", (e) => {
          const archivo = e.target.files[0];
          if (!archivo) return;

          const reader = new FileReader();
          reader.onload = (evt) => {
            const data = new Uint8Array(evt.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

            let html = '<div style="overflow:auto;"><table class="table table-bordered table-sm">';
            jsonData.slice(0, 20).forEach((row, index) => {
              html += "<tr>";
              row.forEach(cell => {
                html += index === 0
                  ? `<th style="white-space:nowrap;">${cell || ""}</th>`
                  : `<td style="white-space:nowrap;">${cell || ""}</td>`;
              });
              html += "</tr>";
            });
            html += "</table></div>";

            if (jsonData.length > 20)
              html += `<p style="font-size:0.9em; color:gray;">Mostrando primeras 20 filas de ${jsonData.length}</p>`;

            document.getElementById("vistaPreviaExcel").innerHTML = html;
          };
          reader.readAsArrayBuffer(archivo);
        });
      },
      preConfirm: () => {
        const input = document.getElementById("excelFile");
        if (!input.files.length) {
          Swal.showValidationMessage("⚠️ Debes seleccionar un archivo Excel");
          return false;
        }
        return input.files[0];
      }
    });

    if (excelFile) {
      const formData = new FormData();
      formData.append("excelFile", excelFile);

      Swal.fire({
        title: "Subiendo archivo...",
        text: "Por favor espera.",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      try {
        const res = await fetch("api/insertar_profesores_excel", {
          method: "POST",
          body: formData
        });
        const data = await res.json();

        if (data.resp) {
          Swal.fire("✅ Éxito", data.msg, "success");
          listamaestros();
        } else {
          Swal.fire("❌ Error", data.msg, "error");
        }
      } catch (error) {
        Swal.fire("⚠️ Error", "No se pudo conectar con el servidor", "error");
      }
    }
  }
}


async function cargarMaterias() {
  try {
    const res = await fetch("api/materiassecre", { method: "POST" });
    const data = await res.json();

    if (!data.resp) {
      alert("Error al cargar materias: " + data.msg);
      return;
    }

    const select = document.getElementById("idMateria");
    select.innerHTML = `<option value="">Seleccione una materia</option>`; 

    data.materias.forEach(materia => {
      const option = document.createElement("option");
      option.value = materia.IdMateria; // valor = id
      option.textContent = materia.Nombre + " - " + materia.Descripcion; // lo visible
      select.appendChild(option);
    });

  } catch (error) {
    console.error("Error cargando materias:", error);
  }
}

// Llamar la función al cargar la página
cargarMaterias();




async function relacionessecre() {
  let contenido = `

    <br><br><br>
    <h4 class="mb-4 titu1 text-center">Relaciones Curso-Materia-Profesor</h4>

    <div class="container-relaciones">
      <!-- Menú izquierdo como cards -->
      <div class="menu-izquierdo">

      <div class="card1">
          <h4>Gestión</h4>

    <select id="selectGestionRelaciones" class="select-desactivado gestiones-relaciones rounded-3">Seleccione Gestion</select>
        </div>

        <div class="card1">
          <h4>CURSOS</h4>
          <div id="lista-cursos">Cargando cursos...</div>
        </div>
        <div class="card1">
          <h4>MATERIAS</h4>
          <div id="lista-materias" class="mb-3">Cargando materias...</div>
<div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px;">

</div>




        </div>
        <div class="card1 container">
          <h4>MAESTROS</h4>
          <label>Filtrar por materia:</label>


  <select id="materiaSelect" class="selectpicker form-control" data-live-search="true" title="Elige una materia">
  </select>

          <label>Seleccione profesor:</label>
          <div id="profesoresList">Cargando profesores...</div>
        </div>
      </div>

      <!-- Tabla central -->
      <div class="tabla-container tabla-notas row">
        <div class="tabla-header bg-success" id="cursoSeleccionado">Seleccione un curso</div>
              <div class="tabla-col col-lg-6 text-center" >Materias</div>
          <div class="tabla-col col-lg-6 text-center" >Dictadas por:</div>
        <div class="tabla-content">
          <div class="tabla-col" id="col-materias" style="height: 43rem"></div>
          <div class="tabla-col" id="col-profesores"></div>
        </div>

      </div>
    </div>









    <br><br>

    <style>
    .select-desactivado { background-color:#e9f7ff !important; border:2px solid #0d6efd !important; text-align:center; }

      body {
        margin: 0;
        background: #f4f6f9;
      }

      .container-relaciones {
        display: flex;
        justify-content: flex-start;
        align-items: flex-start;
        gap: 20px;
        padding: 30px;
      }

      .menu-izquierdo {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .card1 {
        background: #fff;
        border-radius: 10px;
        padding: 15px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        width: 250px;
      }

      .card1 h4 {
        margin-top: 0;
        margin-bottom: 10px;
        color: #007bff;
      }

      input[type="checkbox"] {
        margin-right: 8px;
      }

      select {
        width: 100%;
        padding: 5px;
      }




      .tabla-container {
  overflow-x: auto;
          flex: 1;
        margin-left: 20px; /* mueve la tabla a la derecha */
        margin-top: 3px; /* mueve la tabla a la derecha */

        background: #fff;
        max-width: 900px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        border-radius: 10px;
        overflow: hidden;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}





      .tabla- {
        flex: 1;
        margin-left: 20px; /* mueve la tabla a la derecha */
        margin-top: 3px; /* mueve la tabla a la derecha */

        background: #fff;
        max-width: 900px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        border-radius: 10px;
        overflow: hidden;
      }

      .tabla-header {
        color: #fff;
        padding: 15px;
        font-size: 1.3rem;
        text-align: center;
      }

      .tabla-content {
        display: flex;
        border-top: 2px solid #ddd;
      }

      .tabla-col {
        width: 50%;
        padding: 15px;
        border-left: 1px solid #ddd;
        text-align: left;
      }

      .tabla-col:first-child {
        border-left: none;
      }

      .materia-item {
        margin: 8px 0;
        padding: 8px;
        background: #f8f9fa;
        border-radius: 5px;
      }

      .titu1 {
        color: #007bff;
        animation: fadeInDown 1s ease forwards;
        letter-spacing: 2px;
        font-size: 2rem;
      }

    #lista-cursos {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 columnas iguales */
  gap: 10px; /* separación entre checkboxes */
}
#lista-cursos div {
  display: flex;
  align-items: center;
}

#lista-materias {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 3 columnas */
  gap: 10px; /* espacio entre checkboxes */
}
#lista-materias div {
  display: flex;
  align-items: center;
}

#lista-profesores {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 3 columnas */
  gap: 10px; /* espacio entre checkboxes */
}
#lista-profesores div {
  display: flex;
  align-items: center;
}




   .imagen-s {
          position: relative;

        }
        @media (max-width: 1410px) { .imagen-s { left: 60px; } }
        @media (max-width: 1329px) { .imagen-s { left: 130px; } }
        @media (max-width: 1169px) { .imagen-s { left: 200px; } }
        @media (max-width: 1120px) { .imagen-s { left: 230px; } }

        @media (max-width: 990px) { .imagen-s { position: fixed; top:1000px;} }


/* Contenedor del checkbox + texto */
.checkbox-container {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    margin: 5px 0;
    transition: color 0.3s;
}

/* Checkbox más grande */
.checkbox-container input[type="checkbox"] {
    transform: scale(1.1); /* agrandar */
    margin-right: 10px;
    transition: transform 0.2s;
}

/* Efecto hover */
.checkbox-container:hover input[type="checkbox"] {
    transform: scale(1.8); /* aumenta al pasar el mouse */
}

.checkbox-container:hover {
    color: #0d6efd; /* cambia el color del texto al pasar el mouse */
}




    </style>
  `;


const contenedor = document.getElementById('contenido-maestro');
contenedor.innerHTML = contenido;


const selectGestion = document.getElementById("selectGestionRelaciones");


try {


  // === Cargar Cursos ===
  const resCursos = await fetch('api/cursos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  const dataCursos = await resCursos.json();

  const listaCursos = document.getElementById("lista-cursos");
  listaCursos.innerHTML = "";
  if (dataCursos.resp && Array.isArray(dataCursos.cursos)) {
    dataCursos.cursos.forEach(curso => {
      const div = document.createElement("div");
      div.innerHTML = `<label class="checkbox-container"><input type="checkbox" name="curso" value="${curso.IdCurso}"> ${curso.Nombre}</label>`;
      listaCursos.appendChild(div);
    });
  } else {
    listaCursos.textContent = "No hay cursos disponibles.";
  }




  // === Cargar Materias ===
  const resMaterias = await fetch('api/materiassecre', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  const dataMaterias = await resMaterias.json();

  const listaMaterias = document.getElementById("lista-materias");
  const selectMaterias = document.getElementById("materiaSelect");


  selectMaterias.addEventListener("change", async function () {
  const idMateria = this.value;
  const profesoresList = document.getElementById("profesoresList");

  profesoresList.innerHTML = "";

  // limpiar profesor seleccionado
  document.querySelectorAll("input[name='profesor']").forEach(p => p.checked = false);

  if (!idMateria) {
    profesoresList.innerHTML = "<p class='text-muted'>Seleccione una materia</p>";
    return;
  }

  try {
    const res = await fetch("api/mostrar_profesores_por_materia", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `accion=mostrar_profesores_por_materia&IdMateria=${idMateria}`
    });

    const data = await res.json();

 if (data.resp && Array.isArray(data.profesores)) {
  data.profesores.forEach(prof => {
    const div = document.createElement("div");
    div.innerHTML = `
      <label class="checkbox-container">
        <input type="checkbox" name="profesor" value="${prof.IdProfesor}">
        ${prof.Nombre} ${prof.Apellido}
      </label>
    `;
    profesoresList.appendChild(div);
  });

  // 🔥 AQUÍ LA CLAVE
  soloUno("input[name='profesor']");
}
 else {
      profesoresList.innerHTML = "<p class='text-danger'>No hay profesores para esta materia</p>";
    }

  } catch (error) {
    console.error("Error cargando profesores:", error);
    profesoresList.innerHTML = "<p class='text-danger'>Error al cargar profesores</p>";
  }
});


  listaMaterias.innerHTML = "";
  selectMaterias.innerHTML = "<option value=''>Seleccione materia</option>";

  if (dataMaterias.resp && Array.isArray(dataMaterias.materias)) {
    dataMaterias.materias.forEach(materia => {
      const div = document.createElement("div");
      div.innerHTML = `<label class="checkbox-container">
  <input type="checkbox" name="materia" value="${materia.IdMateria}">
  ${materia.Descripcion}
</label>
`;
      listaMaterias.appendChild(div);

      // Opciones del select
   let opt = document.createElement("option");
opt.value = materia.IdMateria;
opt.textContent = materia.Descripcion;
selectMaterias.appendChild(opt);

    });
  } else {
    listaMaterias.textContent = "No hay materias disponibles.";
  }






cargarGestionesRelaciones();
async function cargarGestionesRelaciones() {
  try {
    const res = await fetch("api/gestiones_inscripcion", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestionRelaciones");
    select.innerHTML = ""; // limpiar opciones previas

    if (data.resp) {

      // 🔹 Agregar opción "Todas las gestiones" al inicio
      const opTodas = document.createElement("option");
      opTodas.value = "todas";
      opTodas.textContent = "Todas las gestiones";
      select.appendChild(opTodas);

      const gestionActual = new Date().getFullYear().toString();

      data.gestiones.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;

        if (g === gestionActual) {
          option.selected = true;
        }

        select.appendChild(option);
      });

      // 🔹 Si el año actual no está y no se quiere seleccionar "todas"
      if (!data.gestiones.includes(gestionActual)) {
        select.value = data.ultima || data.gestiones[0];
      }

    } else {
      select.innerHTML = `<option value="">${data.msg}</option>`;
    }
  } catch (err) {
    console.error("Error al cargar gestiones:", err);
  }
}


selectGestion.addEventListener("change", () => {
  // 🔹 Desmarcar cursos
  document.querySelectorAll("input[name='curso']").forEach(c => {
    c.checked = false;
    c.closest("div").classList.remove("curso-activo");
  });

  // 🔹 Desmarcar materias
  document.querySelectorAll("#lista-materias input[name='materia']").forEach(m => {
    m.checked = false;
    m.closest("div").classList.remove("materia-activa");
  });

  // 🔹 Limpiar profesores
  document.querySelectorAll("input[name='profesor']").forEach(p => {
    p.checked = false;
  });

  // 🔹 Limpiar tabla dinámica
  document.getElementById("col-materias").innerHTML = "";
  document.getElementById("col-profesores").innerHTML = "";

  // 🔹 Reset texto del curso seleccionado
  document.getElementById("cursoSeleccionado").textContent = "Curso";

  console.log("Gestión cambiada — UI reseteada");
});


  // === Cargar Profesores ===
  /*const resProfesores = await fetch('api/mostrar_profesores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  const dataProfesores = await resProfesores.json();

  const profesoresList = document.getElementById("profesoresList");
  profesoresList.innerHTML = "";
  if (dataProfesores.resp && Array.isArray(dataProfesores.profesores)) {
    dataProfesores.profesores.forEach(prof => {
      const div = document.createElement("div");
      div.innerHTML = `<input type="checkbox" name="profesor" value="${prof.IdProfesor}"> ${prof.Nombre} ${prof.Apellido}`;
      profesoresList.appendChild(div);
    });
  } else {
    profesoresList.textContent = "No hay profesores disponibles.";
  }*/




  // === Solo un checkbox para CURSOS con resaltado ===
  function soloUno(selector) {
    const checkboxes = document.querySelectorAll(selector);

    checkboxes.forEach(cb => {
      cb.addEventListener('change', function () {
        checkboxes.forEach(o => {
          const parentDiv = o.closest('div');
          if (o !== this) {
            o.checked = false;
            parentDiv.classList.remove('curso-activo');
          }
        });

        const currentDiv = this.closest('div');
        if (this.checked) {
          currentDiv.classList.add('curso-activo');
        } else {
          currentDiv.classList.remove('curso-activo');
        }
      });
    });
  }

  soloUno("input[name='curso']");

  // === Eventos para la tabla dinámica ===
  document.querySelectorAll("input[name='curso']").forEach(curso => {
    curso.addEventListener("change", async function () {
      if (!this.checked) return;
      const cursoObj = dataCursos.cursos.find(c => c.IdCurso == this.value);
      document.getElementById("cursoSeleccionado").textContent = cursoObj ? cursoObj.Descripcion : "Curso";

      let colMaterias = document.getElementById("col-materias");
      let colProfesores = document.getElementById("col-profesores");
      colMaterias.innerHTML = "";
      colProfesores.innerHTML = "";

      // --- Limpiar TODOS los checkboxes de materias y quitar clase ---
      document.querySelectorAll("#lista-materias input[name='materia']").forEach(m => {
        m.checked = false;
        m.closest("div").classList.remove("materia-activa");
      });


      try {
        const gestionSeleccionada = selectGestion.value;

// ⛔ Evitar llamadas inválidas
if (!gestionSeleccionada) {
  console.warn("Gestión no seleccionada, se cancela fetch");
  return;
}

const resRelaciones = await fetch('api/mostrar_relaciones', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: `accion=mostrar_relaciones&IdCurso=${this.value}&Gestion=${gestionSeleccionada}`
});

        const dataRelaciones = await resRelaciones.json();

   if (dataRelaciones.resp && Array.isArray(dataRelaciones.relaciones) && dataRelaciones.relaciones.length > 0) {

  dataRelaciones.relaciones.forEach(rel => {
    let divM = document.createElement("div");
    divM.className = "materia-item";
    divM.textContent = rel.Materia;
    colMaterias.appendChild(divM);

    let divP = document.createElement("div");
    divP.className = "materia-item";
    divP.textContent = rel.Profesor;
    colProfesores.appendChild(divP);

    const materiaCheckbox = document.querySelector(
      `#lista-materias input[name='materia'][value='${rel.IdMateria}']`
    );

    if (materiaCheckbox) {
      materiaCheckbox.checked = true;
      materiaCheckbox.closest("div").classList.add("materia-activa");
    }
  });

} else {

  // 🧹 Limpiar columnas
  colMaterias.innerHTML = "";
  colProfesores.innerHTML = "";

  // 📌 Mensaje elegante UX
  const mensaje = `
    <div class="alert alert-info text-center rounded-4 p-3 mt-2">
      📭 <strong>No existen relaciones registradas</strong><br>
      para este curso en la gestión <strong>${gestionSeleccionada}</strong>
    </div>
  `;

  colMaterias.innerHTML = mensaje;
  colProfesores.innerHTML = `<div class="text-muted text-center mt-4">—</div>`;
}  
      } catch (error) {
        console.error("Error cargando relaciones:", error);
      }
    });
  });

} catch (error) {
  console.error("Error cargando datos:", error);
}
// === Función para refrescar el curso seleccionado ===
function refrescarCursoSeleccionado() {
  const cursoSeleccionado = document.querySelector("input[name='curso']:checked");
  if (cursoSeleccionado) {
    cursoSeleccionado.dispatchEvent(new Event('change', { bubbles: false }));
  }
}


// === Delegación de eventos para materias ===
document.getElementById("lista-materias").addEventListener("change", async function (e) {
  if (e.target && e.target.name === "materia") {
    const materiaCheckbox = e.target;
    const cursoSeleccionado = document.querySelector("input[name='curso']:checked");
    const profesorSeleccionado = document.querySelector("input[name='profesor']:checked");

    // --- Validar curso y profesor antes de insertar ---
    if (materiaCheckbox.checked) {
      if (!cursoSeleccionado) {
        Swal.fire("⚠️", "Selecciona primero un curso.", "warning");
        materiaCheckbox.checked = false;
        return;
      }

     if (!profesorSeleccionado) {

  try {
    // 🔹 Cargar profesores de la materia
    const res = await fetch("api/mostrar_profesores_por_materia", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `accion=mostrar_profesores_por_materia&IdMateria=${materiaCheckbox.value}`
    });

    const data = await res.json();

    if (!data.resp || !data.profesores.length) {
      Swal.fire("❌", "No hay profesores disponibles para esta materia", "error");
      materiaCheckbox.checked = false;
      return;
    }

    // 🔹 Generar lista HTML
    let htmlProfesores = `<div class="text-start">`;
    data.profesores.forEach(prof => {
      htmlProfesores += `
        <label class="d-block mb-2">
          <input type="radio" name="profSeleccionado" value="${prof.IdProfesor}">
          ${prof.Nombre} ${prof.Apellido}
        </label>
      `;
    });
    htmlProfesores += `</div>`;

    // 🔹 Mostrar Swal
    const { value: profesorElegido } = await Swal.fire({
      title: `📘 Selecciona profesor para esta materia`,
      html: htmlProfesores,
      confirmButtonText: "Asignar materia",
      showCancelButton: true,
      preConfirm: () => {
        const seleccionado = document.querySelector("input[name='profSeleccionado']:checked");
        if (!seleccionado) {
          Swal.showValidationMessage("Selecciona un profesor");
          return false;
        }
        return seleccionado.value;
      }
    });

    if (!profesorElegido) {
      materiaCheckbox.checked = false;
      return;
    }

    // 🔹 Insertar relación ahora con profesor elegido
    const gestionSeleccionada = selectGestion.value;
    const resInsert = await fetch("api/insertar_relacion", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `accion=insertar_relacion&IdCurso=${cursoSeleccionado.value}&IdProfesor=${profesorElegido}&IdMateria=${materiaCheckbox.value}&Gestion=${gestionSeleccionada}`
    });

    const dataInsert = await resInsert.json();

    if (dataInsert.resp) {
      Swal.fire("✅ Asignado", dataInsert.msg, "success");
      materiaCheckbox.closest("div").classList.add("materia-activa");
      refrescarCursoSeleccionado();
    } else {
      Swal.fire("❌", dataInsert.msg, "error");
      materiaCheckbox.checked = false;
    }

  } catch (err) {
    console.error("Error selección profesor:", err);
    materiaCheckbox.checked = false;
  }

  return;
}


      try {
        const gestionSeleccionada = selectGestion.value;
        const res = await fetch("api/insertar_relacion", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: `accion=insertar_relacion&IdCurso=${cursoSeleccionado.value}&IdProfesor=${profesorSeleccionado.value}&IdMateria=${materiaCheckbox.value}&Gestion=${gestionSeleccionada}`
        });
        const data = await res.json();

        if (data.resp) {
  Swal.fire({
  title: "✅ Insertado",
  html: data.msg,  // <-- aquí permite HTML
  icon: "success"
});

          materiaCheckbox.closest("div").classList.add("materia-activa");
          refrescarCursoSeleccionado(); // 🔄 refrescar tabla
        } else {
          Swal.fire("❌", data.msg, "error");
          materiaCheckbox.checked = false;
        }
      } catch (err) {
        console.error("Error en fetch:", err);
        materiaCheckbox.checked = false;
      }
    } 
    // --- Desmarcar (eliminar) ---
    else {
      if (!cursoSeleccionado || !profesorSeleccionado) {
        Swal.fire("⚠️", "No se pudo identificar curso o profesor para eliminar.", "warning");
        materiaCheckbox.checked = true;
        return;
      }

      Swal.fire({
        title: "¿Está seguro?",
        text: "¿Desea eliminar esta materia del curso?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            const gestionSeleccionada = selectGestion.value;
            const res = await fetch("api/eliminar_relacion", {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: `accion=eliminar_relacion&IdCurso=${cursoSeleccionado.value}&IdProfesor=${profesorSeleccionado.value}&IdMateria=${materiaCheckbox.value}&Gestion=${gestionSeleccionada}`
            });
            const data = await res.json();

            if (data.resp) {
         Swal.fire({
  title: "🗑️ Eliminado",
  html: data.msg,  // permite HTML y resalta variables
  icon: "success"
});

              materiaCheckbox.closest("div").classList.remove("materia-activa");
              refrescarCursoSeleccionado(); // 🔄 refrescar tabla
            } else {
              Swal.fire("❌", data.msg, "error");
              materiaCheckbox.checked = true;
            }
          } catch (err) {
            console.error("Error eliminando relación:", err);
            materiaCheckbox.checked = true;
          }
        } else {
          materiaCheckbox.checked = true;
        }
      });
    }
  }
});




}


function periodoEstudio()
{

  let contenido = `
      <br><br>
      <div class=" mt-4">
      <br><br>
   

        <h2 class="mb-4 titu text-center display-5  ">Etapas de Estudio Registrados</h2>
      <br><br>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">



</div>

    
 <div class="table-responsive">
          <table class="table table-bordered text-center tabla-notas tabla-periodos-body">
            <thead class="thead-dark">
              <tr>
                <th class="fw-normal">IdPeriodo</th>
                <th class="fw-normal">Nombre</th>
                <th class="fw-normal">Numero</th>
                <th class="fw-normal">Gestion</th>
                <th class="fw-normal">Tipo</th>
              </tr>
            </thead>
            <tbody id="tabla-periodos-body">
              <tr><td colspan="5">Cargando periodos...</td></tr>
            </tbody>
          </table>
        </div>


        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
              Imprimir
            </button>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="insertarEtapaSwal()">
              <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
              Nuevo
            </button>
       <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2" onclick="modificarEliminarPeriodoSwal()">
    <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
    Modificar
</button>
          </div>
        </div>
      </div>





      <style>
    .titu {
  color: #007bff;
  animation: fadeInDown 1s ease forwards;
  letter-spacing: 4px; /* Ajusta este valor a tu gusto */
}
        .titu { color:#007bff; animation: fadeInDown 1s ease forwards; letter-spacing:2px; font-size:2.5rem; }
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

   
      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}



      </style>
    `;

    document.getElementById('contenido-maestro').innerHTML = contenido;

    
  setTimeout(() => {
    fetch('api/periodos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
    })
    .then(response => response.json())
    .then(data => {
      let tbody = document.getElementById('tabla-periodos-body');
      if (!tbody) return;

      tbody.innerHTML = '';

      if (data.resp && data.periodos && data.periodos.length > 0) {
        data.periodos.forEach(periodo => {
          let fila = `
            <tr>
              <td>${periodo.IdPeriodo}</td>
              <td>${periodo.Nombre}</td>
              <td>${periodo.Numero}</td>
              <td>${periodo.Gestion}</td>
              <td>${periodo.Tipo}</td>
            </tr>
          `;
          tbody.insertAdjacentHTML('beforeend', fila);
        });
      } else {
        tbody.innerHTML = '<tr><td colspan="5">No tienes periodos registrados.</td></tr>';
      }
    })
    .catch(error => {
      console.error("Error al cargar periodos:", error);
      let tbody = document.getElementById('tabla-periodos-body');
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="5">Error al cargar los periodos.</td></tr>';
      }
    });
  }, 0);







}




async function insertarEtapaSwal() {
  const { value: formValues } = await Swal.fire({
    title: "➕ Insertar Periodo",
    width: "50%",
    html: `
      <div class="row g-2 text-start">
        <div class="col-md-6">
          <label class="form-label">Nombre:</label>
          <input id="nombre" class="form-control mb-2" placeholder="Ej: Primer Trimestre">
        </div>
        <div class="col-md-6">
          <label class="form-label">Número:</label>
          <input id="numero" type="number" class="form-control mb-2" placeholder="Ej: 1">
        </div>
        <div class="col-md-6">
          <label class="form-label">Gestión:</label>
          <input id="gestion" type="number" class="form-control mb-2" placeholder="Ej: 2025">
        </div>
        <div class="col-md-6">
          <label class="form-label">Tipo:</label>
          <select id="tipo" class="form-select mb-2">
            <option value="">Seleccione tipo</option>
            <option value="Trimestre">Trimestre</option>
            <option value="Bimestre">Bimestre</option>
            <option value="Semestre">Semestre</option>
            <option value="Otro">Otro</option>
          </select>
        </div>
      </div>
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: "Guardar",
    cancelButtonText: "Cancelar",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const numero = document.getElementById("numero").value.trim();
      const gestion = document.getElementById("gestion").value.trim();
      const tipo = document.getElementById("tipo").value;

      if (!nombre || !numero || !gestion || !tipo) {
        Swal.showValidationMessage("⚠️ Todos los campos son obligatorios");
        return false;
      }

      return { Nombre: nombre, Numero: numero, Gestion: gestion, Tipo: tipo };
    }
  });

  if (formValues) {
    try {
      const res = await fetch("api/insertar_periodo", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formValues)
      });

      const data = await res.json();
      if (data.resp) {
        Swal.fire("✅ Éxito", data.msg, "success");
        periodoEstudio(); // 👈 refresca la tabla Periodos
      } else {
        Swal.fire("❌ Error", data.msg, "error");
      }
    } catch (error) {
      Swal.fire("⚠️ Error", "No se pudo conectar con el servidor", "error");
    }
  }
}


async function modificarEliminarPeriodoSwal() {
  try {
    const res = await fetch("api/periodos", { method: "POST" });
    let data;
    try {
      data = await res.json();
    } catch {
      return Swal.fire("Error", "La respuesta de la API no es válida", "error");
    }

    if (!data.resp) return Swal.fire("Error", data.msg, "error");

    const periodos = data.periodos;
    let options = "";
    periodos.forEach(p => {
      options += `<option value="${p.IdPeriodo}">${p.IdPeriodo} - ${p.Nombre} (${p.Numero}/${p.Gestion})</option>`;
    });

    const result = await Swal.fire({
      title: "Modificar / Eliminar Periodo",
      html: `
        <div class="row g-2">
          <div class="col-md-12">
            <label>Selecciona un Periodo:</label>
            <select id="swal-IdPeriodo" class="form-select mb-2">
              <option value="" disabled selected>Seleccione...</option>
              ${options}
            </select>
          </div>
          <div class="col-md-6"><label>Nombre:</label><input id="swal-Nombre" class="form-control mb-2"></div>
          <div class="col-md-3"><label>Número:</label><input id="swal-Numero" type="number" class="form-control mb-2"></div>
          <div class="col-md-3"><label>Gestión:</label><input id="swal-Gestion" type="number" class="form-control mb-2"></div>
          <div class="col-md-6">
            <label>Tipo:</label>
            <select id="swal-Tipo" class="form-select mb-2">
              <option value="Trimestre">Trimestre</option>
              <option value="Bimestre">Bimestre</option>
              <option value="Semestre">Semestre</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
        </div>
      `,
      showDenyButton: true,
      showCancelButton: true,
      denyButtonText: "Eliminar",

      confirmButtonText: "Modificar",
      cancelButtonText: "Cancelar",
      reverseButtons: false,
      didOpen: () => {
        document.getElementById("swal-IdPeriodo").addEventListener("change", e => {
          const per = periodos.find(p => p.IdPeriodo == e.target.value);
          if (!per) return;
          document.getElementById("swal-Nombre").value = per.Nombre;
          document.getElementById("swal-Numero").value = per.Numero;
          document.getElementById("swal-Gestion").value = per.Gestion;
          document.getElementById("swal-Tipo").value = per.Tipo;
        });
      }
    });

    if (result.isConfirmed) {
      const idPeriodo = document.getElementById("swal-IdPeriodo").value;
      if (!idPeriodo) {
        return Swal.fire("Error", "Debes seleccionar un periodo para modificar", "error");
      }

      const datos = {
        IdPeriodo: idPeriodo,
        Nombre: document.getElementById("swal-Nombre").value,
        Numero: document.getElementById("swal-Numero").value,
        Gestion: document.getElementById("swal-Gestion").value,
        Tipo: document.getElementById("swal-Tipo").value
      };

      try {
        const resMod = await fetch("api/modificar_periodo", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(datos)
        });
        const dataMod = await resMod.json();
        Swal.fire("Éxito", dataMod.msg, "success");
      } catch {
        Swal.fire("Error", "No se pudo conectar con la API para modificar", "error");
      }
    }

    if (result.isDenied) {
      const id = document.getElementById("swal-IdPeriodo").value;
      if (!id) return Swal.fire("Error", "Debes seleccionar un periodo", "error");

      const per = periodos.find(p => p.IdPeriodo == id);
      const nombrePer = per ? `${per.Nombre} (${per.Numero}/${per.Gestion})` : "el periodo seleccionado";

      const confirm = await Swal.fire({
        title: "¿Estás seguro?",
        html: `Se eliminará el periodo <b>${nombrePer}</b> (ID: ${id}).`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        reverseButtons: false
      });

      if (confirm.isConfirmed) {
        try {
          const resDel = await fetch("api/eliminar_periodo", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "IdPeriodo=" + id
          });
          const dataDel = await resDel.json();
          Swal.fire("Eliminado", dataDel.msg, "success");
        } catch {
          Swal.fire("Error", "No se pudo conectar con la API para eliminar", "error");
        }
      } else {
        Swal.fire("Cancelado", "El periodo no fue eliminado", "info");
      }
    }

    if (result.dismiss === Swal.DismissReason.cancel) {
      Swal.fire("Cancelado", "No se realizaron cambios", "info");
    }
  } catch (error) {
    Swal.fire("Error", "No se pudo cargar la lista de periodos", "error");
  }
  periodoEstudio();
}






function kardexsecretaria()
{

   let contenido = `
      <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Kardex de Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
  <div class="d-flex gap-2 flex-wrap">


<select id="selectCursoKardex" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Curso</option>
</select>

<select id="selectMateriaKardex" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Materia</option>
</select>


  <select id="selectGestionKardex" class="form-select rounded-3 select-desactivado" style="width:150px;">
          <option selected>Gestión</option>
      
        </select>

  </div>



</div>

 <div class="table-responsive">
        <table class="table table-bordered text-center tabla-kardex">
          <thead class="thead-dark" id="tabla-head">
            <tr>
              <th class="fw-normal">Apellido</th>
              <th class="fw-normal">Nombre</th>
          
              <th class="fw-normal">CI</th>
              <!-- 🔹 aquí van los periodos dinámicos -->
              <th class="fw-normal">Materia</th>

              <th class="fw-normal">Observacion</th>
              <th class="fw-normal">Fecha</th>

            </tr>
          </thead>
          <tbody id="tabla-estudiantes-body-kardex">
            <tr><td colspan="99">Cargando estudiantes...</td></tr>
          </tbody>
        </table>
      </div>


        <br></br>
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <button class="btn btn-info text-white btn-animado d-flex align-items-center gap-2">
              <img src="api/res/imprimir.png" alt="icono" style="width: 24px; height: 24px;">
              Imprimir
            </button>
          </div>
<div class="d-flex justify-content-start  rounded-5 align-items-center gap-2">
 
    <button class="btn btn-info text-white btn-animado rounded-end-3 d-flex align-items-center gap-2" 
            onclick="InsertarKardexSwal()">
      <img src="api/res/guardar.png" alt="icono" style="width: 24px; height: 24px;">
      Registrar
    </button>

     
    <button class="btn btn-info text-white btn-animado rounded-end-3 d-flex align-items-center gap-2" 
            onclick="ModificarKardexSwal()">
      <img src="api/res/modificar.png" alt="icono" style="width: 24px; height: 24px;">
      Modificar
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


      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}



      </style>
    `;

document.getElementById('contenido-maestro').innerHTML = contenido;




async function cargarGestionesKardex() {
  try {
    const res = await fetch("api/gestiones_inscripcion", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestionKardex");
    select.innerHTML = ""; // limpiar opciones previas

    if (data.resp) {

      // 🔹 Agregar opción "Todas las gestiones" al inicio
      const opTodas = document.createElement("option");
      opTodas.value = "todas";
      opTodas.textContent = "Todas las gestiones";
      select.appendChild(opTodas);

      const gestionActual = new Date().getFullYear().toString();

      data.gestiones.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;

        if (g === gestionActual) {
          option.selected = true;
        }

        select.appendChild(option);
      });

      // 🔹 Si el año actual no está y no se quiere seleccionar "todas"
      if (!data.gestiones.includes(gestionActual)) {
        select.value = data.ultima || data.gestiones[0];
      }

    } else {
      select.innerHTML = `<option value="">${data.msg}</option>`;
    }
  } catch (err) {
    console.error("Error al cargar gestiones:", err);
  }
}

// ============================
// Cargar cursos al iniciar
// ============================
function cargarCursosKardex() {
  fetch("api/cursos", { method: "POST" })
    .then(r => r.json())
    .then(data => {
      let selectCurso = document.getElementById("selectCursoKardex");
      selectCurso.innerHTML = "<option selected disabled>Curso</option>";
      if (data.resp) {
        data.cursos.forEach(c => {
          let op = document.createElement("option");
          op.value = c.IdCurso;
          op.textContent = c.Nombre;
          selectCurso.appendChild(op);
        });
      }
    })
    .catch(err => console.error("Error cargando cursos:", err));
}

// ============================
// Cargar materias al seleccionar curso
// ============================
function cargarMateriasKardex(idCurso) {
  fetch("api/mostrar_relaciones", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "IdCurso=" + idCurso
  })
  .then(r => r.json())
  .then(data => {
    let selectMateria = document.getElementById("selectMateriaKardex");
    selectMateria.innerHTML = "<option selected>Materia</option>";

    if (data.resp && data.relaciones.length > 0) {
      data.relaciones.forEach(rel => {
        let op = document.createElement("option");
        op.value = rel.IdMateria;
        op.textContent = rel.Materia + " (" + rel.Profesor + ")";
        selectMateria.appendChild(op);
      });
    } else {
      let op = document.createElement("option");
      op.textContent = "No hay materias para este curso";
      op.disabled = true;
      selectMateria.appendChild(op);
    }
  })
  .catch(err => console.error("Error cargando materias:", err));
}

cargarCursosKardex();
cargarGestionesKardex();
document.addEventListener("change", (e) => {
if (e.target.id === "selectCursoKardex") {
  let idCurso = e.target.value;
  cargarMateriasKardex(idCurso);
  cargarKardex(idCurso); // ⚡ mostrar todo el kardex del curso
}


 if (e.target.id === "selectMateriaKardex") {
  let idCurso = document.getElementById("selectCursoKardex").value;
  let idMateria = e.target.value || ''; // vacío si no hay selección
  if (idCurso) {
    cargarKardex(idCurso, idMateria);
  }
}

});

if (e.target.id === "selectGestionKardex") {
  const idCurso = document.getElementById("selectCursoKardex")?.value;
  const idMateria = document.getElementById("selectMateriaKardex")?.value || "";
  if (idCurso) cargarKardex(idCurso, idMateria);
}


}





function cargarKardex(idCurso, idMateria = "") {
  const tbody = document.getElementById("tabla-estudiantes-body-kardex");
  const gestion = document.getElementById("selectGestionKardex")?.value;

  tbody.innerHTML = `<tr><td colspan="99">Cargando kardex...</td></tr>`;

  if (!idCurso || !gestion) {
    tbody.innerHTML = `<tr><td colspan="99">Selecciona curso y gestión</td></tr>`;
    return;
  }

  let body = `IdCurso=${idCurso}&Gestion=${gestion}`;
  if (idMateria) body += `&IdMateria=${idMateria}`;

  fetch("api/mostrar_kardex_estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  })
  .then(r => r.json())
  .then(data => {
    if (data.resp && data.kardex.length > 0) {
      tbody.innerHTML = "";
      data.kardex.forEach(k => {
        tbody.innerHTML += `
          <tr>
            <td>${k.Apellido}</td>
            <td>${k.Nombre}</td>
            <td>${k.CI}</td>
            <td>${k.Materia}<br><small>(${k.Profesor})</small></td>
            <td>${k.Observacion}</td>
            <td>${k.Fecha}</td>
          </tr>
        `;
      });
    } else {
      tbody.innerHTML = `<tr><td colspan="99">No hay registros</td></tr>`;
    }
  });
}


async function InsertarKardexSwal() {
  const idCurso = document.getElementById("selectCursoKardex")?.value;
  if (!idCurso) {
    Swal.fire("Aviso", "Debes seleccionar un curso primero", "warning");
    return;
  }

const gestion = document.getElementById("selectGestionKardex")?.value;

if (!gestion || gestion === "todas") {
  Swal.fire("Aviso", "Selecciona una gestión válida", "warning");
  return;
}

const estudiantesResp = await fetch("api/mostrar_estudiantes_curso_gestion_kardex", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: `IdCurso=${idCurso}&Gestion=${gestion}`
});

  const estudiantesData = await estudiantesResp.json();
  const estudiantes = estudiantesData.estudiantes || [];

  // 🔹 Cargar materias del curso
  const materiasResp = await fetch("api/mostrar_relaciones", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "IdCurso=" + idCurso
  });
  const materiasData = await materiasResp.json();
  const materias = materiasData.relaciones || [];

  if (estudiantes.length === 0 || materias.length === 0) {
    Swal.fire("Sin datos", "No hay estudiantes o materias en este curso.", "info");
    return;
  }

  const fechaHoy = new Date().toISOString().split("T")[0];

  // 🔹 HTML del Swal con Bootstrap
  let html = `
    <div class="container-fluid">
      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Estudiante</label>
          <select id="swalEstudiante" class="form-select">
            <option value="">Seleccione estudiante</option>
            ${estudiantes.map(e => `<option value="${e.IdInscripcion}" data-ci="${e.CI}">${e.Apellido} ${e.Nombre}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">C.I.</label>
          <input type="text" id="swalCI" class="form-control" readonly>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Materia</label>
          <select id="swalMateria" class="form-select">
            <option value="">Seleccione materia</option>
            ${materias.map(m => `<option value="${m.IdMateria}" data-profesor="${m.IdProfesor}">${m.Materia} (${m.Profesor})</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Detalle</label>
          <textarea id="swalDetalle" class="form-control" placeholder="Escribe el detalle..." rows="3"></textarea>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Fecha</label>
          <input type="date" id="swalFecha" class="form-control" value="${fechaHoy}">
        </div>
      </div>
    </div>
  `;

  // 🔹 Mostrar el Swal
  const { value: confirm } = await Swal.fire({
    title: "Insertar nuevo registro al Kardex",
    html: html,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: "Guardar",
    cancelButtonText: "Cancelar",
    width: '600px', // ancho más amplio
    didOpen: () => {
      const selectEst = document.getElementById("swalEstudiante");
      const inputCI = document.getElementById("swalCI");
      selectEst.addEventListener("change", () => {
        inputCI.value = selectEst.selectedOptions[0]?.dataset.ci || "";
      });
    },
    preConfirm: () => {
      const selEst = document.getElementById("swalEstudiante");
      const selMat = document.getElementById("swalMateria");
      const IdInscripcion = selEst.value;
      const IdMateria = selMat.value;
      const IdProfesor = selMat.selectedOptions[0]?.dataset.profesor;
      const Detalle = document.getElementById("swalDetalle").value.trim();
      const Fecha = document.getElementById("swalFecha").value;

      if (!IdInscripcion || !IdMateria || !Detalle) {
        Swal.showValidationMessage("Completa todos los campos requeridos");
        return false;
      }

      return { IdProfesor, IdInscripcion, IdCurso: idCurso, IdMateria, Fecha, Detalle };
    }
  });

  if (!confirm) return;

  console.log("📦 Datos a enviar:", confirm);

  // 🔹 Enviar datos a la API
  const body = new URLSearchParams(confirm).toString();
  fetch("api/insertar_kardex", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  })
  .then(r => r.json())
  .then(data => {
    if (data.resp) {
      Swal.fire("Éxito", "Registro insertado correctamente", "success");
      const materiaSel = document.getElementById("selectMateriaKardex")?.value;
      if (materiaSel) cargarKardex(idCurso, materiaSel);
    } else {
      Swal.fire("Error", data.msg || "No se pudo insertar el registro", "error");
    }
  })
  .catch(err => {
    console.error("❌ Error insertando kardex:", err);
    Swal.fire("Error", "Error en la solicitud", "error");
  });
}


async function ModificarKardexSwal() {
  const idCurso = document.getElementById("selectCursoKardex")?.value;
  const idMateriaSelect = document.getElementById("selectMateriaKardex");
  const idMateria = idMateriaSelect && idMateriaSelect.value && !isNaN(idMateriaSelect.value) ? idMateriaSelect.value : "";
  const gestion = new Date().getFullYear();

  if (!idCurso) {
    Swal.fire("Aviso", "Debes seleccionar un curso primero", "warning");
    return;
  }

  // 🔹 Cargar registros del Kardex para el curso (y materia si se seleccionó)
  const kardexResp = await fetch("api/mostrar_kardex_estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `IdCurso=${idCurso}` + (idMateria ? `&IdMateria=${idMateria}` : "") + `&gestion=${gestion}`
  });
  const kardexData = await kardexResp.json();
  const registros = kardexData.kardex || [];

  if (registros.length === 0) {
    Swal.fire("Sin datos", "No hay registros de kardex para este curso o materia.", "info");
    return;
  }

  // 🔹 Construir HTML para el Swal
  let html = `
    <div class="container-fluid">
      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Seleccionar Registro (IdKardex - Estudiante - Materia - Fecha)</label>
          <select id="swalKardex" class="form-select">
            <option value="">Seleccione un registro</option>
            ${registros.map(k => `
              <option 
                value="${k.IdKardex}" 
                data-detalle="${k.Observacion || ''}" 
                data-fecha="${k.Fecha || ''}" 
                data-estudiante="${k.Apellido} ${k.Nombre}"
                data-materia="${k.Materia || ''}"
                data-profesor="${k.Profesor || ''}">
                ${k.IdKardex} - ${k.Apellido} ${k.Nombre} - ${k.Materia} - ${k.Fecha}
              </option>
            `).join('')}
          </select>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Estudiante</label>
          <input type="text" id="swalEstudiante" class="form-control" readonly>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-md-6">
          <label class="form-label">Materia</label>
          <input type="text" id="swalMateria" class="form-control" readonly>
        </div>
        <div class="col-md-6">
          <label class="form-label">Profesor</label>
          <input type="text" id="swalProfesor" class="form-control" readonly>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Observación</label>
          <textarea id="swalDetalle" class="form-control" rows="3" placeholder="Escribe la nueva observación..."></textarea>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-12">
          <label class="form-label">Fecha</label>
          <input type="date" id="swalFecha" class="form-control">
        </div>
      </div>
    </div>
  `;

  // 🔹 Mostrar SweetAlert
  const { value: confirm } = await Swal.fire({
    title: "Modificar registro del Kardex",
    html: html,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: "Guardar cambios",
    cancelButtonText: "Cancelar",
    width: '700px',
    didOpen: () => {
      const selectKardex = document.getElementById("swalKardex");
      const inputEst = document.getElementById("swalEstudiante");
      const inputMat = document.getElementById("swalMateria");
      const inputProf = document.getElementById("swalProfesor");
      const inputDetalle = document.getElementById("swalDetalle");
      const inputFecha = document.getElementById("swalFecha");

      selectKardex.addEventListener("change", () => {
        const selected = selectKardex.selectedOptions[0];
        if (!selected) return;
        inputEst.value = selected.dataset.estudiante || "";
        inputMat.value = selected.dataset.materia || "";
        inputProf.value = selected.dataset.profesor || "";
        inputDetalle.value = selected.dataset.detalle || "";
        inputFecha.value = selected.dataset.fecha ? selected.dataset.fecha.split(" ")[0] : "";
      });
    },
    preConfirm: () => {
      const selKardex = document.getElementById("swalKardex");
      const IdKardex = selKardex.value;
      const Detalle = document.getElementById("swalDetalle").value.trim();
      const Fecha = document.getElementById("swalFecha").value;

      if (!IdKardex || !Detalle || !Fecha) {
        Swal.showValidationMessage("Completa todos los campos requeridos");
        return false;
      }

      return { IdKardex, Detalle, Fecha };
    }
  });

  if (!confirm) return;

  // 🔹 Enviar los datos a la API de modificación
  const body = new URLSearchParams(confirm).toString();
  fetch("api/modificar_kardex", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  })
  .then(r => r.json())
  .then(data => {
    if (data.resp) {
      Swal.fire("Éxito", "Registro modificado correctamente", "success");
      // Recargar kardex según selección
      const materiaSel = document.getElementById("selectMateriaKardex")?.value;
      cargarKardex(idCurso, (!isNaN(materiaSel) ? materiaSel : ""));
    } else {
      Swal.fire("Error", data.msg || "No se pudo modificar el registro", "error");
    }
  })
  .catch(err => {
    console.error("❌ Error modificando kardex:", err);
    Swal.fire("Error", "Error en la solicitud", "error");
  });
}




async function  registrosentradasalida()
{

    let tablaregistroentradasalida  = `
<br></br>


          <div class=" mt-4 container-fluid">
  
        <h4 class="mb-4 titu text-center">Asistencia del Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
<div class="d-flex gap-2 flex-nowrap selects-asistencia">



<select id="selectCursoQR" class="select-asistencia form-select select-desactivado">
  <option value="" disabled selected>Curso</option>

</select>

<select id="selectEstudianteQR" class="select-asistencia form-select select-desactivado">
  <option value="" disabled selected>Estudiante</option>

</select>


<select id="selectmesesqr" class="select-asistencia form-select select-desactivado">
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

 <select id="selectGestionesQR" class=" select-asistencia form-select rounded-3 select-desactivado select-responsive">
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
   document.getElementById('contenido-maestro').innerHTML = tablaregistroentradasalida;


cargarcursosqr();
cargargestionesqr();

document.getElementById("selectCursoQR").addEventListener("change", function() {

    let idCurso = this.value;

    if(!idCurso) return;

    cargarestudianteqr(idCurso);

});


document.getElementById("selectEstudianteQR")
.addEventListener("change", () => {

  const mes = parseInt(document.getElementById("selectMesesEstudianteIngresos").value);
  const gestion = parseInt(document.getElementById("selectGestionIngresos").value);

  if(isNaN(mes) || isNaN(gestion)) return;

  generarCalendarioMesEstudianteIngresos(mes);

  actualizarAsistenciaEstudianteSeleccionado();

});



function cargargestionesqr()
{

fetch("api/gestiones_inscripcion", { method: "POST" })
    .then(r => r.json())
    .then(data => {

      let selectGestion = document.getElementById("selectGestionesQR");

      selectGestion.innerHTML = "<option selected disabled>Gestión</option>";

      if (data.resp) {

        data.gestiones.forEach(g => {

          let op = document.createElement("option");

          op.value = g;

          op.textContent = g;

          selectGestion.appendChild(op);

        });

      }

    })
    .catch(err => console.error("Error cargando gestiones:", err));

}


function  cargarcursosqr()
{

fetch("api/cursos_cantidad", { method: "POST" })
    .then(r => r.json())
    .then(data => {
      let selectCurso = document.getElementById("selectCursoQR");
      selectCurso.innerHTML = "<option selected disabled>Curso</option>";
      if (data.resp) {
      data.cursos.forEach(c => {

    let op = document.createElement("option");

    op.value = c.IdCurso;

    op.textContent = `${c.Nombre} (${c.TotalEstudiantes})`;

    selectCurso.appendChild(op);

});
      }
    })
    .catch(err => console.error("Error cargando cursos:", err));

}

function cargarestudianteqr(idCurso)
{

fetch("api/estudiantes_por_curso", {
    method: "POST",
    headers: {
        "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "accion=estudiantes_por_curso&IdCurso=" + idCurso
})
.then(r => r.json())
.then(data => {

    let select = document.getElementById("selectEstudianteQR");

    select.innerHTML = "<option selected disabled>Estudiante</option>";

    if(data.resp){

        data.estudiantes.forEach(e => {

            let op = document.createElement("option");

            op.value = e.IdEst;
            op.textContent = e.Apellido  + " " + e.Nombre ;

            select.appendChild(op);

        });

    }

});
}

}

async function actualizarAsistenciaEstudianteSeleccionado() {

const idEst = document.getElementById("selectEstudianteQR").value;
  const mes = parseInt(document.getElementById("selectMesesEstudianteIngresos").value);
  const gestion = parseInt(document.getElementById("selectGestionIngresos").value);

  if(!idEst  || isNaN(mes) || isNaN(gestion)) return;

  try {

    const params = new URLSearchParams({
      accion: "asistencia_estudiante_secretaria",
      IdEst : idEst,
      mes: mes,
      gestion: gestion
    });

    const res = await fetch("api/asistencia_estudiante_secretaria", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params
    });

    const data = await res.json();

    if(!data.resp) return;

    registrosAsistenciaActual = data.data;

    pintarAsistenciaEnCalendario(data.data);

  } catch(error) {

    console.error("Error cargando asistencia:", error);

  }

}

function generarCalendarioMesEstudianteIngresos(mesSeleccionado) {

  const anio = parseInt(document.getElementById("selectGestionIngresos").value);
  const tbody = document.getElementById("tabla-asistencia-estudiante-ingresos");

  if (isNaN(anio)) return;

  tbody.innerHTML = "";
  estructuraCalendario = [];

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

      estructuraCalendario.push(...semana);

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

    estructuraCalendario.push(...semana);

    renderSemanaSoloFechasIngresos(tbody, semana);

  }

  // 🔥 NUEVO: cargar asistencia del estudiante seleccionado
  const estudiante = document.getElementById("selectEstudianteQR")?.value;

  if(estudiante){
      actualizarAsistenciaEstudianteSeleccionado();
  }

}



async function rankingestudiantes(){

document.body.classList.add("ranking-activo");

/* =========================
   1. ESTRUCTURA BASE
========================= */

function renderBase(){

const html = `

<div class="container-fluid mt-4 sistema-escolar">

<br>
<h2 class="titulo-panel">🎓 Panel Académico General</h2>

<div id="cards-resumen" class="row mb-4"></div>

<!-- FILTROS -->
<div class="row mb-4">

<div class="col-md-3">
<label class="form-label fw-bold ">Gestión</label>
<select class="form-select rounded-3 select-desactivado" id="selectGestionRanking">

</select>
</div>

<div class="col-md-3">
<label class="form-label fw-bold">Curso</label>
<select class="form-select rounded-3 select-desactivado" id="select-tipo">

<option value="cursos" selected>Mejores Cursos</option>
<option value="estudiantes">Mejores Estudiantes</option>

</select>
</div>

</div>

<div id="dashboard-global"></div>

</div>

<style>

body.ranking-activo #contenedor-imagen-s{
display:none !important;
}

body.ranking-activo #contenido-maestro{
width:100%;
flex:0 0 100%;
max-width:100%;
}

.sistema-escolar{
font-family:'Segoe UI',sans-serif;
}

.titulo-panel{
text-align:center;
font-weight:700;
color:#1e3a8a;
margin-bottom:30px;
}

.card-resumen{
background:white;
border-radius:12px;
padding:20px;
box-shadow:0 4px 15px rgba(0,0,0,0.08);
display:flex;
align-items:center;
gap:15px;
}

.icono-card{
font-size:30px;
background:#eef2ff;
padding:15px;
border-radius:10px;
}

.valor-card{
font-size:22px;
font-weight:700;
color:#1e3a8a;
}

.card-panel{
background:white;
border-radius:12px;
padding:20px;
box-shadow:0 4px 18px rgba(0,0,0,0.08);
}

.section-title{
font-size:20px;
font-weight:700;
margin:40px 0 20px;
color:#374151;
border-bottom:2px solid #e5e7eb;
padding-bottom:6px;
}

  .bg-secondary {
  background-color: #d6d6d6 !important;
  color: #555 !important;
      text-align: center;
      writing-mode: vertical-rl;
      transform: rotate(180deg);
}


.vertical-text {
  writing-mode: vertical-rl;  /* Texto de arriba a abajo */
  transform: rotate(180deg);  /* Opcional, para invertir si quieres abajo→arriba */
  text-align: center;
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

        /* Buscador animado */
        .buscador-wrapper {
          display: flex;
          align-items: center;
          position: relative;
          width: 35px;
          transition: width 0.4s ease;
        }
        .buscador-wrapper.abierto {
          width: 200px;
        }
        .buscador-input {
          padding-left: 35px; 
          border: 2px solid #ddd;
          border-radius: 25px;
          font-size: 14px;
          background-color: #fff;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
          opacity: 0;
          width: 100%;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .buscador-wrapper.abierto .buscador-input {
          opacity: 1;
          pointer-events: auto;
        }

      .table-responsive {
  overflow-x: auto;
}

.tabla-notas {
  min-width: 550px; /* ancho mínimo total */

}

.tabla-notas th,
.tabla-notas td {
  min-width: 50px; /* ancho mínimo para cada celda */
}


.icono-ranking{
font-size: 1.2rem;
margin-left: 5px;
}

</style>

`;

document.getElementById("contenido-maestro").innerHTML = html;

cargarGestionesRanking();



document.getElementById("selectGestionRanking").addEventListener("change", () => {
  cargarDashboardRanking();
});
}


/* =========================
   2. OBTENER DATOS
========================= */

async function obtenerDatos(){

try{

const res = await fetch("api/dashboard_academico",{method:"POST"});
const datos = await res.json();

if(!datos.resp){
Swal.fire("Error","No se pudieron cargar estadísticas","error");
return null;
}

return datos;

}catch{

Swal.fire("Error","Error de conexión","error");
return null;

}

}




/* =========================
   3. CARDS SUPERIORES
========================= */


function renderCards(datos){

const contenedor = document.getElementById("cards-resumen");

/* TOTAL ESTUDIANTES */
const totalEstudiantes = datos.totales?.total_estudiantes ?? 0;

/* PROMEDIO GENERAL */
const listaPromedios = datos.top_estudiantes_promedio ?? [];

let promedioGeneral = 0;

if(listaPromedios.length > 0){

promedioGeneral = (
listaPromedios.reduce((a,b)=>a + parseFloat(b.promedio),0)
/ listaPromedios.length
).toFixed(2);

}

/* KARDEX (si existe) */
const totalKardex = datos.top_estudiantes_kardex
? datos.top_estudiantes_kardex.reduce((a,b)=>a+b.registros,0)
: 0;

contenedor.innerHTML = `

<div class="col-md-4">
<div class="card-resumen">
<div class="icono-card">👨‍🎓</div>
<div>
<div>Total Estudiantes Evaluados</div>
<div class="valor-card">${totalEstudiantes}</div>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card-resumen">
<div class="icono-card">📊</div>
<div>
<div>Promedio Académico General</div>
<div class="valor-card">${promedioGeneral}</div>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card-resumen">
<div class="icono-card">⚠️</div>
<div>
<div>Registros de Kardex</div>
<div class="valor-card">${totalKardex}</div>
</div>
</div>
</div>

`;

}


async function cargarDashboardRanking(){

  const gestion = document.getElementById("selectGestionRanking").value;

  try{

    const form = new FormData();
    form.append("Gestion", gestion);

    const res = await fetch("api/dashboard_academico",{
      method:"POST",
      body:form
    });

    const datos = await res.json();

    if(!datos.resp){
      Swal.fire("Error","No se pudo cargar el dashboard","error");
      return;
    }

    /* RENDERIZAR TODO */
    renderCards(datos);

    const dash = document.getElementById("dashboard-global");
    dash.innerHTML = seccionCursos(datos);



if(datos.totales){

const prom = document.getElementById("txtPromedioColegio");
const est = document.getElementById("txtEstudiantesColegio");

if(prom) prom.textContent = datos.totales.promedio_colegio ?? "-";
if(est) est.textContent = datos.totales.total_estudiantes_colegio ?? "-";

}

if(datos.asistencias_totales_colegio){

const asi = document.getElementById("txtAsistenciaColegio");

if(asi) asi.textContent = datos.asistencias_totales_colegio.total_asistencia ?? "-";

}

    iniciarGraficos(datos, datos.promedio_trimestre);
    cargarTablaCursos(datos.promedio_trimestre);
    //cargarMejoresEstudiantes(datos.mejor_estudiante_curso);
    //cargarCursosKardex(datos.kardex_cursos);

cargarAsistenciasCursos(datos.asistencias_cursos);

cargarEstudiantesCursos(datos.estudiantes_curso);

  }catch(err){

    console.error(err);
    Swal.fire("Error","Error al cargar dashboard","error");

  }

}

/* =========================
   4. GENERAR COLORES
========================= */

function colores(n){

const arr=[];

for(let i=0;i<n;i++){

const hue=Math.floor((360/n)*i);
arr.push(`hsl(${hue},65%,55%)`);

}

return arr;

}


function generarColoresCursos(cursos){

const mapa = {};
const total = cursos.length;

cursos.forEach((curso,i)=>{

const hue = Math.floor((360/total)*i);
mapa[curso] = `hsl(${hue},65%,55%)`;

});

return mapa;

}


function prepararDatasetsCursos(datos){

const cursos = {};

datos.forEach(d=>{

if(!cursos[d.curso]){
cursos[d.curso] = [0,0,0];
}

cursos[d.curso][d.trimestre-1] = d.promedio;

});

const coloresLineas = colores(Object.keys(cursos).length);

let i=0;

return Object.keys(cursos).map(curso=>{

return{
label:curso,
data:cursos[curso],
borderColor:coloresLineas[i++],
tension:0.4
}

});

}

/* =========================
   5. SECCION ANALISIS CURSOS
========================= */

function seccionCursos(datos){

return `

<div class="section-title">📊 Análisis Académico por Curso</div>

<div class="row g-4">

<div class="col-lg-4">

<div class="card-panel">

<h5 class="text-center mb-3">🏆 Mejores Cursos (Promedio)</h5>

<canvas id="grafCursosPie"></canvas>

</div>

</div>

<div class="col-lg-8">

<div class="card-panel">

<h5 class="text-center mb-3">📈 Evolución de Notas (Top 5 Cursos)</h5>

<canvas id="grafCursosLinea"></canvas>

</div>

</div>

</div>
<div class="row g-4">

<div class="section-title">📋 Análisis de Cursos</div>

<!-- FILA 1 -->


<!-- PROMEDIOS -->
<div class="col-lg-4">
<div class="card-panel">

<h5 class="text-center mb-1">🏆 Ranking de Cursos (Promedio)</h5>

<div class="text-center text-muted mb-2">
Promedio general del colegio: 
<b id="txtPromedioColegio"></b>

</div>

<canvas id="grafRankingCursos"></canvas>

</div>
</div>

<!-- ASISTENCIAS -->
<div class="col-lg-4">
<div class="card-panel">

<h5 class="text-center mb-1">✅ Asistencias por Curso</h5>

<div class="text-center text-muted mb-2">
Asistencias totales del colegio: 
<b id="txtAsistenciaColegio"></b>
</div>

<canvas id="grafAsistenciaCursos"></canvas>

</div>
</div>

<!-- ESTUDIANTES -->
<div class="col-lg-4">
<div class="card-panel">

<h5 class="text-center mb-1">👨‍🎓 Cantidad de Estudiantes por Curso</h5>

<div class="text-center text-muted mb-2">
Total estudiantes inscritos en la gestión: 
<b id="txtEstudiantesColegio"></b>
</div>

<canvas id="grafEstudiantesCursos"></canvas>

</div>
</div>

</div>


<!-- FILA 2 (GRAFICOS TORTA) -->

<div class="row g-4 mt-1">

<!-- PIE PROMEDIO -->
<div class="col-lg-4">
<div class="card-panel">

<h5 class="text-center mb-3">📊 Distribución de Promedios</h5>
<canvas id="grafPiePromedios"></canvas>

</div>
</div>

<!-- PIE ASISTENCIAS -->
<div class="col-lg-4">
<div class="card-panel">

<h5 class="text-center mb-3">📊 Detalle de Asistencias</h5>
<canvas id="grafPieAsistencias"></canvas>

</div>
</div>

<!-- PIE ESTUDIANTES -->
<div class="col-lg-4">
<div class="card-panel">

<h5 class="text-center mb-3">📊 Distribución de Estudiantes</h5>
<canvas id="grafPieEstudiantes"></canvas>

</div>
</div>

</div>
`;

}


/* =========================
   6. GRAFICOS
========================= */

/* =========================
   6. GRAFICOS
========================= */


let datosAsistenciaCursos = [];
let graficoTorta = null;





function cargarAsistenciasCursos(datos){

datosAsistenciaCursos = datos;

const labels = datos.map(d => d.curso);
const valores = datos.map(d => d.total_asistencia);

/* GENERAR COLORES */
const coloresCursos = generarColoresCursos(labels);
const colores = labels.map(c => coloresCursos[c]);

const canvas = document.getElementById("grafAsistenciaCursos");
if(!canvas) return;

const ctx = canvas.getContext("2d");

new Chart(ctx,{

type:'bar',

data:{
labels:labels,
datasets:[{
label:'Asistencias',
data:valores,
backgroundColor:colores,
borderRadius:6
}]
},

options:{

indexAxis:'y', // 🔥 barras horizontales

responsive:true,

plugins:{
legend:{display:false}
},

onClick:function(evt, elements){

if(elements.length > 0){

const index = elements[0].index;
const cursoSeleccionado = datos[index];

mostrarDetalleTorta(cursoSeleccionado);

}

},

scales:{

x:{
beginAtZero:true
},

y:{
ticks:{
font:{
size:12
}
}
}

}

}

});

/* 🔥 mostrar primer curso automáticamente */
if(datos.length > 0){
mostrarDetalleTorta(datos[0]);
}

}



function cargarEstudiantesCursos(datos){

const labels = datos.map(d => d.curso);
const valores = datos.map(d => d.total_estudiantes);

/* GENERAR COLORES */
const coloresCursos = generarColoresCursos(labels);
const colores = labels.map(c => coloresCursos[c]);

const canvas = document.getElementById("grafEstudiantesCursos");
if(!canvas) return;

const ctx = canvas.getContext("2d");

new Chart(ctx,{

type:'bar',

data:{
labels:labels,
datasets:[{
label:'Estudiantes',
data:valores,
backgroundColor:colores,
borderRadius:6
}]
},

options:{

indexAxis:'y', // 🔥 barras horizontales

responsive:true,

plugins:{
legend:{display:false}
},

scales:{

x:{
beginAtZero:true
},

y:{
ticks:{
font:{
size:12
}
}
}

}

}

});

}

function mostrarDetalleTorta(curso){

const canvas = document.getElementById("grafPieAsistencias");
if(!canvas) return;

const ctx = canvas.getContext("2d");

const data = [
curso.presentes,
curso.licencias,
curso.faltas,
curso.atrasos
];

const labels = [
'Presentes',
'Licencias',
'Faltas',
'Atrasos'
];

if(graficoTorta){
graficoTorta.destroy();
}

graficoTorta = new Chart(ctx,{

type:'pie',

data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:[
'#4caf50',
'#2196f3',
'#f44336',
'#ff9800'
]
}]
},

options:{
plugins:{
title:{
display:true,
text:"Detalle de Asistencia - " + curso.curso
}
}
}

});

}





async function iniciarGraficos(datos, datosTrimestre){

/* OBTENER CURSOS */
const cursosLista = datos.top_cursos_promedio.map(c=>c.curso);

/* GENERAR COLORES CONSISTENTES */
const coloresCursos = generarColoresCursos(cursosLista);


/* =========================
   GRAFICO TORTA
========================= */

const canvasPie = document.getElementById("grafCursosPie");
if(!canvasPie) return;

const ctxPie = canvasPie.getContext("2d");

new Chart(ctxPie,{
type:"pie",

data:{
labels: cursosLista,

datasets:[{
data: datos.top_cursos_promedio.map(c=>c.promedio),
backgroundColor: cursosLista.map(c=>coloresCursos[c])
}]

},

options:{
responsive:true,
plugins:{
legend:{position:"bottom"}
}
}

});


/* =========================
   GRAFICO LINEA
========================= */



if(!datosTrimestre) return;

const cursos = {};

datosTrimestre.forEach(d=>{

if(!cursos[d.curso]){
cursos[d.curso] = [0,0,0,0];
}

cursos[d.curso][d.trimestre-1] = d.promedio;

});


const datasets = Object.keys(cursos).map(curso=>({

label:curso,
data:cursos[curso],
borderColor:coloresCursos[curso],
backgroundColor:coloresCursos[curso],
tension:0.4,
fill:false,
pointRadius:6,
pointHoverRadius:8

}));

const canvasLinea = document.getElementById("grafCursosLinea");
if(!canvasLinea) return;

const ctxLinea = canvasLinea.getContext("2d");

new Chart(ctxLinea,{

type:"line",

data:{
labels:[
"1er Trimestre",
"2do Trimestre",
"3er Trimestre",
"Promedio Final"
],
datasets:datasets
},

options:{
responsive:true,
plugins:{legend:{position:"bottom"}},
scales:{y:{beginAtZero:true,max:100}}
}

});

}
/* =========================
   EJECUCIÓN
========================= */

renderBase();

const datos = await obtenerDatos();
if(!datos) return;

renderCards(datos);

const dash = document.getElementById("dashboard-global");

dash.innerHTML = seccionCursos(datos);

/* INSERTAR TOTALES */

if(datos.totales){

document.getElementById("txtPromedioColegio").textContent =
datos.totales.promedio_colegio ?? "-";

document.getElementById("txtEstudiantesColegio").textContent =
datos.totales.total_estudiantes_colegio ?? "-";

console.log(datos.totales.promedio_colegio);

}

if(datos.asistencias_totales_colegio){

document.getElementById("txtAsistenciaColegio").textContent =
datos.asistencias_totales_colegio.total_asistencia ?? "-";

}

/* DATOS YA VIENEN EN LA API */

const datosTrimestre = datos.promedio_trimestre;

iniciarGraficos(datos, datosTrimestre);
cargarTablaCursos(datosTrimestre);
//cargarMejoresEstudiantes(datos.mejor_estudiante_curso);
//cargarCursosKardex(datos.kardex_cursos);
cargarAsistenciasCursos(datos.asistencias_cursos);
cargarEstudiantesCursos(datos.estudiantes_curso);

}


function cargarTablaCursos(datosTrimestre){

if(!datosTrimestre) return;

const cursos = {};

datosTrimestre.forEach(d=>{

if(!cursos[d.curso]){
cursos[d.curso] = [0,0,0,0];
}

cursos[d.curso][d.trimestre-1] = parseFloat(d.promedio);

});

/* ORDENAR POR PROMEDIO FINAL */
const cursosOrdenados = Object.entries(cursos).sort((a,b)=>{

const finalA = a[1][3] ?? 0;
const finalB = b[1][3] ?? 0;

return finalB - finalA;

});

/* DATOS PARA EL GRAFICO */

const labels = cursosOrdenados.map(c => c[0]);
const promedios = cursosOrdenados.map(c => c[1][3] ?? 0);

/* GENERAR COLORES */

const coloresCursos = labels.map((_,i)=>{
const hue = Math.floor((360/labels.length)*i);
return `hsl(${hue},65%,55%)`;
});

/* CREAR GRAFICO */

const canvas = document.getElementById("grafRankingCursos");
if(!canvas) return;

const ctx = canvas.getContext("2d");

new Chart(ctx,{
type:"bar",

data:{
labels: labels,
datasets:[{
label:"Promedio Final",
data: promedios,
backgroundColor: coloresCursos,
borderRadius:6
}]
},

options:{
indexAxis:'y',
responsive:true,

plugins:{
legend:{display:false},
tooltip:{
callbacks:{
label: ctx => `Promedio: ${ctx.raw}`
}
}
},

scales:{
x:{
beginAtZero:true,
max:100
}
}

}

});

}



function cargarCursosKardexGrafico(datos){

if(!datos) return;

/* ORDENAR */
const cursosOrdenados = datos.sort((a,b)=> a.total_registros - b.total_registros);

const labels = cursosOrdenados.map(c => c.curso);
const valores = cursosOrdenados.map(c => c.total_registros);

new Chart(grafKardexCursos,{

type:"bar",

data:{
labels: labels,
datasets:[{
label:"Registros Kardex",
data: valores,
borderRadius:6
}]
},

options:{
responsive:true,
plugins:{
legend:{display:false}
},
scales:{
y:{beginAtZero:true}
}
}

});

}

 function cargarMejoresEstudiantes(datos){

let html="";

datos.forEach(e=>{

html+=`
<tr>

<td>${e.estudiante}</td>
<td>${e.curso}</td>

<td>${e.t1 ?? 0}</td>
<td>${e.t2 ?? 0}</td>
<td>${e.t3 ?? 0}</td>

<td><b>${e.promedio}</b></td>

</tr>
`;

});

document.getElementById("tablaMejoresEstudiantes").innerHTML = html;

}



async function cargarGestionesRanking() {
  try {

    const res = await fetch("api/gestiones", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestionRanking");
    const gestionActual = new Date().getFullYear();

    select.innerHTML = `<option value="todos">Todas</option>`;

    if (data.resp) {

      data.gestiones.forEach(g => {

        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;

        if (parseInt(g) === gestionActual) {
          option.selected = true;
        }

        select.appendChild(option);

      });

    }

    /* 🔥 CARGAR DASHBOARD AUTOMÁTICAMENTE */
    select.dispatchEvent(new Event("change"));

  } catch (err) {
    console.error("Error al cargar gestiones:", err);
  }
}




window.cargarsecretaria = cargarsecretaria;
