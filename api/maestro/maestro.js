
function cargarmaestro(){
let TK=`
   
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
            <a class="text-dark w-100 mb-2 nav-link" onclick="notasmaestro()">
                <img src="api/res/notas.png" alt="Notas">
                <span>Notas</span>
            </a>
          </li>

          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" onclick="asistenciamaestro()">
                <img src="api/res/asistencia.png" alt="Asistencia">
                <span>Asistencia</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="kardexmaestro()">
               <img src="api/res/kardex.png" alt="Kardex">
               <span>Kardex</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="comunicadosmaestro()">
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
  <span id="materia"></span>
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
      <img id="fotoPerfil" src="api/res/perfilprofe1.jpg" alt="Foto de perfil" class="shadow perfil-img mb-3" >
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
          <h6 class="text-muted"><i class="bi bi-calendar-check"></i> Materia dictada:</h6>
          <h5 id="materia1">Cargando...</h5>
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
         <h6 class="text-muted"><i class="bi bi-journal-text"></i> Cursos:</h6>

<div id="cursos" class="materias-grid">
  <div class="list-group-item">Cargando materias...</div>
</div>


        </div>
      </div>
    </div>



<button class="btn btn-info" onclick="generarCredencialEstudiante()">Generar Credencial</button>

  </div>
</div>
<br></br>

    <!-- Columna derecha: Imagen -->
    <div class="col-lg-4 d-flex align-items-center justify-content-center imagen-s">
      <img src="api/res/maestro1.png" class="img-fluid rounded " alt="Imagen Estudiante" style="max-height: 500px;">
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
           onclick="notasmaestro(); bootstrap.Offcanvas.getInstance(menuMovil).hide();" href="#" data-bs-dismiss="offcanvas"
>
          <i class="bi bi-journal-text"></i>
          <span>Notas</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="asistenciamaestro(); bootstrap.Offcanvas.getInstance(menuMovil).hide();" data-bs-dismiss="offcanvas">
          <i class="bi bi-calendar-check-fill"></i>
          <span>Asistencia</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="kardexmaestro();" data-bs-dismiss="offcanvas">
          <i class="bi bi-archive-fill"></i>
          <span>Kardex</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2"
           onclick="comunicadosmaestro()" data-bs-dismiss="offcanvas">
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


let userCargo = localStorage.getItem('user_cargo');
let userCI = localStorage.getItem('user_ci');
let idProfesor = localStorage.getItem('IdProfesor');

// 🔐 Seguridad
if (!idProfesor || !userCI || userCargo !== 'Maestro') {
    window.location.href = "login.html";
}


document.getElementById('C1').innerHTML = TK;

document.getElementById('cargo').innerText = userCargo;
document.getElementById('ci').innerText = userCI;


obtenerDatosProfesor();

function obtenerDatosProfesor() {
    fetch('api/mostrar_profesor_unico', {
        method: 'POST',
       credentials: 'include',
        
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        if (!data.resp) {
            console.error(data.msg);
            return;
        }

        let profesor = data.profesor;

        // 🔹 Datos personales
        document.getElementById('nombre1').innerText = profesor.Nombre;
        document.getElementById('apellidos').innerText = profesor.Apellido;
        document.getElementById('nombrescompletos').innerText =
            profesor.Nombre + ' ' + profesor.Apellido;

        document.getElementById('correo').innerText = profesor.Correo;
        document.getElementById('genero').innerText = profesor.Genero;
        document.getElementById('celular').innerText = profesor.Celular ?? 'No disponible';
        document.getElementById('celfam').innerText = profesor.Celfam ?? 'No disponible';
        document.getElementById('direccion').innerText = profesor.Direccion ?? 'No disponible';

        document.getElementById('fechn').innerText = profesor.Fech_Nac;
        document.getElementById('fechr').innerText = profesor.Fech_Reg;

        document.getElementById('primernombre').innerText = profesor.Nombre;

        // 🔹 Si luego cargas materias del profesor
        // cargarMateriasProfesor(idProfesor);

    })
    .catch(err => {
        console.error("Error al obtener datos del profesor:", err);
    });
}


obtenerMateriaProfesor();

function obtenerMateriaProfesor() {
    fetch('api/materia_profesor', {
        method: 'POST',
       credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        if (!data.resp) {
            document.getElementById('materia').innerText  = 'No asignada';
            document.getElementById('materia1').innerText = 'No asignada';
            return;
        }

        document.getElementById('materia').innerText  = data.materia;
        document.getElementById('materia1').innerText = data.materia;

    })
    .catch(err => console.error("Error materia:", err));
}
obtenerCursosProfesor();

function obtenerCursosProfesor() {
    fetch('api/cursos_maestro', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {
        let contCursos = document.getElementById('cursos');
        contCursos.innerHTML = ''; // limpiar

        if (!data.resp) {
            contCursos.innerHTML = `
                <div class="list-group-item text-muted">
                    No asignado
                </div>`;
            return;
        }

        data.cursos.forEach(curso => {
            const item = document.createElement('div');
            item.className = 'list-group-item';
            item.textContent = curso.Nombre; // ✅ accedemos al nombre
            contCursos.appendChild(item);
        });
    })
    .catch(err => {
        console.error("Error cursos:", err);
        document.getElementById('cursos').innerHTML = `
            <div class="list-group-item text-danger">
                Error al cargar cursos
            </div>`;
    });
}




}




// Nueva función para mostrar la tabla de notas
function notasmaestro() {
    let contenido = `
      <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Notas de los Estudiantes</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
  <div class="d-flex gap-2 flex-wrap">


<select id="selectCursoMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Curso</option>
</select>

<select id="selectMateriaMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Materia</option>
</select>

<select id="selectGestionNotasMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Gestion</option>
</select>

   <input type="text" id="selectBusquedaNotas" class="form-control rounded-3 select-desactivado" 
placeholder="Buscar estudiante, CI o curso..." style="width:200px;">

<select id="selectFiltroNotas" class="form-select select-desactivado   rounded-3  " style="width  :150px;">
    <option value="todos">📋 Mostrar todos</option>
    <option value="riesgo">⚠️ En riesgo de aplazo</option>
    <option value="ok">✅ Rendimiento satisfactorio</option>
</select>

<select id="ordenEstudiantes" class="form-select select-desactivado rounded-3 " style="width:150px;">
  <option value="apellido_asc">Apellido A - Z</option>
  <option value="apellido_desc">Apellido Z - A</option>
  <option value="nombre_asc">Nombre A - Z</option>
  <option value="nombre_desc">Nombre Z - A</option>
</select>


  </div>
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
    <select id="selectPeriodoNotasMaestro" class="form-select rounded-start-3 select-desactivado" style="width:180px;">
      <option value="1">Primer Trimestre</option>
      <option value="2">Segundo Trimestre</option>
      <option value="3">Tercer Trimestre</option>
    </select>
    <button class="btn btn-info text-white btn-animado rounded-end-3 d-flex align-items-center gap-2" 
            onclick="insertarNotasTablaSwalMaestro()">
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

// ============================
// DATOS DEL MAESTRO LOGUEADO
// ============================
let userCargo = localStorage.getItem('user_cargo');
let userCI = localStorage.getItem('user_ci');
let idProfesor = localStorage.getItem('IdProfesor');

// ============================
// 🔹 Traer periodos por gestión
// ============================
function cargarPeriodos(gestion) {
    return fetch("api/periodos", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "gestion=" + gestion
    })
    .then(r => r.json())
    .then(data => data.periodos || []);
}

// ============================
// 🔹 Cargar estudiantes y notas (SOLO DEL MAESTRO)
// ============================
window.cargarEstudiantesNotasMaestro = async function (idCurso, idMateria) {
    try {

        // ⛔ Seguridad básica
        if (!idProfesor) {
            console.warn("Profesor no identificado");
            return;
        }

        // 🔹 Gestión seleccionada
        const selectGestion = document.getElementById("selectGestionNotasMaestro");
        const gestion = selectGestion?.value || new Date().getFullYear();

        // 🔹 Orden seleccionado
        const selectOrden = document.getElementById("ordenEstudiantes");
        const orden = selectOrden?.value || "apellido_asc";

        console.table({
            idCurso,
            idMateria,
            idProfesor,
            gestion,
            orden
        });

        // 🔹 Periodos
        const periodos = await cargarPeriodos(gestion);

        const periodosFiltrados = periodos.filter(p =>
            parseInt(p.Gestion) === parseInt(gestion) &&
            p.Tipo === "Trimestre"
        );

        // ============================
        // CABECERA DINÁMICA
        // ============================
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

        // ============================
        // PETICIÓN SOLO DEL MAESTRO
        // ============================
        const body =
            `accion=mostrar_estudiantes_notas_maestro` +
            `&IdCurso=${idCurso}` +
            `&IdMateria=${idMateria}` +
            `&IdProfesor=${idProfesor}` +
            `&gestion=${gestion}` +
            `&orden=${orden}`; // 👈 NUEVO

        const res = await fetch("api/mostrar_estudiantes_notas_maestro", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body
        });

        const data = await res.json();

        let tbody = document.getElementById("tabla-estudiantes-body");
        tbody.innerHTML = "";

        if (data.resp && data.estudiantes?.length > 0) {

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

                // 🔹 Promedio
                let estiloProm =
                    (est.PromedioFinal !== "-" && est.PromedioFinal < 51)
                        ? "color:red;font-weight:bold;"
                        : "";

                fila.innerHTML += `
                    <td style="font-size:1.1rem; ${estiloProm}">
                        ${est.PromedioFinal ?? "-"}
                    </td>`;

                tbody.appendChild(fila);
            });

            filtrarNotasPorRendimiento?.();
            buscarNotasEstudiantes?.();

        } else {
            tbody.innerHTML =
                `<tr><td colspan="99">No hay estudiantes inscritos en este curso y gestión ⚠️</td></tr>`;
        }

    } catch (error) {
        console.error("Error en módulo maestro:", error);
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


// ============================
// Cargar cursos al iniciar
// ============================
function cargarCursosMaestro() {

    if (!idProfesor || !userCI) {
        console.warn("Datos del maestro no encontrados");
        return;
    }

    fetch("api/cursos_maestro", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        const selectCurso = document.getElementById("selectCursoMaestro");
        selectCurso.innerHTML = `<option selected disabled>Curso</option>`;

        if (!data.resp || data.cursos.length === 0) {
            const op = document.createElement("option");
            op.disabled = true;
            op.textContent = "No asignado";
            selectCurso.appendChild(op);
            return;
        }

      data.cursos.forEach(curso => {
    const option = document.createElement("option");
    option.value = curso.IdCurso;     // ✅ IdCurso real
    option.textContent = curso.Nombre; // texto visible
    selectCurso.appendChild(option);
});


    })
    .catch(err => {
        console.error("Error cargando cursos del maestro:", err);
        document.getElementById("selectCurso").innerHTML = `
            <option disabled>Error al cargar cursos</option>
        `;
    });
}


// ============================
// Cargar materias al seleccionar curso
// ============================
function cargarMateriaMaestro() {

    if (!idProfesor || !userCI) return;

    fetch("api/materia_profesor_select", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        const selectMateria = document.getElementById("selectMateriaMaestro");
        selectMateria.innerHTML = "";
        selectMateria.disabled = true;

        if (!data.resp) {
            const op = document.createElement("option");
            op.textContent = "Materia no asignada";
            selectMateria.appendChild(op);
            return;
        }

        const op = document.createElement("option");
        op.value = data.materia.IdMateria;           // ✅ value real
        op.textContent = data.materia.Descripcion;  // ✅ texto visible
        op.selected = true;

        selectMateria.appendChild(op);
    })
    .catch(err => {
        console.error("Error cargando materia:", err);
    });
}



// ============================
// Eventos de cambio en selects
// ============================
document.addEventListener("change", (e) => {
  if (e.target.id === "selectCursoMaestro") {
      let idCurso = document.getElementById("selectCursoMaestro").value;
    let idMateria = document.getElementById("selectMateriaMaestro").value; // vacio si no hay seleccion

    cargarEstudiantesNotasMaestro(idCurso, idMateria);

  }

  if (e.target.id === "selectMateriaMaestro") {
    let idCurso = document.getElementById("selectCursoMaestro").value;
    let idMateria = e.target.value || ''; // vacio si no hay seleccion
    cargarEstudiantesNotasMaestro(idCurso, idMateria);
  }



});

document.addEventListener("change", (e) => {
  if (e.target && e.target.id === "ordenEstudiantes") {
    const idCurso = document.getElementById("selectCursoMaestro").value;
    const idMateria = document.getElementById("selectMateriaMaestro").value;

    if (idCurso && idMateria) {
      cargarEstudiantesNotasMaestro(idCurso, idMateria);
    }
  }
});

// ============================
// Cargar estudiantes para el buscador
// ============================




// ============================
// Inicializar
// ============================
cargarGestionesNotasMaestro();
cargarCursosMaestro ();
cargarMateriaMaestro();
}

//GENERAR PDF NOTAS
function imprimirNotasPDF() {
  generarPDFDesdeTabla("tabla-estudiantes-body", "Listado de Inscripciones de los Estudiantes", "inscripciones.pdf", {
    "Gestión": document.getElementById("selectGestion")?.value || "No especificada",
    "Curso": document.getElementById("selectCurso")?.value || "Todos los cursos",
    "Filtro": document.getElementById("selectFiltro")?.value || "Todos inscritos y no inscritos"
  });
}


async function cargarGestionesNotasMaestro() {
  try {
    const res = await fetch("api/gestiones", { method: "POST" });
    const data = await res.json();

    const select = document.getElementById("selectGestionNotasMaestro");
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


async function ordenarEstudiantes(estudiantes, tipo) {
    return estudiantes.sort((a, b) => {
        switch (tipo) {
            case "apellido_asc":
                return a.Apellido.localeCompare(b.Apellido);
            case "apellido_desc":
                return b.Apellido.localeCompare(a.Apellido);

            case "nombre_asc":
                return a.Nombre.localeCompare(b.Nombre);
            case "nombre_desc":
                return b.Nombre.localeCompare(a.Nombre);

            case "ci_asc":
                return Number(a.CI) - Number(b.CI);
            case "ci_desc":
                return Number(b.CI) - Number(a.CI);

            default:
                return a.Apellido.localeCompare(b.Apellido);
        }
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


async function insertarNotasTablaSwalMaestro() {

let idProfesor = localStorage.getItem('IdProfesor');
        
    const selectMateria = document.getElementById("selectMateriaMaestro");
    const selectCurso   = document.getElementById("selectCursoMaestro");
    const selectPeriodo = document.getElementById("selectPeriodoNotasMaestro"); // 👈 asegúrate que exista
    const selectGestion = document.getElementById("selectGestionNotasMaestro");

    const idMateria  = selectMateria?.value;
    const idCurso    = selectCurso?.value;
    const idPeriodo  = parseInt(selectPeriodo?.value);
    const gestion    = selectGestion?.value || new Date().getFullYear();

    if (!idCurso || !idMateria) {
        Swal.fire("Error", "Debes seleccionar curso y materia", "error");
        return;
    }

    if (!idPeriodo || isNaN(idPeriodo)) {
        Swal.fire("Error", "Debes seleccionar un trimestre válido", "error");
        return;
    }

    // ============================
    // TABLA ORIGINAL (MAESTRO)
    // ============================
    let tablaOriginal = document.querySelector("#tabla-estudiantes-body")?.closest("table");
    if (!tablaOriginal) {
        Swal.fire("Error", "No se encontró la tabla de estudiantes", "error");
        return;
    }

    // Clonar tabla
    let tablaClone = tablaOriginal.cloneNode(true);
    tablaClone.classList.remove("tabla-notas");

    // ============================
    // IDENTIFICAR COLUMNA TRIMESTRE
    // ============================
    let ths = tablaClone.querySelectorAll("thead th");
    let colIndex = Array.from(ths).findIndex(th =>
        th.innerText.includes(`Trimestre ${idPeriodo}`)
    );

    if (colIndex === -1) {
        Swal.fire("Error", `No se encontró la columna Trimestre ${idPeriodo}`, "error");
        return;
    }

    // ============================
    // OCULTAR COLUMNAS
    // ============================
    ths.forEach((th, idx) => {
        if (![0,1,2,3,colIndex].includes(idx)) {
            th.style.display = "none";
        }
    });

    let filas = tablaClone.querySelectorAll("tbody tr");
    filas.forEach(fila => {
        let celdas = fila.querySelectorAll("td");

        celdas.forEach((td, idx) => {
            if (idx === colIndex) {
                let valor = td.innerText.trim();
                td.innerHTML = `
                    <input 
                        type="number" 
                        min="0" 
                        max="100"
                        value="${valor === '-' ? '' : valor}"
                        style="width:70px; text-align:center;"
                    />
                `;
            } else if (![0,1,2,3,colIndex].includes(idx)) {
                td.style.display = "none";
            }
        });
    });

    // ============================
    // SWEETALERT
    // ============================
    Swal.fire({
        title: `Registrar Notas - Trimestre ${idPeriodo}`,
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
        width: "85%",
        showCancelButton: true,
        confirmButtonText: "Guardar",
        cancelButtonText: "Cancelar",

        didOpen: () => {
            const popup = Swal.getPopup();

            // 🔍 Buscador
            popup.querySelector("#buscarNotasSwal")
                .addEventListener("input", () => {
                    const filtro = popup.querySelector("#buscarNotasSwal").value.toLowerCase();
                    popup.querySelectorAll("tbody tr").forEach(fila => {
                        const texto = fila.innerText.toLowerCase();
                        fila.style.display = texto.includes(filtro) ? "" : "none";
                    });
                });

            // ✏️ Marcar filas modificadas
            popup.querySelectorAll("tbody input[type='number']")
                .forEach(input => {
                    input.addEventListener("input", () => {
                        input.closest("tr").classList.add("fila-modificada");
                    });
                });
        },

        preConfirm: () => {
            let datos = [];
            let filasSwal = Swal.getPopup().querySelectorAll("tbody tr");

            filasSwal.forEach(fila => {
                let idEst = fila.dataset.idest;
                let input = fila.querySelectorAll("td")[colIndex]
                                ?.querySelector("input");

                if (idEst && input && input.value !== "") {
                    datos.push({
                        IdEst: idEst,
                        Nota: Math.round(Number(input.value))
                    });
                }
            });

            if (datos.length === 0) {
                Swal.showValidationMessage("No hay notas válidas para guardar");
            }

            return datos;
        }

    }).then(result => {

        if (!result.isConfirmed) return;

        const notas = result.value;
        if (!notas || !notas.length) return;

        // ============================
        // ENVÍO A API
        // ============================
        fetch("api/insertar_varias_notas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                accion: "insertar_varias_notas",
                IdMateria: idMateria,
                IdPeriodo: idPeriodo,
                Gestion: gestion,
                IdProfesor: idProfesor, // 🔐 seguridad
                notas
            })
        })
        .then(r => r.json())
        .then(data => {
            if (data.resp) {
                Swal.fire("Éxito", data.msg, "success");
                cargarEstudiantesNotasMaestro(idCurso, idMateria);
            } else {
                Swal.fire("Error", data.msg || "No se pudieron guardar las notas", "error");
            }
        })
        .catch(err => {
            console.error(err);
            Swal.fire("Error", "Error al guardar notas", "error");
        });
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


// Nueva función para mostrar la tabla de notas
function asistenciamaestro() {
    let tablaAsistencia = `
       <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Asistencia del Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
  <div class="d-flex gap-2 flex-wrap">


<select id="selectCursoAsistenciaMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Curso</option>
</select>

<select id="selectMateriaAsistenciaMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Materia</option>
</select>



  
    <input type="text" id="selectBusquedaAsistencia" class="form-control rounded-3 select-desactivado" 
placeholder="Buscar estudiante, CI o curso..." style="width:200px;"   onkeyup="buscarEstudiantesAsistencia()">

<select id="selectMesesMaestro" class="form-select select-desactivado" onchange="actualizarSemanasMaestro(); actualizarCabeceraMaestro()" style="width:150px;">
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

<select id="selectSemanasMaestro" class="form-select select-desactivado" onchange="actualizarCabeceraMaestro()" style="width:150px;">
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
        onclick="InsertarAsistenciaSwalMaestro(document.getElementById('selectFecha').value)">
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
  

let userCargo = localStorage.getItem('user_cargo');
let userCI = localStorage.getItem('user_ci');
let idProfesor = localStorage.getItem('IdProfesor');


// ============================
// Cargar cursos al iniciar
// ============================
function cargarCursosAsistenciaMaestro() {

    if (!idProfesor || !userCI) {
        console.warn("Datos del maestro no encontrados");
        return;
    }

    fetch("api/cursos_maestro", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        const selectCurso = document.getElementById("selectCursoAsistenciaMaestro");
        selectCurso.innerHTML = `<option selected disabled>Curso</option>`;

        if (!data.resp || data.cursos.length === 0) {
            const op = document.createElement("option");
            op.disabled = true;
            op.textContent = "No asignado";
            selectCurso.appendChild(op);
            return;
        }

      data.cursos.forEach(curso => {
    const option = document.createElement("option");
    option.value = curso.IdCurso;     // ✅ IdCurso real
    option.textContent = curso.Nombre; // texto visible
    selectCurso.appendChild(option);
});


    })
    .catch(err => {
        console.error("Error cargando cursos del maestro:", err);
        document.getElementById("selectCurso").innerHTML = `
            <option disabled>Error al cargar cursos</option>
        `;
    });
}


function cargarMateriaAsistenciaMaestro() {

    if (!idProfesor || !userCI) return;

    fetch("api/materia_profesor_select", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        const selectMateria = document.getElementById("selectMateriaAsistenciaMaestro");
        selectMateria.innerHTML = "";
        selectMateria.disabled = true;

        if (!data.resp) {
            const op = document.createElement("option");
            op.textContent = "Materia no asignada";
            selectMateria.appendChild(op);
            return;
        }

        const op = document.createElement("option");
        op.value = data.materia.IdMateria;           // ✅ value real
        op.textContent = data.materia.Descripcion;  // ✅ texto visible
        op.selected = true;

        selectMateria.appendChild(op);
    })
    .catch(err => {
        console.error("Error cargando materia:", err);
    });
}


cargarCursosAsistenciaMaestro();
cargarMateriaAsistenciaMaestro();




async function cargarEstudiantesBaseMaestro() {
  try {
    const idCurso = document.getElementById("selectCursoAsistenciaMaestro")?.value;
    const idMateria = document.getElementById("selectMateriaAsistenciaMaestro")?.value || "";

    if (!idCurso) return;

    const res = await fetch("api/mostrar_estudiantes_curso", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `IdCurso=${idCurso}&IdMateria=${idMateria}`
    });

    const data = await res.json();
    const tbody = document.getElementById("tabla-estudiantes-body-asistencia");
    tbody.innerHTML = "";

    if (data.resp && data.estudiantes.length > 0) {
      data.estudiantes.forEach(est => {
        const fila = document.createElement("tr");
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
      tbody.innerHTML = `<tr><td colspan="99">No hay estudiantes</td></tr>`;
    }

  } catch (err) {
    console.error("❌ Error cargando estudiantes base (maestro):", err);
  }
}


document.addEventListener("change", async e => {

 if (e.target.id === "selectCursoAsistenciaMaestro") {
  await cargarEstudiantesBaseMaestro();

  const hoy = new Date();
  const semanaActual = obtenerSemanaDelMesMaestro(hoy);

  document.getElementById("selectMesesMaestro").value = hoy.getMonth();

  actualizarSemanasMaestro();

  // ✅ ESTO FALTABA
  document.getElementById("selectSemanasMaestro").value = semanaActual;

  actualizarCabeceraMaestro();
}


  if (e.target.id === "selectMateriaAsistenciaMaestro") {
    const hoy = new Date();
    const semanaActual = obtenerSemanaDelMesMaestro(hoy);

    document.getElementById("selectMesesMaestro").value = hoy.getMonth();
    actualizarSemanasMaestro();
    document.getElementById("selectSemanasMaestro").value = semanaActual;

    actualizarCabeceraMaestro();
  }
});




  // Evento al seleccionar mes
    const selectMes = document.getElementById("selectMesesMaestro");
    selectMes.addEventListener("change", function() {
        generarTablaMensualMaestro(parseInt(this.value), estudiantes);
    });

 // Función para generar tabla con días del mes
    function generarTablaMensualMaestro(mesIndex, estudiantes) {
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

  window.guardarAsistenciaMensual = function() {
        alert("Simulación de guardado completada. Revisa consola para ver los datos.");
        console.log("Datos de asistencia generados aleatoriamente.");
    }

}



function generarDiasSemanaMaestro(mesSeleccionado, semanaSeleccionada) {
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



// ============================
// Cargar materias al seleccionar curso
// ============================




async function actualizarCabeceraMaestro() {
  const selectMes = document.getElementById("selectMesesMaestro");
  const selectSemana = document.getElementById("selectSemanasMaestro");
  const thead = document.getElementById("tabla-head");

  if (!selectMes || !thead) return;

  const mesSeleccionado = parseInt(selectMes.value);
  const semanaSeleccionada = parseInt(selectSemana?.value);

  if (isNaN(mesSeleccionado)) return;

  const hoy = new Date();
  const diasLetras = ["L", "M", "M", "J", "V", "S", "D"];
  let diasSemana = [];

  // =============================
  // Generar días (SEMANA o MES)
  // =============================
  if (!isNaN(semanaSeleccionada)) {
    diasSemana = generarDiasSemanaMaestro(mesSeleccionado, semanaSeleccionada);
  } else {
    const anio = hoy.getFullYear();
    const diasEnMes = new Date(anio, mesSeleccionado + 1, 0).getDate();
    for (let d = 1; d <= diasEnMes; d++) {
      diasSemana.push(new Date(anio, mesSeleccionado, d));
    }
  }

  // =============================
  // Cabeceras dinámicas
  // =============================
  let filaCabeceraLetras = "<tr>";
  let filaCabeceraFechas = "<tr>";

  diasSemana.forEach(dia => {
    let clase = dia.getMonth() !== mesSeleccionado
      ? "bg-secondary text-white"
      : "vertical-text fw-normal";

    const esHoy =
      dia.getDate() === hoy.getDate() &&
      dia.getMonth() === hoy.getMonth() &&
      dia.getFullYear() === hoy.getFullYear();

    if (esHoy) clase += " bg-warning text-dark fw-bold";

    const letra = diasLetras[dia.getDay() === 0 ? 6 : dia.getDay() - 1];
    filaCabeceraLetras += `<th class="fw-normal">${letra}</th>`;
    filaCabeceraFechas += `<th class="${clase} fw-normal">${dia.getDate()}/${dia.getMonth() + 1}</th>`;
  });

  filaCabeceraLetras += "</tr>";
  filaCabeceraFechas += "</tr>";

  // =============================
  // Cabecera fija
  // =============================
  const filaVacia = `
    <tr>
      <th rowspan="2" style="background-color: transparent; border: none;"></th>
      <th rowspan="2" style="background-color: transparent; border: none;"></th>
      <th rowspan="2" style="background-color: transparent; border: none;"></th>
      <th rowspan="2" style="background-color: transparent; border: none;"></th>
    </tr>
  `;

  const filaNombres = `
    <tr>
      <th rowspan="2">Apellido</th>
      <th rowspan="2">Nombre</th>
      <th rowspan="2">Curso</th>
      <th rowspan="2">CI</th>
    </tr>
  `;

  thead.innerHTML =
    filaVacia +
    filaCabeceraLetras +
    filaNombres +
    filaCabeceraFechas;

  // =============================
  // Selector de FECHA (día único)
  // =============================
  const selectFecha = document.getElementById("selectFecha");
  if (selectFecha) {
    selectFecha.innerHTML = "";

    diasSemana.forEach(dia => {
      const option = document.createElement("option");

      option.textContent = `${dia.getDate()}/${dia.getMonth() + 1}`;
      option.value = `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;

      selectFecha.appendChild(option);
    });

    // Seleccionar HOY si existe
    const hoyLocal = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
    if ([...selectFecha.options].some(o => o.value === hoyLocal)) {
      selectFecha.value = hoyLocal;
    }

    // ⚠️ Evitar listeners duplicados
    selectFecha.onchange = () => {
      const fecha = new Date(selectFecha.value + "T00:00:00");
      console.log("📅 Fecha seleccionada (maestro):", fecha.toLocaleDateString());
      cargarAsistenciaFechaUnicaMaestro(fecha);
    };
  }

  // =============================
  // Finalmente cargar asistencia
  // =============================
  await cargarAsistenciaDiariaMaestro(diasSemana);
}




async function cargarAsistenciaFechaUnicaMaestro(fecha) {
  const idCurso = document.getElementById("selectCursoAsistenciaMaestro")?.value;
  const idMateria = document.getElementById("selectMateriaAsistenciaMaestro")?.value;

  if (!idCurso || !idMateria) return;

  // Fecha local YYYY-MM-DD
  const fechaLocal = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;

  try {
    const response = await fetch("api/cargar_asistencias_dia_unico", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        IdCurso: idCurso,
        IdMateria: idMateria,
        Fecha: fechaLocal,
        Gestion: new Date().getFullYear()
      })
    });

    const data = await response.json();
    console.log("📋 Asistencia maestro:", fechaLocal, data);

    // 👉 Aquí puedes refrescar la tabla si lo deseas
    // cargarAsistenciaDiariaMaestro(diasSemanaActual);

  } catch (error) {
    console.error("❌ Error cargando asistencia maestro:", error);
  }
}





async function cargarAsistenciaDiariaMaestro(diasSemana) {
  try {
    const idCurso = document.getElementById("selectCursoAsistenciaMaestro")?.value;
    const idMateria = document.getElementById("selectMateriaAsistenciaMaestro")?.value;
    const gestion = new Date().getFullYear();

    if (!idCurso || !idMateria) {
      Swal.fire({
        icon: "warning",
        title: "Datos incompletos",
        text: "Seleccione un curso antes de mostrar la asistencia."
      });
      return;
    }

    const fechaInicio = diasSemana[0];
    const fechaFin = diasSemana[diasSemana.length - 1];

    const inicioStr = `${fechaInicio.getFullYear()}-${String(fechaInicio.getMonth()+1).padStart(2,"0")}-${String(fechaInicio.getDate()).padStart(2,"0")}`;
    const finStr = `${fechaFin.getFullYear()}-${String(fechaFin.getMonth()+1).padStart(2,"0")}-${String(fechaFin.getDate()).padStart(2,"0")}`;

    let params = `accion=mostrar_estudiantes_asistencia&IdCurso=${idCurso}&IdMateria=${idMateria}&gestion=${gestion}`;

    // 👉 Semana o mes (NO tocamos generación)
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

        fila.innerHTML = `
          <td>${est.Apellido}</td>
          <td>${est.Nombre}</td>
          <td>${est.Curso}</td>
          <td>${est.CI}</td>
        `;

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
      tbody.innerHTML = `<tr><td colspan="99">No hay registros de asistencia</td></tr>`;
    }

  } catch (err) {
    console.error("❌ Error asistencia diaria maestro:", err);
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



async function cargarAsistenciaDiariaConConteoMaestro(diasSemana) {
  await cargarAsistenciaDiariaMaestro(diasSemana);
  contarAsistencias();
}



function calcularSemanasMesMaestro(mes, year) {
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





function obtenerSemanaDelMesMaestro(fecha) {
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

function actualizarSemanasMaestro() {
  const selectMes = document.getElementById("selectMesesMaestro");
  const selectSemana = document.getElementById("selectSemanasMaestro");
  const year = new Date().getFullYear();
  const mes = parseInt(selectMes.value);

  if (isNaN(mes)) {
    selectSemana.innerHTML = `<option value="">Semana</option>`;
    return;
  }

  const semanas = calcularSemanasMesMaestro(mes, year);

  let opciones = `<option value="">Semana</option>`;
  semanas.forEach((semana, index) => {
    opciones += `<option value="${index + 1}">${semana}</option>`;
  });

  selectSemana.innerHTML = opciones;
}


window.onload = function() {
  const selectMes = document.getElementById("selectMesesMaestro");
  const selectSemana = document.getElementById("selectSemanasMaestro");
  const hoy = new Date();

  // ✅ Seleccionar mes actual
  selectMes.value = hoy.getMonth();

  // ✅ Generar semanas del mes
  actualizarSemanasMaestro();

  // ✅ Seleccionar semana actual
  const semanaActual = obtenerSemanaDelMesMaestro(hoy);
  selectSemana.value = semanaActual;

  // ✅ Generar cabecera con semana correcta
  actualizarCabeceraMaestro();
};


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


async function InsertarAsistenciaSwalMaestro() {

  const selectCurso = document.getElementById("selectCursoAsistenciaMaestro");
  const selectMateria = document.getElementById("selectMateriaAsistenciaMaestro");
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

  // 🔁 TABLA DEL MAESTRO
  const tablaOriginal = document.getElementById("tablaAsistenciaMaestro")
    || document.querySelector(".tabla-maestro")
    || document.querySelector("table");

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
      body: JSON.stringify({
        IdCurso: idCurso,
        IdMateria: idMateria,
        Fecha: fechaSeleccionada,
        Gestion: gestion
      })
    });
    const data = await resp.json();
    if (data.resp && Array.isArray(data.estudiantes)) {
      asistenciaExistente = data.estudiantes.map(est => ({
        IdEst: est.IdEst,
        Estado: est.Estado || est.estado || "Sin Registro"
      }));
    }
  } catch (err) {
    console.error("Error al cargar asistencia previa:", err);
  }

  // 🔁 MISMA LÓGICA DE RELLENO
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
      <p class="text-center" style="font-size:1.1rem">Para un registro rápido presione:</p>
      <div style="font-size:1.1rem; margin-bottom:10px; display:flex; gap:15px; flex-wrap:wrap; justify-content:center;">
        <div><span style="background:#28a745;width:16px;height:16px;display:inline-block"></span> Q = Presente</div>
        <div><span style="background:#dc3545;width:16px;height:16px;display:inline-block"></span> W = Falta</div>
        <div><span style="background:#0d6efd;width:16px;height:16px;display:inline-block"></span> E = Licencia</div>
        <div><span style="background:#fd7e14;width:16px;height:16px;display:inline-block"></span> A = Atraso</div>
      </div>
      ${tablaClone.outerHTML}
    `,
    width: "80%",
    showCancelButton: true,
    confirmButtonText: "Guardar Asistencia",
    cancelButtonText: "Cancelar",

    didOpen: () => {
      const filasSwal = Swal.getPopup().querySelectorAll("tbody tr");
      let indexActivo = 0;
      filasSwal[indexActivo].querySelector("select").focus();

      const actualizarEstilo = (select) => aplicarEstiloCeldaAsistencia(select, select.value);

      filasSwal.forEach(f => actualizarEstilo(f.querySelector("select")));

      Swal.getPopup().addEventListener("keydown", e => {
        const selectActual = filasSwal[indexActivo].querySelector("select");
        if (!selectActual) return;

        const mapa = { Q:"P", W:"F", A:"A", E:"L", S:"-" };
        if (!mapa[e.key.toUpperCase()]) return;

        selectActual.value = mapa[e.key.toUpperCase()];
        actualizarEstilo(selectActual);

        if (indexActivo < filasSwal.length - 1) {
          indexActivo++;
          filasSwal[indexActivo].querySelector("select").focus();
        }
        e.preventDefault();
      });

      filasSwal.forEach(f =>
        f.querySelector("select")
          .addEventListener("change", e => actualizarEstilo(e.target))
      );
    },

    preConfirm: () => {
      let datos = [];
      Swal.getPopup().querySelectorAll("tbody tr").forEach(fila => {
        const idEst = fila.dataset.idest;
        const select = fila.querySelector("select");
        if (idEst && select) datos.push({ IdEst: idEst, Estado: select.value });
      });
      if (!datos.length) Swal.showValidationMessage("No hay datos para guardar");
      return { datos };
    }
  }).then(result => {
    if (!result.isConfirmed) return;

    fetch("api/insertar_asistencias_dia_unico", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        IdCurso: idCurso,
        IdMateria: idMateria,
        Fecha: fechaSeleccionada,
        Gestion: gestion,
        asistencias: result.value.datos
      })
    })
    .then(r => r.json())
    .then(data => {
      if (data.resp) {
        Swal.fire("Éxito", data.msg || "Asistencia registrada correctamente", "success");
        actualizarCabeceraMaestro();
      } else {
        Swal.fire("Error", data.msg || "Error al registrar asistencia", "error");
      }
    });
  });
}





function comunicadosmaestro() {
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



function kardexmaestro() {
 let contenido = `
      <br><br>
      <div class=" mt-4">
        <br></br>

        <h4 class="mb-4 titu text-center">Kardex de Estudiante</h4>

<div class="container d-flex justify-content-between align-items-start flex-wrap gap-2">

  <!-- Contenedor de selects a la izquierda -->
  <div class="d-flex gap-2 flex-wrap">


<select id="selectCursoKardexMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Curso</option>
</select>

<select id="selectMateriaKardexMaestro" class="form-select rounded-3 select-desactivado" style="width:150px;">
  <option selected>Materia</option>
</select>

    <select id="selectEstudiantes" class="form-select rounded-3 select-desactivado" style="width:150px;">
      <option selected>Estudiante</option>
      <option value="1">Pedro Luis Peralta Quispe</option>
      <option value="2">Sebastian Pedro Mamani Quispe</option>
      <option value="3">Jose Luis Quenalla Luisaga</option>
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

        /* Buscador animado */
     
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



let userCargo = localStorage.getItem('user_cargo');
let userCI = localStorage.getItem('user_ci');
let idProfesor = localStorage.getItem('IdProfesor');


// ============================
// Cargar cursos al iniciar
// ============================
function cargarCursosKardexMaestro() {

    if (!idProfesor || !userCI) {
        console.warn("Datos del maestro no encontrados");
        return;
    }

    fetch("api/cursos_maestro", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        const selectCurso = document.getElementById("selectCursoKardexMaestro");
        selectCurso.innerHTML = `<option selected disabled>Curso</option>`;

        if (!data.resp || data.cursos.length === 0) {
            const op = document.createElement("option");
            op.disabled = true;
            op.textContent = "No asignado";
            selectCurso.appendChild(op);
            return;
        }

      data.cursos.forEach(curso => {
    const option = document.createElement("option");
    option.value = curso.IdCurso;     // ✅ IdCurso real
    option.textContent = curso.Nombre; // texto visible
    selectCurso.appendChild(option);
});


    })
    .catch(err => {
        console.error("Error cargando cursos del maestro:", err);
        document.getElementById("selectCurso").innerHTML = `
            <option disabled>Error al cargar cursos</option>
        `;
    });
}


function cargarMateriaKardexMaestro() {

    if (!idProfesor || !userCI) return;

    fetch("api/materia_profesor_select", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            IdProfesor: idProfesor,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        const selectMateria = document.getElementById("selectMateriaKardexMaestro");
        selectMateria.innerHTML = "";
        selectMateria.disabled = true;

        if (!data.resp) {
            const op = document.createElement("option");
            op.textContent = "Materia no asignada";
            selectMateria.appendChild(op);
            return;
        }

        const op = document.createElement("option");
        op.value = data.materia.IdMateria;           // ✅ value real
        op.textContent = data.materia.Descripcion;  // ✅ texto visible
        op.selected = true;

        selectMateria.appendChild(op);
    })
    .catch(err => {
        console.error("Error cargando materia:", err);
    });
}


cargarCursosKardexMaestro();
cargarMateriaKardexMaestro();




}




function cargarCursosKardexMaestro(idCurso, idMateria = "") {
  const tbody = document.getElementById("tabla-estudiantes-body-kardex");
  tbody.innerHTML = `<tr><td colspan="99">Cargando kardex...</td></tr>`;

  if (!idCurso) {
    tbody.innerHTML = `<tr><td colspan="99">Selecciona un curso para ver el kardex</td></tr>`;
    return;
  }

  // 🔹 Si no se selecciona materia, se envía vacío (API ya lo maneja)
  const body = `IdCurso=${idCurso}` + (idMateria ? `&IdMateria=${idMateria}` : "");

  fetch("api/mostrar_kardex_estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  })
  .then(r => r.json())
  .then(data => {
    if (data.resp && data.kardex.length > 0) {
      tbody.innerHTML = ""; // limpiar tabla

      data.kardex.forEach(k => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
          <td>${k.Apellido}</td>
          <td>${k.Nombre}</td>
          <td>${k.CI}</td>
          <td>${k.Materia || '—'} <br><small class="text-muted">(${k.Profesor || 'Sin profesor'})</small></td>
          <td>${k.Observacion || ''}</td>
          <td>${k.Fecha || ''}</td>
        `;
        tbody.appendChild(fila);
      });
    } else {
      tbody.innerHTML = `<tr><td colspan="99">No hay registros de kardex disponibles</td></tr>`;
    }
  })
  .catch(err => {
    console.error("❌ Error cargando kardex:", err);
    tbody.innerHTML = `<tr><td colspan="99">Error al cargar datos</td></tr>`;
  });
}


window.cargarmaestro = cargarmaestro;
