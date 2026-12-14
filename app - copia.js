
function index()
{	let TK=`

	<body class="bg-white text-dark">

<!-- Navbar transparente -->
<nav class="navbar navbar-expand-lg navbar-dark fixed-top bg-transparent  rounded-bottom-2">
    <div class="container d-flex align-items-center">
        <div class="logo-container">
            <a class="navbar-brand" href="#">
                <img src="api/res/logo1.png" alt="Logo" class="logo">
            </a>
        </div>

        <!-- Menú visible en pantallas grandes -->
        <div class="collapse navbar-collapse d-none d-lg-flex" id="navbarNav">
            <ul class="navbar-nav ms-auto">
                <li class="nav-item">
                  <a class="nav-link text-dark" href="inicio.html" >Inicio</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-dark" href="#">Novedades</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-dark" href="#">Nosotros</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-dark" href="#">Comunicados</a>
                </li>
            </ul>
        </div>

        <!-- Botón de menú Offcanvas visible solo en pantallas pequeñas -->
        <button class="navbar-toggler d-lg-none border-light bg-info rounded-5" type="button" data-bs-toggle="offcanvas" data-bs-target="#navbarOffcanvas" aria-controls="navbarOffcanvas">
            <span class="navbar-toggler-icon "></span>
        </button>
    </div>
</nav>

<!-- Imagen de portada con semicírculo en la parte inferior -->
<image src="api/res/001.jpg" class="img-fluid shadow" alt="Responsive image" style="clip-path: ellipse(90% 90% at 50% 0%); margin-top: -50px;">
</image>

<!-- Sección debajo de la imagen de portada -->
<section class="container mt-5 ">
<h2 class="text-center mb-4">Unidad Educativa Walter Alpire Duran</h2>

    <p class="text-center">En el Colegio Walter Alpire Durán, nos enorgullece ofrecer una educación integral basada en valores fundamentales que forman a nuestros estudiantes no solo en el ámbito académico, sino también como personas responsables y comprometidas con su entorno.</p>
    <br></br>
    <h2 class="text-center mb-4">Nuestros Valores</h2>
    <div class="row">
        <div class="col-md-4 text-center">
            <h3>Respeto</h3>
            <p>Fomentamos un ambiente de convivencia armónica donde cada miembro de la comunidad educativa es tratado con dignidad y consideración.</p>
        </div>
        <div class="col-md-4 text-center">
            <h3>Responsabilidad</h3>
            <p>Inculcamos en nuestros estudiantes el sentido de compromiso, alentándolos a ser conscientes de sus acciones y sus consecuencias.</p>
        </div>
        <div class="col-md-4 text-center">
            <h3>Honestidad</h3>
            <p>Creemos en la importancia de la transparencia y la sinceridad, pilares que promueven la confianza y la integridad en todas las interacciones.</p>
        </div>
    </div>
    <div class="row mt-4">
        <div class="col-md-4 text-center">
            <h3>Puntualidad</h3>
            <p>Valoramos el respeto por el tiempo de los demás, enseñando a nuestros estudiantes que la puntualidad es clave para alcanzar el éxito personal y académico.</p>
        </div>
        <div class="col-md-4 text-center">
            <h3>Disciplina</h3>
            <p>La disciplina es esencial para mantener el enfoque y el orden, contribuyendo a un ambiente de aprendizaje óptimo y al desarrollo de habilidades esenciales para la vida.</p>
        </div>
        <div class="col-md-4 text-center">
            <h3>Compañerismo</h3>
            <p>En nuestro colegio, cultivamos la colaboración y el trabajo en equipo, ya que creemos que el apoyo mutuo es la base para crecer juntos.</p>
        </div>
    </div>
    <div class="row mt-4">
        <div class="col-md-12 text-center">
            <h3>Voluntad</h3>
            <p>Impulsamos la perseverancia y la voluntad de superación, enseñando a nuestros estudiantes a enfrentar desafíos con determinación y a nunca rendirse.</p>
        </div>
    </div>
</section>

<!-- Menú lateral (Offcanvas) en pantallas pequeñas -->
<div class="offcanvas offcanvas-start bg-dark rounded-end-5" tabindex="-1" id="navbarOffcanvas" aria-labelledby="navbarOffcanvasLabel">
    <div class="offcanvas-header">
        <h5 class="offcanvas-title text-light text-center" id="navbarOffcanvasLabel">Menú</h5>
        <button type="button" class="btn-close btn-danger" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">
        <ul class="navbar-nav">
            <li class="nav-item">
                <a class="nav-link text-light"  href="inicio.html">Inicio</a>
            </li>
            <li class="nav-item">
                <a class="nav-link text-light" href="#">Novedades</a>
            </li>
            <li class="nav-item">
                <a class="nav-link text-light" href="#">Nosotros</a>
            </li>
            <li class="nav-item">
                <a class="nav-link text-light" href="#">Comunicados</a>
            </li>
        </ul>
    </div>
</div>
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
<style>
    .logo-container {
        height: 60px; /* Mantiene la navbar compacta */
        display: flex;
        align-items: center;
    }

    .logo {
        max-width: 150px;
        max-height: 80px;
        object-fit: contain;
        transition: all 0.3s ease-in-out;
        filter: drop-shadow(0px 4px 6px rgba(0, 0, 0, 0.3)); /* Sombra difusa */
    }

    .logo:hover {
        filter: drop-shadow(0px 6px 8px rgba(0, 0, 0, 0.5)) brightness(1.2); /* Efecto hover */
        transform: scale(1.1); /* Aumenta el tamaño del logo */
    }

    /* Navbar transparente */
    .navbar {
        background-color: rgba(0, 0, 0, 1); /* Fondo transparente oscuro */
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1;
        border-radius: 0 0 15px 15px;
    }

    /* Efecto hover en los enlaces */
    .navbar-nav .nav-link {
        transition: all 0.3s ease-in-out;
        color: white;
        font-size: 20px;
    }

    .navbar-nav .nav-link:hover {
        color:rgb(11, 248, 248)  !important; /* Rojo brillante en hover */
        font-size: 25px;
        transform: scale(1.1);
        border-color:black;
    }

    /* Navbar toggler con bordes amarillos */
    .navbar-toggler:hover {
        transform: scale(1.1);
    }
    .navbar-toggler {
        padding: 8px 15px;
        background-color: transparent;
        transition: all 0.3s ease-in-out;
    }

    /* Imagen con el clip-path */
    img.img-fluid {
        position: relative;
        width: 100%;
        height: auto;
    }
    body
    {
        font-family: 'TheStudentsTeacher', sans-serif;
        background-color: rgb(255,255,255);
        background: radial-gradient(circle, rgba(255,255,255,1) 48%, rgba(201,201,204,1) 100%);
    }

    @font-face {
        font-family: 'TheStudentsTeacher';
        src: url('api/res/Coolvetica Rg.otf') format('truetype');
    }
    .navbar {
    background-color: rgba(0, 0, 0, 1); /* Color inicial (negro) */
    transition: background-color 0.3s ease-in-out;
}
.navbar.scrolled {
    background-color: var(--bs-info) !important; /* Color azul de bg-info */
}

</style>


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
    inicio();
});

function inicio() {
    let TK = `
    <header class="bg-primary text-white p-3">
        <nav class="container d-flex justify-content-between">
            <a class='axico34 btn btn-light'>Inicio</a>
            <a class='axico35 btn btn-light'>Contacto</a>
        </nav>
    </header>
    <main class="container text-center mt-4">
        <section id='C2'>
            <button class='btn btn-success m-2' onclick="login()">Iniciar</button>
            <button class='btn btn-info m-2' onclick="userfrm()">Registro</button>
        </section>
    </main>`;
    document.getElementById('C1').innerHTML = TK;
}

function login() {
    let ci = prompt("Ingrese su CI:");
    let password = prompt("Ingrese su contraseña:");
    let cargo = prompt("Ingrese su cargo:");

    fetch("api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `ci=${encodeURIComponent(ci)}&password=${encodeURIComponent(password)}&cargo=${encodeURIComponent(cargo)}`
    })
    .then(response => response.json())
    .then(data => {
        console.log("Respuesta del servidor:", data);
        if (data.resp) {
            alert(`Bienvenido ${data.Nombre} ${data.Apellido}`);
        } else {
            alert(data.msg);
        }
    })

}

function userfrm() {
    alert("Formulario de registro aún no implementado.");
}
