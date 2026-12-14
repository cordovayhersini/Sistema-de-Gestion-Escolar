
/*ESTUDIANTEEEE*/


function cargarestudiante(){
let TK=`
    <section class="d-flex">

   <!-- Menú a la izquierda -->
      <div class="bg-info text-white p-3 shadow menu-lateral" style="height: 100vh;">
        <ul class="list-unstyled">
         <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="control.html">
                <img src="api/res/est.png" alt="Maestro">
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
            <a class="text-dark w-100 mb-2 nav-link" onclick="asistenciaestudiante()">
                <img src="api/res/asistencia.png" alt="Asistencia">
                <span>Asistencia</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#">
               <img src="api/res/kardex.png" alt="Kardex">
               <span>Kardex</span>
            </a>
          </li>
          <li class="nav-item mb-3">
            <a class="text-dark w-100 mb-2 nav-link" href="#">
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
     <h5 id="nombre">Cargando..</h5>

            <h5>|</h5>
            <h5 id="curso"></h5>
          </div>
        </section>
        <div id="contenido-maestro">
    <div class="contenido-fijo col-lg-6 ">
          <h1 class="titulo-bienvenida">Bienvenido </h1>
   
<div class="card d-flex mb-3" style="width: 18rem;">
  <div class="card-body mb-3">
    <h6 class="card-subtitle mb-2 text-muted">Nombre:</h6>

    <h5 class="card-title" id="nombre1">Cargando...</h5>

  </div>
</div>

<div class="card d-flex  mb-3" style="width: 18rem;">
  <div class="card-body mb-3">
    <h6 class="card-subtitle mb-2 text-muted materias-title">Materias :</h6>
   <h5 id="materias">No estás inscrito en ninguna materia.</h5>
  </div>
</div>

<div class="card d-flex  mb-3" style="width: 18rem;">
  <div class="card-body mb-3">
    <h6 class="card-subtitle mb-2 text-muted">CI :</h6>
    <h5 class="card-title" id="ci"></h5>
  </div>
</div>

<div class="card d-flex  mb-3" style="width: 18rem;">
  <div class="card-body mb-3">
    <h6 class="card-subtitle mb-2 text-muted">Cargo:</h6>
    <h5 class="card-title" id="cargo">Cargando..</h5>
  </div>
</div>
    
<div class="card d-flex  mb-3" style="width: 18rem;">
  <div class="card-body mb-3">
    <h6 class="card-subtitle mb-2 text-muted">Curso :</h6>
    <h5 class="card-title" id="curso1">Cargando..</h5>
  </div>
</div>


  </div>
</div>
 <div class="col-md-8 col-xl-5 col-lg-8 imagen-estudiante">
    <img src="api/res/est21.png" class="img-fluid" alt="Sample image">
</div>
        </div>
      </div>
      </div>

   </section>


`;

    document.getElementById('C1').innerHTML = TK;


    // Recuperar el nombre y apellido del localStorage
    let userName = localStorage.getItem('user_name'); // "Nombre Apellido"
    if (userName) {
        // Asignar el nombre y apellido al elemento con id 'nombre1'
        document.getElementById('nombre1').innerText = userName;
        document.getElementById('nombre').innerText = userName;
       


    } else {
        document.getElementById('nombre1').innerText = "Datos no disponibles";
        document.getElementById('nombre').innerText = "Datos no disponibles";


    }

    // Si también deseas mostrar otros datos, como el cargo, puedes hacerlo así:
    let userCargo = localStorage.getItem('user_cargo'); // "Maestro"
    let userMateria = localStorage.getItem('user_materia'); // "Maestro"
    let userCurso = localStorage.getItem('user_curso'); // "Maestro"



    if (userCargo) {
        document.getElementById('cargo').innerText = userCargo;
        //document.getElementById('materia1').innerText = userMateria;
        //document.getElementById('materiasz').innerText = userMateria;
        document.getElementById('curso').innerText = userCurso;
        document.getElementById('curso1').innerText = userCurso;




    } else {
        document.getElementById('cargo').innerText = "No disponible";
       // document.getElementById('materiasz').innerText = userMateria;


    }

  // Obtener las materias del estudiante desde la API
 let userCI = localStorage.getItem('user_ci');

fetch('api/materias', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({ ci: userCI })
})
.then(response => response.json())
.then(data => {
    let materiasList = document.getElementById('materias');
    materiasList.innerHTML = ''; // Limpiar la lista antes de agregar nuevos elementos

    if (data.resp && data.materias && data.materias.length > 0) {
        data.materias.forEach(materia => {
            let li = document.createElement('li');
            li.classList.add('list-group-item');
            li.innerText = materia; // 'materia' ya es el nombre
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

}
/*estudiante*/

function notasestudiante() {
    let tablaNotas = `

        <br></br>
        <br></br>

        <div class="container mt-4">
            <h2 class="text-center mb-3">Notas Materia</h2>
            <div class="table-responsive">
                <table class="table table-bordered text-center">
                    <thead class="thead-dark">
                        <tr>
                            <th>Materia</th>
                            <th>Primer Trimestre</th>
                            <th>Segundo Trimestre</th>
                            <th>Tercer Trimestre</th>
                            <th>Promedio Final</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Matemáticas</td>
                            <td>85</td>
                            <td>90</td>
                            <td>88</td>
                            <td>87.6</td>
                        </tr>
                        <tr>
                            <td>Lenguaje</td>
                            <td>80</td>
                            <td>85</td>
                            <td>82</td>
                            <td>82.3</td>
                        </tr>
                        <tr>
                            <td>Computación</td>
                            <td>95</td>
                            <td>98</td>
                            <td>97</td>
                            <td>96.6</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="container d-flex justify-content-end gap-2">
<button class="btn btn-warning px-4 py-2 rounded-pill  shadow-sm me-2">
  Guardar
</button>

<!-- Botón Modificar -->
<button class="btn btn-primary text-light px-4 py-2 rounded-pill  shadow-sm">
  Modificar
</button>
    </div>
        </div>
    `;

    // Reemplazar el contenido de "contenido-maestro" con la tabla
    document.getElementById('contenido-maestro').innerHTML = tablaNotas;
     document.querySelector('.imagen-estudiante').style.display = 'none';
}



function asistenciaestudiante() {
    let tablaNotas = `


        <br></br>
        <br></br>

        <div class="container mt-4">
            <h2 class="text-center mb-3">Asistencia</h2>
   
 <div class="container d-flex justify-content gap-2">

          <select class="form-select" aria-label="Default select example" style="width:180px;">
  <option selected>Seleccione Mes </option>
  <option value="1">Febrero</option>
  <option value="2">Marzo</option>
  <option value="3">Abril</option>
</select>
<select class="form-select" aria-label="Default select example" style="width:180px;">
  <option selected>Seleccione Materia </option>
  <option value="1">Matemáticas</option>
  <option value="2">Lenguaje</option>
  <option value="3">Musica</option>
</select>
</div>

<br>
            <div class="table-responsive">
                <table class="table table-bordered text-center">
                    <thead class="thead-dark">
        
                        <tr>
                            <th height="40px">Estudiante:</th>
                            <th>13/03/2025</th>
                            <th>13/03/2025</th>
                            <th>13/03/2025</th>
                            <th>13/03/2025</th>
                        </tr>

                    </thead>
                    <tbody>
                        <tr>
                            <td>Juan Perez Perita</td>
                        <td><input type="text" value="" class="nota text-center" style="width : 30px; border:none;"></td>
                        <td><input type="text" value="" class="nota text-center" style="width : 30px; border:none;"></td>
                        <td><input type="text" value="" class="nota text-center" style="width : 30px; border:none;"></td>
                        <td><input type="text" value="" class="nota text-center" style="width : 30px; border:none;"></td>
                        </tr>

                        <tr>
                            <td>Pedro Pascal</td>
                            <td>P</td>
                            <td>F</td>
                            <td>A</td>
                            <td>82.3</td>
                        </tr>
                        <tr>
                            <td>Computación</td>
                            <td>P</td>
                            <td>P</td>
                            <td>P</td>
                            <td>P</td>
                        </tr>
                    </tbody>
                </table>
            </div>
         <div class="mt-auto  py-3">
    <div class="container d-flex justify-content-end gap-2">
<button class="btn btn-warning px-4 py-2 rounded-pill  shadow-sm me-2">
  Guardar
</button>


<!-- Botón Modificar -->
<button class="btn btn-primary text-light px-4 py-2 rounded-pill  shadow-sm">
  Modificar
</button>
    </div>
  </div>

        </div>
    `;

    // Reemplazar el contenido de "contenido-maestro" con la tabla
    document.getElementById('contenido-maestro').innerHTML = tablaNotas;
     document.querySelector('.imagen-maestro').style.display = 'none';
}






function cuenta()
{

let TK=`
<div class="container mt-4">
        <h2 class="text-center mb-3">Tabla de Calificaciones</h2>

        <div class="table-responsive">
            <table class="table custom-table text-center">
                <thead>
                    <tr>
                        <th class="subject-header">Materia</th>
                        <th class="vertical-header">Primer Trimestre</th>
                        <th class="vertical-header">Segundo Trimestre</th>
                        <th class="vertical-header">Tercer Trimestre</th>
                        <th class="vertical-header">Promedio Final</th>
                        <th class="subject-header">Estado</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="subject-header">Matemáticas</td>
                        <td>15</td>
                        <td>10</td>
                        <td>60</td>
                        <td>52</td>
                        <td class="text-danger">Reprobado</td>
                    </tr>
                    <tr>
                        <td class="subject-header">Lenguaje</td>
                        <td>15</td>
                        <td>10</td>
                        <td>60</td>
                        <td>52</td>
                        <td class="text-danger">Reprobado</td>
                    </tr>
                    <tr>
                        <td class="subject-header">Computación</td>
                        <td>15</td>
                        <td>10</td>
                        <td>60</td>
                        <td>52</td>
                        <td class="text-danger">Reprobado</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>


`
    document.getElementById('C1').innerHTML = TK;


}
window.cargarestudiante = cargarestudiante;
