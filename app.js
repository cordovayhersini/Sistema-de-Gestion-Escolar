
function index()
{	let TK=`

<body class="bg-white text-dark">

<!-- ===================== -->
<!-- NAVBAR                -->
<!-- ===================== -->
<nav class="navbar navbar-expand-lg navbar-dark fixed-top glassy-blue rounded-bottom-3 shadow-sm" style="height:5rem">
  <div class="container d-flex align-items-center">
    <div class="logo-container">
      <a class="navbar-brand" href="#">
        <img src="api/res/logo1.png" alt="Logo" class="logo" style="height:4.8rem;">
      </a>
    </div>

    <!-- Menú grande -->
    <div class="collapse navbar-collapse d-none d-lg-flex" id="navbarNav">
      <ul class="navbar-nav ms-auto gap-3">
        <li class="nav-item"><a class="nav-link text-white " href="inicio.html" style="font-size: 1.2rem;">Inicio</a></li>
        <li class="nav-item"><a class="nav-link text-white " href="#" style="font-size: 1.2rem;">Novedades</a></li>
        <li class="nav-item"><a class="nav-link text-white " href="#" style="font-size: 1.2rem;">Nosotros</a></li>
        <li class="nav-item"><a class="nav-link text-white " href="#" style="font-size: 1.2rem;">Comunicados</a></li>
      </ul>
    </div>

    <!-- Botón menú -->
    <button class="navbar-toggler d-lg-none border-0 bg-info rounded-circle p-2" type="button" 
      data-bs-toggle="offcanvas" data-bs-target="#navbarOffcanvas" aria-controls="navbarOffcanvas">
      <span class="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>

<!-- ===================== -->
<!-- HERO SECTION          -->
<!-- ===================== -->
<div class="hero-section text-center text-white d-flex align-items-center justify-content-center">
  <div class="overlay"></div>
  <div class="container position-relative z-2">
    <h1 class="display-4 fw-bold mb-3 animate-fade">Unidad Educativa Reinos Unidos</h1>
    <p class="lead mb-4 animate-fade-delay">Formando estudiantes con valores y excelencia académica.</p>
    <a href="#valores" class="btn btn-info btn-lg px-5 py-2 rounded-pill shadow conocer-btn">Conoce más</a>
  </div>
</div>

<!-- ===================== -->
<!-- SECCIÓN VALORES       -->
<!-- ===================== -->
<section class="container mt-5" id="valores">
  <h2 class="text-center mb-4 fw-bold">Unidad Educativa Reinos Unidos</h2>
  <p class="text-center mb-5 fs-5 text-muted">
    En el Colegio Walter Alpire Durán, nos enorgullece ofrecer una educación integral basada en valores fundamentales.
  </p>

  <h2 class="text-center mb-5 fw-bold text-info">Nuestros Valores</h2>

  <div class="row g-4">
    ${[
      { title: "Respeto", text: "Fomentamos un ambiente de convivencia armónica donde cada miembro de la comunidad educativa es tratado con dignidad y consideración." },
      { title: "Responsabilidad", text: "Inculcamos en nuestros estudiantes el sentido de compromiso, alentándolos a ser conscientes de sus acciones y sus consecuencias." },
      { title: "Honestidad", text: "Creemos en la transparencia y la sinceridad, pilares que promueven la confianza en todas las interacciones." },
      { title: "Puntualidad", text: "Valoramos el respeto por el tiempo, enseñando que la puntualidad es clave para el éxito personal y académico." },
      { title: "Disciplina", text: "La disciplina contribuye a un ambiente de aprendizaje óptimo y al desarrollo de habilidades para la vida." },
      { title: "Compañerismo", text: "Cultivamos la colaboración y el trabajo en equipo, creyendo que el apoyo mutuo es la base para crecer juntos." },
      { title: "Voluntad", text: "Enseñamos a nuestros estudiantes a enfrentar desafíos con determinación y perseverancia." }
    ].map(v => `
      <div class="col-md-4">
        <div class="valor-card h-100 text-center p-4">
          <h4 class="fw-bold text-info">${v.title}</h4>
          <p class="text-muted">${v.text}</p>
        </div>
      </div>
    `).join('')}
  </div>
</section>



<div class="offcanvas offcanvas-start glassy-blue rounded-end-5" tabindex="-1" id="navbarOffcanvas">
  <div class="offcanvas-header flex-column text-center border-bottom border-info-subtle">
    <h5 class="offcanvas-title-modern">Menú Principal</h5>
    <button type="button" class="btn-close btn-close-white position-absolute end-0 me-3 mt-2" data-bs-dismiss="offcanvas"></button>
  </div>

  <div class="offcanvas-body d-flex flex-column justify-content-between">
    <ul class="navbar-nav fs-5">
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="inicio.html">
          <i class="bi bi-stars"></i> <span>Inicio</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="#">
          <i class="bi bi-stars text-light"></i> <span>Novedades</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="#">
          <i class="bi bi-people-fill"></i> <span>Nosotros</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="#">
          <i class="bi bi-megaphone-fill"></i> <span>Comunicados</span>
        </a>
      </li>
    </ul>

    <div class="offcanvas-footer text-center mt-4">
      <img src="api/res/logo1.png" alt="Logo" class="offcanvas-logo mb-2">
      <h6 class="text-info fw-semibold mb-1">Unidad Educativa</h6>
      <p class="small text-secondary mb-0">Walter Alpire Durán</p>
    </div>
  </div>
</div>





<style>

.offcanvas-title-modern {
  color: #5ad3ff;
  font-weight: 500;
  font-size: 1.6rem;
  text-align: center;
  letter-spacing: 1px;
  margin-top: 20px; /* ⬅️ aumentado para bajarlo un poco */
  margin-bottom: 10px;
  text-shadow: 0 0 8px rgba(90, 211, 255, 0.6);
}

     .nav-link-canvas {
  transition: all 0.3s ease;
  position: relative;

}
 .nav-link-canvas::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 3px;
  width: 0%;
  height: 2px;
  background: cyan;
  transition: width 0.3s ease-in-out;
}
 .nav-link-canvas:hover::after {
  width: 100%;
}
 .nav-link-canvas:hover {
  transform: translateY(-2px);
  color: cyan !important;
}
/* ===================== */
/* OFFCANVAS CELESTE CON VIDRIO */
/* ===================== */
.glassy-blue {
  background: rgba(21, 115, 183, 0.75);

}

/* ===================== */
/* TÍTULO                */
/* ===================== */

/* ===================== */
/* LINKS E ÍCONOS        */
/* ===================== */



/* ===================== */
/* FOOTER Y LOGO         */
/* ===================== */
.offcanvas-footer {
  border-top: 1px solid rgba(90, 211, 255, 0.3);
  padding-top: 1rem;
}
.text-celeste {
  color: #5ad3ff !important;
}
.offcanvas-logo {
  width: 85px;
  height: auto;
  filter: drop-shadow(0 0 6px rgba(90, 211, 255, 0.6));
  animation: celesteGlow 3s infinite alternate;
}
.offcanvas-logo:hover {
  transform: scale(1.05);

}

/* Quita borde blanco del botón cerrar */
.btn-close-white {
  filter: invert(1) brightness(200%);
}



/* ===================== */
/* HERO SECTION          */
/* ===================== */
.hero-section {
  height: 100vh;
  background: url("api/res/001.jpg") center/cover no-repeat;
  position: relative;
}
.hero-section .overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
}
.animate-fade {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 1s ease forwards;
}
.animate-fade-delay {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 1s ease forwards 0.5s;
}
@keyframes fadeIn { to { opacity: 1; transform: translateY(0); } }

/* ===================== */
/* NAVBAR                */
/* ===================== */
.navbar {

  backdrop-filter: blur(10px);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.navbar.scrolled {
  background-color: rgba(13,202,240,0.95);
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}
.navbar-nav .nav-link {
  transition: all 0.3s ease;
  position: relative;
}
.navbar-nav .nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 3px;
  width: 0%;
  height: 2px;
  background: cyan;
  transition: width 0.3s ease-in-out;
}
.navbar-nav .nav-link:hover::after {
  width: 100%;
}
.navbar-nav .nav-link:hover {
  transform: translateY(-2px);
  color: cyan !important;
}

/* ===================== */
/* BOTÓN CONOCE MÁS      */
/* ===================== */
.conocer-btn {
  background: rgba(255,255,255,0.2);
  border: 2px solid rgba(255,255,255,0.4);
  backdrop-filter: blur(8px);
  color: white;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(0,0,0,0.5);
  transition: all 0.4s ease-in-out;
}
.conocer-btn:hover {
  background: cyan;
  color: black;
  box-shadow: 0 0 15px cyan, 0 0 30px rgba(0,255,255,0.4);
  transform: scale(1.05);
}

/* ===================== */
/* VALORES (CARDS)       */
/* ===================== */
.valor-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}



.valor-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}
.valor-card h4 {
  font-family: 'TheStudentsTeacher', sans-serif;
}


/* ===================== */
/* GENERAL               */
/* ===================== */
body {
  font-family: 'TheStudentsTeacher', sans-serif;
  background: radial-gradient(circle, #ffffff 60%, #e7e7ea 100%);
}
.logo { max-width: 150px; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.3)); }
.logo:hover { transform: scale(1.05); }

/* Custom font */
@font-face {
  font-family: 'TheStudentsTeacher';
  src: url('api/res/Coolvetica Rg.otf') format('truetype');
}

 

.valor-card-footer:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.25),
              0 0 12px rgba(0, 180, 255, 0.9); /* halo celeste */
}

.valor-card-footer h4 {
  font-family: 'TheStudentsTeacher', sans-serif;
}
.valor-card-footer {
  background: white;
transition: 0.3s ease-in-out;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}


   /* ===================== */
/*       FOOTER          */
/* ===================== */
/* Footer horizontal */
/* Footer horizontal moderno */
.footer-modern {
  background: rgba(10, 20, 45, 0.95); /* Azul noche profundo */
  backdrop-filter: blur(8px);
  border-top: 1px solid rgba(0, 255, 255, 0.25);
  box-shadow: 0 -3px 12px rgba(0,0,0,0.3);
  font-family: 'TheStudentsTeacher', sans-serif;
}

/* Mascota más estilizada */
.footer-mascot-small {
  width: 35px;
  height: auto;
  filter: drop-shadow(0 0 8px rgba(0,255,255,0.5));
  transition: transform 0.3s ease, filter 0.3s ease;
}

.footer-mascot-small:hover {
  transform: scale(1.1);
  filter: drop-shadow(0 0 12px rgba(0,255,255,0.8));
}

/* Nombre de la empresa */
.footer-name {
  font-size: 1.1rem;
  color: #0dcaf0; /* Celeste info de Bootstrap */
  letter-spacing: 0.5px;
}

/* Texto central elegante */
.footer-mid-text {
  font-size: 0.95rem;
  color: #cfd8e5; /* Gris claro sobre azul noche */
}

/* Derechos */
.footer-right {
  font-size: 0.8rem;
  color: #a0a8b8;
}


</style>
<script>
 document.addEventListener("DOMContentLoaded", function() {
    var navbar = document.querySelector(".navbar");
    var scrollThreshold = 10; // Ajusta la cantidad de scroll en píxeles

    window.addEventListener("scroll", function() {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add("scrolled"); // Cambia a bg-info
        } else {
            navbar.classList.remove("scrolled"); // Mantiene el color original
        }
    });
});


</script>
<!-- ===================== -->
<!-- FOOTER ESTILO CARD -->
<!-- ===================== -->
<footer class="footer-card mt-5 py-4  valor-card-footer  rounded-bottom rounded-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">

    <!-- Mascota + Nombre -->
    <div class="d-flex align-items-center gap-2 footer-card-section">
      <img src="api/res/cloudy_png.png" alt="Mascota Cord_va" class="footer-card-mascot" style="height  :6rem;">
      <div>
        <h5 class="mb-0 footer-card-name fw-bold text-info  " style="font-size  :25px;   font-family: 'Sanchez', serif; ">Cord_va</h5>
        <center><small class="text-muted text-center  " style="font-size  :10px;   font-family: 'Sanchez', serif; ">Desarrollo web y sistemas</small></center>
      </div>
    </div>

    <!-- Texto central -->
    <div class="footer-card-section text-center text-md-start">
      <p class="mb-0 text-muted " >
       Este sistema ha sido desarrollado por nuestro equipo <strong>Cord_va</strong>. 
  Para reportar fallos, sugerencias o solicitar más información, 
  contáctanos al <a href="tel:+59169822513" class="text-info">+591 69822513</a>. 
  Comprometidos con la innovación y la excelencia tecnológica.
      </p>
    </div>

    <!-- Derechos -->
    <div class="footer-card-section text-center text-md-end">
      <small class="footer-card-right text-muted">
        © 2025 Cord_va — Todos los derechos reservados
      </small>
    </div>

  </div>
</footer>

</body>`;
	document.getElementById('C1').innerHTML = TK;
      setTimeout(() => {
        var navbar = document.querySelector(".navbar");
        var scrollThreshold = 100;
        window.addEventListener("scroll", function() {
            if (window.scrollY > scrollThreshold) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }, 100);
}
document.addEventListener("DOMContentLoaded", function () {
    mostrarLogin();
});






function inicio() {
    let TK = `
 <nav class="navbar navbar-expand-lg navbar-dark fixed-top glassy-blue rounded-bottom-3 shadow-sm" style="height:5rem">
  <div class="container d-flex align-items-center">
    <div class="logo-container">
      <a class="navbar-brand" href="index.html">
        <img src="api/res/logo1.png" alt="Logo" class="logo" style="height:4.8rem;">
      </a>
    </div>

    <!-- Menú grande -->
    <div class="collapse navbar-collapse d-none d-lg-flex" id="navbarNav">
      <ul class="navbar-nav ms-auto gap-3">
        <li class="nav-item"><a class="nav-link text-white " href="inicio.html" style="font-size: 1.2rem;">Inicio</a></li>
        <li class="nav-item"><a class="nav-link text-white " href="#" style="font-size: 1.2rem;">Novedades</a></li>
        <li class="nav-item"><a class="nav-link text-white " href="#" style="font-size: 1.2rem;">Nosotros</a></li>
        <li class="nav-item"><a class="nav-link text-white " href="#" style="font-size: 1.2rem;">Comunicados</a></li>
      </ul>
    </div>

    <!-- Botón menú -->
    <button class="navbar-toggler d-lg-none border-0 bg-info rounded-circle p-2" type="button" 
      data-bs-toggle="offcanvas" data-bs-target="#navbarOffcanvas" aria-controls="navbarOffcanvas">
      <span class="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>

   <div class="offcanvas offcanvas-start glassy-blue rounded-end-5" tabindex="-1" id="navbarOffcanvas">
  <div class="offcanvas-header flex-column text-center border-bottom border-info-subtle">
    <h5 class="offcanvas-title-modern">Menú Principal</h5>
    <button type="button" class="btn-close btn-close-white position-absolute end-0 me-3 mt-2" data-bs-dismiss="offcanvas"></button>
  </div>

  <div class="offcanvas-body d-flex flex-column justify-content-between">
    <ul class="navbar-nav fs-5">
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="inicio.html">
          <i class="bi bi-stars"></i> <span>Inicio</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="#">
          <i class="bi bi-stars text-light"></i> <span>Novedades</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="#">
          <i class="bi bi-people-fill"></i> <span>Nosotros</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a class="nav-link d-flex align-items-center gap-3 off-link2" href="#">
          <i class="bi bi-megaphone-fill"></i> <span>Comunicados</span>
        </a>
      </li>
    </ul>

    <div class="offcanvas-footer text-center mt-4">
      <img src="api/res/logo1.png" alt="Logo" class="offcanvas-logo mb-2">
      <h6 class="text-info fw-semibold mb-1">Unidad Educativa</h6>
      <p class="small text-secondary mb-0">Walter Alpire Durán</p>
    </div>
  </div>
</div>

<style>

.offcanvas-title-modern {
  color: #5ad3ff;
  font-weight: 500;
  font-size: 1.6rem;
  text-align: center;
  letter-spacing: 1px;
  margin-top: 20px; /* ⬅️ aumentado para bajarlo un poco */
  margin-bottom: 10px;
  text-shadow: 0 0 8px rgba(90, 211, 255, 0.6);
}

     .nav-link-canvas {
  transition: all 0.3s ease;
  position: relative;

}
 .nav-link-canvas::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 3px;
  width: 0%;
  height: 2px;
  background: cyan;
  transition: width 0.3s ease-in-out;
}
 .nav-link-canvas:hover::after {
  width: 100%;
}
 .nav-link-canvas:hover {
  transform: translateY(-2px);
  color: cyan !important;
}
/* ===================== */
/* OFFCANVAS CELESTE CON VIDRIO */
/* ===================== */
.glassy-blue {
  background: rgba(21, 115, 183, 0.75);

}

/* ===================== */
/* TÍTULO                */
/* ===================== */

/* ===================== */
/* LINKS E ÍCONOS        */
/* ===================== */



/* ===================== */
/* FOOTER Y LOGO         */
/* ===================== */
.offcanvas-footer {
  border-top: 1px solid rgba(90, 211, 255, 0.3);
  padding-top: 1rem;
}
.text-celeste {
  color: #5ad3ff !important;
}
.offcanvas-logo {
  width: 85px;
  height: auto;
  filter: drop-shadow(0 0 6px rgba(90, 211, 255, 0.6));
  animation: celesteGlow 3s infinite alternate;
}
.offcanvas-logo:hover {
  transform: scale(1.05);

}

/* Quita borde blanco del botón cerrar */
.btn-close-white {
  filter: invert(1) brightness(200%);
}



/* ===================== */
/* HERO SECTION          */
/* ===================== */
.hero-section {
  height: 100vh;
  background: url("api/res/001.jpg") center/cover no-repeat;
  position: relative;
}
.hero-section .overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
}
.animate-fade {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 1s ease forwards;
}
.animate-fade-delay {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 1s ease forwards 0.5s;
}
@keyframes fadeIn { to { opacity: 1; transform: translateY(0); } }

/* ===================== */
/* NAVBAR                */
/* ===================== */
.navbar {

  backdrop-filter: blur(10px);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.navbar.scrolled {
  background-color: rgba(13,202,240,0.95);
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}
.navbar-nav .nav-link {
  transition: all 0.3s ease;
  position: relative;
}
.navbar-nav .nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 3px;
  width: 0%;
  height: 2px;
  background: cyan;
  transition: width 0.3s ease-in-out;
}
.navbar-nav .nav-link:hover::after {
  width: 100%;
}
.navbar-nav .nav-link:hover {
  transform: translateY(-2px);
  color: cyan !important;
}

/* ===================== */
/* BOTÓN CONOCE MÁS      */
/* ===================== */
.conocer-btn {
  background: rgba(255,255,255,0.2);
  border: 2px solid rgba(255,255,255,0.4);
  backdrop-filter: blur(8px);
  color: white;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(0,0,0,0.5);
  transition: all 0.4s ease-in-out;
}
.conocer-btn:hover {
  background: cyan;
  color: black;
  box-shadow: 0 0 15px cyan, 0 0 30px rgba(0,255,255,0.4);
  transform: scale(1.05);
}

/* ===================== */
/* VALORES (CARDS)       */
/* ===================== */
.valor-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}



.valor-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}
.valor-card h4 {
  font-family: 'TheStudentsTeacher', sans-serif;
}


/* ===================== */
/* GENERAL               */
/* ===================== */
body {
  font-family: 'TheStudentsTeacher', sans-serif;
  background: radial-gradient(circle, #ffffff 60%, #e7e7ea 100%);
}
.logo { max-width: 150px; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.3)); }
.logo:hover { transform: scale(1.05); }

/* Custom font */
@font-face {
  font-family: 'TheStudentsTeacher';
  src: url('api/res/Coolvetica Rg.otf') format('truetype');
}

 /* Mejora visual del swal tipo panel admin */
.swal-admin-panel {
    padding: 0 !important;
}

.swal-admin-panel .swal2-title {
    margin: 10px 0 5px 0 !important; /* pega más el título arriba */
}

.admin-navbar {
    background: linear-gradient(90deg, #0dcaf0, #b3e9ff);
    color: white;
    padding: 12px;
    font-size: 20px;
    font-weight: bold;
}

.admin-card {
    border-radius: 15px;
    box-shadow: 0 0 15px rgba(13, 202, 240, 0.2);
    padding: 20px;
}


</style>



    <div id='C2'></div>`;
    document.getElementById('C1').innerHTML = TK;
}

function mostrarLogin() {
    let loginForm = `
            <br></br>

  <section class="vh-100">
  <div class="container-fluid h-custom">
    <div class="row d-flex justify-content-center align-items-center h-100">
    
      <div class="col-md-9 col-lg-6 col-xl-5">
        <img src="api/res/ban.png"
          class="img-fluid" alt="Sample image">
        <div id="loginMessage" class="mt-3"></div>

      </div>
      <div class="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
     
          <div class="d-flex flex-row align-items-center justify-content-center justify-content-lg-start">
    
           
          </div>

                      <h2 class="text-center mb-4">Inicio de Sesión</h2>

                         <div data-mdb-input-init class="form-outline mb-4">
    <input type="text" id="ci" name="ci" class="form-control form-control-lg" placeholder="Ingrese su numero de carnet ejemplo: 17934568" required />
    <label class="form-label" for="ci">Numero de Carnet</label>
  </div>

                         <!-- Cargo -->
  <div data-mdb-input-init class="form-outline mb-4">
    <select name="cargo" id="cargo" class="form-select form-outline" aria-label="Default select example" required>
      <option value="Estudiante" selected>Estudiante</option>
      <option value="Maestro">Maestro</option>
      <option value="Secretaria">Secretaria</option>
      <option value="Direccion">Director</option>
      <option value="Lector">Lector Qr</option>

    </select>
    <label class="form-label" for="form3Example3">Seleccione Cargo</label>
  </div>
                         <!-- Contraseña -->
  <div id="passwordDiv" data-mdb-input-init class=" mb-3" style="display:none;">
    <input type="password" name="padssword" id="password"  class="form-control form-control-lg" placeholder="Ingrese su contraseña" required />
    <label class="form-label" for="form3Example4">Contraseña</label>
  </div>


                        <div class="d-flex justify-content-between align-items-center">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" id="rememberMe">
                                <label class="form-check-label" for="rememberMe">Recordarme</label>
                            </div>
                            <a href="#" class="text-body">Olvidaste tu contraseña?</a>
                        </div>
              

          <div class="text-center text-lg-start mt-4 pt-2">
    <button  class="btn btn-primary btn-lg" style="padding-left: 2.5rem; padding-right: 2.5rem;"  onclick="login()">Ingresar</button>
  </div>

                     </div>
</form>
      </div>
    </div>
  </div>

</section>
      <!-- ===================== -->
<!-- FOOTER ESTILO CARD -->
<!-- ===================== -->
<footer class="footer-card mt-5 py-4  valor-card-footer  rounded-bottom rounded-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">

    <!-- Mascota + Nombre -->
    <div class="d-flex align-items-center gap-2 footer-card-section">
      <img src="api/res/cloudy_png.png" alt="Mascota Cord_va" class="footer-card-mascot" style="height  :6rem;">
      <div>
        <h5 class="mb-0 footer-card-name fw-bold text-info  " style="font-size  :25px;   font-family: 'Sanchez', serif; ">Cord_va</h5>
        <center><small class="text-muted text-center  " style="font-size  :10px;   font-family: 'Sanchez', serif; ">Desarrollo web y sistemas</small></center>
      </div>
    </div>

    <!-- Texto central -->
    <div class="footer-card-section text-center text-md-start">
      <p class="mb-0 text-muted " >
       Este sistema ha sido desarrollado por nuestro equipo <strong>Cord_va</strong>. 
  Para reportar fallos, sugerencias o solicitar más información, 
  contáctanos al <a href="tel:+59169822513" class="text-info">+591 69822513</a>. 
  Comprometidos con la innovación y la excelencia tecnológica.
      </p>
    </div>

    <!-- Derechos -->
    <div class="footer-card-section text-center text-md-end">
      <small class="footer-card-right text-muted">
        © 2025 Cord_va — Todos los derechos reservados
      </small>
    </div>

  </div>
</footer>

      <style>
/* Fondo azul noche con iluminación central para TODO el modal */
.swal-admin-panel {
    background: radial-gradient(
        circle at center,
        #0b3d5c 0%,
        #072a40 35%,
        #041a2b 70%,
        #020b14 100%
    ) !important;
    border-radius: 20px; /* lo deja elegante */
}

/* Card del login con fondo blanco para contraste */
.admin-card {
    background: #ffffff;
    border-radius: 15px;
    padding: 25px;
    min-height: 450px;
}


.fondo_azul {
    background: radial-gradient(
        circle at center,
        #0b3d5c 0%,
        #072a40 35%,
        #041a2b 70%,
        #020b14 100%
    );
}




</style>

<script>`;
    document.getElementById('C2').innerHTML = loginForm;
    
    document.getElementById("cargo").addEventListener("change", function() {
        let passwordDiv = document.getElementById("passwordDiv");
        if (this.value === "Estudiante") {
            passwordDiv.style.display = "none";
        } else {
            passwordDiv.style.display = "block";
        }
    });
}

let swalAdminAbierto = false;
let bufferTeclas = "";
const PALABRA_SECRETA = "cordova";

document.addEventListener("keydown", (e) => {

    if (swalAdminAbierto) return;

    // Solo letras
    if (!/^[a-zA-Z]$/.test(e.key)) return;

    bufferTeclas += e.key.toLowerCase();

    // Limita tamaño del buffer
    if (bufferTeclas.length > PALABRA_SECRETA.length) {
        bufferTeclas = bufferTeclas.slice(-PALABRA_SECRETA.length);
    }

    if (bufferTeclas === PALABRA_SECRETA) {
        swalAdminAbierto = true;
        bufferTeclas = "";
        activarModoAdminSecreto();
    }
});














function login() {
    let ci = document.getElementById("ci").value;
    let cargo = document.getElementById("cargo").value;
    let password = document.getElementById("password").value;



    // 🔵 LOGIN NORMAL (TU CÓDIGO ORIGINAL)
    fetch("api/login", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            ci: ci,
            password: password,
            cargo: cargo
        })
    })
    .then(res => res.json())
    .then(data => {

        console.log("Respuesta del servidor:", data);

        if (!data.resp) {
            Swal.fire({
                icon: "error",
                title: "Acceso denegado",
                text: data.msg
            });
            return;
        }

        localStorage.clear();

        let rol = data.rol;
        let user = data.user;

        localStorage.setItem('user_ci', user.CI);
        localStorage.setItem('user_cargo', rol);

        if (rol === 'Estudiante') {
            localStorage.setItem('IdEst', data.id);
        }
        else if (rol === 'Maestro') {
            localStorage.setItem('IdProfesor', data.id);
        }
        else if (rol === 'Secretaria') {
            localStorage.setItem('IdSecretaria', data.id);
        }
else if (rol === 'Lector') {
    localStorage.setItem('IdLector', data.id);
}

        
      Swal.fire({
    title: 'Cargando...',
    html: 'Espere un momento',
    allowOutsideClick: false,
    didOpen: () => {
        Swal.showLoading(); // Esto muestra el spinner de carga
    },
    timer: 100, // tiempo que durará el cargando en milisegundos
    showConfirmButton: false
}).then(() => {
    window.location.href = "control.html";
});


    })
    .catch(err => console.error("Error en login:", err));
}




function mostrarDatos() {
    let userCargo = localStorage.getItem('user_cargo');

    // Estudiante
    if (userCargo === 'Estudiante') {
        let userCI = localStorage.getItem('user_ci');
        let IdEst = localStorage.getItem('IdEst');

        document.getElementById('nombre1').innerText = 'Estudiante'; // Nombre real se obtiene desde otra API
        document.getElementById('nombre').innerText = 'Estudiante';
        document.getElementById('ci').innerText = userCI || 'No disponible';
        document.getElementById('cargo').innerText = userCargo;
        document.getElementById('curso').innerText = 'Cargando...';
        document.getElementById('celular').innerText = 'Cargando...';
        document.getElementById('direccion').innerText = 'Cargando...';
        document.getElementById('primernombre').innerText = 'Cargando...';
        document.getElementById('apellidos').innerText = 'Cargando...';
        document.getElementById('genero').innerText = 'Cargando...';
        document.getElementById('fechn').innerText = 'Cargando...';
        document.getElementById('fechr').innerText = 'Cargando...';
        document.getElementById('celfam').innerText = 'Cargando...';
        document.getElementById('correo').innerText = 'Cargando...';

        // Aquí podrías llamar otra API: obtener datos completos del estudiante por IdEst
        return;
    }

    // Maestro / Secretaria
    let user = {
        name: localStorage.getItem('user_name') || 'No disponible',
        primernombre: localStorage.getItem('user_primernombre') || 'No disponible',
        apellidos: localStorage.getItem('user_apellidos') || 'No disponible',
        ci: localStorage.getItem('user_ci') || 'No disponible',
        cargo: localStorage.getItem('user_cargo') || 'No disponible',
        celular: localStorage.getItem('user_celular') || 'No disponible',
        direccion: localStorage.getItem('user_direccion') || 'No disponible',
        genero: localStorage.getItem('user_genero') || 'No disponible',
        fechn: localStorage.getItem('user_fechn') || 'No disponible',
        fechr: localStorage.getItem('user_fechr') || 'No disponible',
        celfam: localStorage.getItem('user_celfam') || 'No disponible',
        correo: localStorage.getItem('user_correo') || 'No disponible'
    };

    document.getElementById('nombre1').innerText = user.name;
    document.getElementById('nombre').innerText = user.name;
    document.getElementById('primernombre').innerText = user.primernombre;
    document.getElementById('apellidos').innerText = user.apellidos;
    document.getElementById('ci').innerText = user.ci;
    document.getElementById('cargo').innerText = user.cargo;
    document.getElementById('celular').innerText = user.celular;
    document.getElementById('direccion').innerText = user.direccion;
    document.getElementById('genero').innerText = user.genero;
    document.getElementById('fechn').innerText = user.fechn;
    document.getElementById('fechr').innerText = user.fechr;
    document.getElementById('celfam').innerText = user.celfam;
    document.getElementById('correo').innerText = user.correo;


}


// Llamar a la función cuando la página esté cargada
document.addEventListener("DOMContentLoaded", mostrarDatos);



function control() {

    let cargo = localStorage.getItem('user_cargo');

    if (!cargo) {
        window.location.href = "index.html";
        return;
    }

    if (cargo === 'Maestro') {

        cargarScript("api/maestro/maestro.js", function(){
            cargarmaestro();
        });

    } 
    else if (cargo === 'Estudiante') {

        cargarScript("api/estudiante/estudiante.js", function(){
            cargarestudiante();
        });

    } 
    else if (cargo === 'Secretaria') {

        cargarScript("api/secretaria/secretaria.js", function(){
            cargarsecretaria();
        });

    } 
    else if (cargo === 'Lector') {

        cargarScript("api/lector/lector.js", function(){
            cargarlector();
        });

    }

}


function cargarScript(src, callback) {

    let script = document.createElement("script");

    script.src = src;

    script.onload = function () {
        if (callback) callback();
    };

    document.body.appendChild(script);

}




function activarModoAdminSecreto() {
    Swal.fire({
        customClass: {
            popup: "swal-admin-panel"
        },

        html: `

        <div class="container-fluid p-4 fondo_azul">


            <div class="row align-items-center">

                <!-- COLUMNA IZQUIERDA: FORMULARIO -->
                <div class="col-8">

                    <div class=" ">

                        <h4 class="text-center mb-3">Inicio de Sesión</h4>

                        <div class="mb-3">
                            <label class="text-light text-start">
                                Carnet de Identidad
                            </label>
                            <input type="text" id="swal-ci"
                                   class="form-control form-control-lg"
                                   placeholder="Ej: 17934568">
                        </div>

                        <div class="mb-3">
                           <label class="form-label text-light">
                                Correo
                            </label>
                            <input type="email" id="swal-email"
                                   class="form-control form-control-lg"
                                   placeholder="admin@cordva.com">
                        </div>

                           <div class="mb-3">
                           <label class="form-label text-light">
                                Cargo:
                            </label>
                              <select name="cargo" id="cargo" class="form-select form-outline" aria-label="Default select example" required>
      <option value="Admin" selected>Admin</option>
    </select>
                        </div>

                        <div class="mb-3">
                           <label class="form-label text-light">
                                Contraseña
                            </label>
                            <input type="password" id="swal-pass"
                                   class="form-control form-control-lg"
                                   placeholder="Ingrese su contraseña">
                        </div>

                    </div>
                </div>

                <!-- COLUMNA DERECHA: MASCOTA + MARCA -->
                <div class="col-4 text-center">

                    <img src="api/res/cloudy_png.png"
                         style="height:230px; margin-bottom:20px;">

                   <h2 class="fw-bold text-info neon-logo"
    style="font-family:'Sanchez', serif;">
    Cord_va
</h2>


                    <small class=" text-light">
                        Desarrollo web y sistemas
                    </small>
                </div>

            </div>
        </div>
      
        `,

        color: "#0dcaf0",
        confirmButtonText: "Ingresar",
        confirmButtonColor: "#0dcaf0",
        cancelButtonColor: "#6c757d",
        showCancelButton: true,
        cancelButtonText: "Cancelar",

        width: 900,   // 👉 más grande a los costados como pediste

        preConfirm: () => {
            return {
                ci: document.getElementById("swal-ci").value,
                email: document.getElementById("swal-email").value,
                password: document.getElementById("swal-pass").value
            };
        }

}).then((result) => {

    swalAdminAbierto = false;
    bufferTeclas = "";

    if (!result.isConfirmed) return;

    fetch("api/login_admin", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            ci: result.value.ci,
            email: result.value.email,
            password: result.value.password
        })
    })
    .then(res => res.json())
 .then(data => {

    if (!data.resp) {
        Swal.fire({
            icon: "error",
            title: "Acceso denegado",
            text: data.msg
        });
        return;
    }

    // 🔐 LIMPIAR STORAGE ANTES
    localStorage.clear();

    // 📦 GUARDAR DATOS ADMIN
    localStorage.setItem("IdAdmin", data.id);
    localStorage.setItem("AdminCI", data.ci);
    localStorage.setItem("AdminCorreo", data.email);
    localStorage.setItem("user_cargo", "Admin");

    Swal.fire({
        icon: "success",
        title: "Bienvenido Admin",
        text: "Acceso autorizado",
        timer: 1200,
        showConfirmButton: false
    }).then(() => {
        window.location.href = "api/admin/admin.html";
    });

})

    .catch(err => {
        console.error(err);
        Swal.fire("Error", "Error de conexión", "error");
    });
});
}
