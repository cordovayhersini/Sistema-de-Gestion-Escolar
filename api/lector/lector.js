function cargarlector(){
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

  <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#" onclick="cargarlectorQR()">
                <img src="api/res/codigo-qr.png" alt="Maestro">
                <span>Lector QR</span>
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
      <span id="cargo">Lector</span>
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
    <h2 class="mt-3 titu display-5">Bienvenido Lector</h2>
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
           onclick="cargarlectorQR()"
           data-bs-dismiss="offcanvas">
          <i class="bi bi-person-badge-fill"></i>
          <span>Lector QR</span>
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

.info-secretaria {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
}


@media (max-width: 991px) {
  .info-secretaria {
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




    document.getElementById('C1').innerHTML = TK;

let userCI       = localStorage.getItem('user_ci');
let userCargo    = localStorage.getItem('user_cargo');
let IdLector = localStorage.getItem('IdLector');

document.getElementById('C1').innerHTML = TK;

document.getElementById('cargo').innerText  = userCargo ?? 'No disponible';
document.getElementById('cargo1').innerText = userCargo ?? 'No disponible';

document.getElementById('ci').innerText = userCI ?? 'CI no disponible';


obtenerDatosLector();

function obtenerDatosLector() {

    fetch('api/mostrar_lector_unico', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            IdLector: IdLector,
            ci: userCI
        })
    })
    .then(res => res.json())
    .then(data => {

        if (!data.resp) {
            console.error(data.msg);
            return;
        }

        let lector = data.lector;   // 👈 CAMBIO CLAVE

        // 🔹 Nombre completo
        let nombreCompleto = lector.Nombre + ' ' + lector.Apellido;

        document.getElementById('nombre1').innerText = lector.Nombre;
        document.getElementById('nombrescompletos').innerText = nombreCompleto;
        document.getElementById('apellidos').innerText = lector.Apellido;

        // 🔹 Datos personales
        document.getElementById('correo').innerText   = lector.Correo;
        document.getElementById('genero').innerText   = lector.Genero;
        document.getElementById('celular').innerText  = lector.Celular ?? 'No disponible';
        document.getElementById('direccion').innerText = lector.Direccion ?? 'No disponible';

        document.getElementById('fechn').innerText = lector.Fech_Nac;
        document.getElementById('fechr').innerText = lector.Fech_Reg;

        // 🔹 (Opcional) Foto del lector
        if (lector.Foto) {
            document.getElementById('fotoPerfil').src = "api/uploads/" + lector.Foto;
        }

    })
    .catch(err => {
        console.error("Error al obtener datos del lector:", err);
    });
}

}


let scanner = null;


async function cargarlectorQR() {

let contenido = `
<br><br>
<div class="container-fluid mt-3">

  <h3 class="text-center text-primary fw- mb-4">
    🔍 Lector QR — Control de Ingreso
  </h3>

  <div class="row justify-content-center gy-4">

    <!-- ====== COLUMNA IZQUIERDA: CÁMARA ====== -->
    <div class="col-12 col-lg-7">

      <div class="d-flex justify-content-between align-items-center mb-2">
        <h5 class="fw- mb-0">📷 Escáner QR</h5>

        <select id="tipoRegistro" class="form-select w-auto select-desactivado">
          <option value="ENTRADA">📥 ENTRADA</option>
          <option value="SALIDA">📤 SALIDA</option>
        </select>
      </div>

      <div id="preview" class="preview-camara"></div>

      <div class="d-flex justify-content-center gap-3 mt-3">
        <button class="btn btn-success px-4 fw-" onclick="iniciarCamara()">
          ▶ Activar Cámara
        </button>

        <button class="btn btn-danger px-4 fw-" onclick="detenerCamara()">
          ⛔ Detener
        </button>
      </div>

    </div>
    <!-- ====== FIN COLUMNA IZQUIERDA ====== -->


    <!-- ====== COLUMNA DERECHA: INFORMACIÓN ====== -->
    <div class="col-12 col-lg-5">

      <div class="card shadow-sm p-4 info-registro h-100">

        <h5 class="fw-bold mb-3 text-center">🧾 Último registro</h5>

        <div class="text-center mb-3">
          <small class="text-muted">Fecha Actua:</small>
          <p id="inforFecha" class="fw-semibold mb-1 fs-5">
            Esperando lectura...
          </p>
        </div>

        <hr>

        <div class="row text-center mt-3">
          <div class="col-6">
            <small class="text-muted">Estudiante:</small>
            <p id="infoNombre" class=" mb-0 fs-5">—</p>
          </div>

          <div class="col-3">
            <small class="text-muted">Tipo</small>
            <p id="infoTipo" class=" mb-0 fs-5">—</p>
          </div>


          <div class="col-3">
            <small class="text-muted">Hora</small>
            <p id="infoHora" class=" mb-0" style="font-size:1.2rem;">—</p>
          </div>
        </div>

      </div>

    </div>
    <!-- ====== FIN COLUMNA DERECHA ====== -->

  </div>
</div>

<style>

.info-registro {
  background: #f8fbff;
  border-left: 5px solid #0d6efd;
}

.info-registro p {
  font-size: 1.05rem;
}


/* ============================= */
/* 🎥 CÁMARA MEJORADA RESPONSIVE */
/* ============================= */

/* --- ESCRITORIO Y TABLET --- */
/* --- ESCRITORIO Y TABLET --- */
.preview-camara {
  width: 100%;
  aspect-ratio: 3 / 4;   /* ✅ CLAVE: proporción de cámara móvil */
  max-height: 75vh;      /* evita que se salga de la pantalla */
  background: black;
  border-radius: 18px;
  box-shadow: inset 0 0 15px rgba(0,0,0,.6);
  margin: 0 auto;        /* centra el visor */
}

/* ============================= */
/* 📱 PANTALLAS PEQUEÑAS (MÓVIL) */
/* ============================= */
@media (max-width: 768px) {

  /* Hace que la cámara sea MUCHO más grande en móviles */

  .preview-camara {
    aspect-ratio: 3 / 4;  /* mantiene 3:4 también en móvil */
    width: 100%;
    max-height: 80vh;     /* un poco más alto en celular */
    border-radius: 14px;
  }

  /* Hace que la columna de la cámara ocupe más espacio lateral */
  .col-12.col-lg-8 {
    padding-left: 6px;
    padding-right: 6px;
  }

  /* Reduce márgenes para ganar espacio visual */
  .container-fluid {
    padding-left: 8px;
    padding-right: 8px;
  }

  /* Hace los botones más grandes y cómodos al tacto */
  .btn {
    padding: 12px 20px;
    font-size: 1rem;
  }

  /* Baja un poco el panel de resultado en móvil */
  .resultado-panel {
    margin-top: 12px;
  }
}

/* 🎨 SELECT */
.select-desactivado {
  background: #e9f7ff !important;
  border: 2px solid #0d6efd !important;
  font-weight: bold;
  text-align: center;
}

/* 🧾 PANEL RESULTADO */
.resultado-panel {
  background: linear-gradient(135deg, #f8fbff, #eef5ff);
}

/* ✨ Animación */
.card {
  animation: fadeInUp .6s ease;
}

</style>

`;

document.getElementById("contenido-maestro").innerHTML = contenido;


  cargarUltimoRegistroHoy();



}




document.getElementById("preview")

function cargarUltimoRegistroHoy() {

  fetch("api/listar_asistencia_hoy")
    .then(r => r.json())
    .then(data => {

      const panel = document.querySelector(".info-registro");

      // Limpiamos registros previos (pero NO tu diseño)
      let listaVieja = document.getElementById("listaRegistrosHoy");
      if (listaVieja) listaVieja.remove();

      // Si no hay registros hoy
      if (!data.resp || data.total === 0) {

        document.getElementById("infoNombre").innerText = "Sin registros hoy";
        document.getElementById("infoTipo").innerText = "—";
        document.getElementById("infoHora").innerText = "—";

        const aviso = document.createElement("div");
        aviso.id = "listaRegistrosHoy";
        aviso.className = "mt-3 text-center text-muted";
        aviso.innerHTML = "<small>No hay movimientos hoy</small>";

        panel.appendChild(aviso);
        return;
      }

      // ===== 1️⃣ MOSTRAMOS EL MÁS RECIENTE ARRIBA (ya lo tienes) =====
      let ultimo = data.registros[0];

      document.getElementById("infoNombre").innerText = ultimo.Estudiante;
      document.getElementById("infoTipo").innerText = ultimo.Tipo;
      document.getElementById("infoHora").innerText = ultimo.Hora;

      // ===== 2️⃣ CREAMOS LISTA DE TODOS LOS REGISTROS DE HOY =====
      const contenedor = document.createElement("div");
      contenedor.id = "listaRegistrosHoy";
      contenedor.className = "mt-4";

      contenedor.innerHTML = `
        <h6 class="text-center fw-bold mb-2">📋 Movimientos de hoy</h6>
        <hr>
      `;

      data.registros.forEach(reg => {

        const fila = document.createElement("div");
        fila.className = "row text-center mb-2 align-items-center";

        fila.innerHTML = `
          <div class="col-6">
            <p class="mb-0">${reg.Estudiante}</p>
          </div>

          <div class="col-3">
            <p class="mb-0 ${reg.Tipo === "ENTRADA" ? "text-success " : "text-danger "}">
              ${reg.Tipo}
            </p>
          </div>

          <div class="col-3">
            <p class="mb-0">${reg.Hora}</p>
          </div>
        `;

        contenedor.appendChild(fila);
      });

      panel.appendChild(contenedor);

    })
    .catch(err => console.error("Error cargando registros:", err));
}






function iniciarCamara() {

  if (scanner) {
    scanner.stop().catch(()=>{});
    scanner = null;
  }

  Swal.fire({
    title: "Buscando cámara...",
    html: "Por favor espere...",
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading()
  });

  // Esperamos a que el div exista realmente
  setTimeout(() => {

    const previewDiv = document.getElementById("preview");

    if (!previewDiv) {
      Swal.fire("Error", "No se encontró el contenedor de la cámara", "error");
      return;
    }

    try {

      scanner = new Html5Qrcode("preview");

      scanner.start(
        { facingMode: "environment" },
        { fps: 8, qrbox: 220 }
      ,
        onScanSuccess,
        onScanError
      )
      .then(() => {
        Swal.close();   // ✅ IMPORTANTE — ahora sí se cierra
      })
      .catch(err => {
        console.error("Error cámara:", err);

        Swal.fire({
          icon: "error",
          title: "Cámara no disponible",
          text: "No se pudo iniciar la cámara en este dispositivo."
        });

        scanner = null;
      });

    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Error al iniciar cámara",
        text: "Reinicie la página e intente nuevamente."
      });
    }

  }, 600); // tiempo clave para tu carga dinámica
}





function detenerCamara() {
  if (scanner) {
    scanner.stop();
    scanner = null;
  }
}


function onScanSuccess(decodedText) {

  console.log("QR DETECTADO:", decodedText);

  // 1️⃣ DETENEMOS CÁMARA EN CUANTO SE LEE EL QR
  detenerCamara();

  let modo = document.getElementById("tipoRegistro").value;
  let token = decodedText;

  try {
    let url = new URL(decodedText);
    token = url.searchParams.get("token");
  } catch (e) {
    console.warn("QR no es URL, usando texto directo");
  }

  // Mensaje breve mientras consulta al backend
  Swal.fire({
    icon: "info",
    title: "QR leído",
    text: "Verificando registro...",
    showConfirmButton: false,
    timer: 900
  });

  fetch("api/registrar_asistencia_qr", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      codigoQR: token,
      modo: modo,
      IdUsuario: localStorage.getItem("IdLector")
    })
  })
  .then(res => res.json())
.then(data => {

  Swal.fire({
    icon: data.resp ? "success" : "warning",
    title: data.titulo,
    html: data.msg,
    timer: 2300,
    showConfirmButton: false
  }).then(() => {
    iniciarCamara();
  });

  // 🔥 ACTUALIZA EL PANEL DESPUÉS DEL REGISTRO
  setTimeout(() => {
    cargarUltimoRegistroHoy();
  }, 400);

})

  .catch(err => {
    console.error(err);
    // Si hay error, volvemos a encender cámara para no dejarla apagada
    iniciarCamara();
  });
}




function onScanError(err) {
  // solo para depuración
  console.warn(err);
}





window.cargarlector = cargarlector;
