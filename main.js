 /*
    Cargar comidas en memoria desde el JSON
*/
let personajes = [];
fetch('https://potterapi-fedeperin.vercel.app/es/characters')          // Ruta al archivo JSON
  .then(response => response.json())  // Convertir la respuesta en JSON
  .then(data => {                     // Aquí tienes acceso al JSON en formato de objeto JS
    console.log('Personajes cargados desde API:', data);
    personajes = data;
    mostrarPersonajes(personajes);
    cargarOpcionesFiltros();
  })
  .catch(error => {
    console.error('Error al cargar la API:', error);
  });

  const personajesContainer = document.getElementById('personajesContainer');
 
  function mostrarPersonajes(lista = personajes) { 
        personajesContainer.innerHTML = "";
  
      lista.forEach ( personaje =>  {
      const casa = personaje.hogwartsHouse || "Sin casa";
      const foto = personaje.image || "https://via.placeholder.com/300x400?text=Sin+Foto";
        
        personajesContainer.innerHTML += `
       <article class="card">
        <img src="${foto}" alt="${personaje.fullName}">
        <h2>${personaje.fullName}</h2>
        <span class="casa">${casa}</span>
        <p><strong>Apodo:</strong> ${personaje.nickname || "-"}</p>
        <p><strong>Actor:</strong> ${personaje.interpretedBy || "Desconocido"}</p>
        <p><strong>Nacimiento:</strong> ${personaje.birthdate || "Desconocido"}</p>
      </article>
    `;
  });
}

 
  const agregarPersonajeForm = document.getElementById("agregarPersonajeForm");

  agregarPersonajeForm.addEventListener("submit", (event) => {
    event.preventDefault();
  
    let nuevaPersonaje = {
      fullName: event.target.nombre.value,
      hogwartsHouse: event.target.casa.value,
      nickname: event.target.apodo.value,
      interpretedBy: event.target.actor.value,
      birthdate: event.target.nacimiento.value,
      image: event.target.imagen.value 
    };
  
    personajes.push(nuevaPersonaje);
    mostrarPersonajes(personajes);
    cargarOpcionesFiltros();
    alert("Su personaje fue guardado");
    event.target.reset();
  });
 
  const filtroCasa = document.getElementById("filtroCasa")
  const filtroActor = document.getElementById("filtroActor")
  const busqueda = document.getElementById("buscador")

   function filtrar() {
    let personajesFiltrados = personajes.filter(personaje =>{
      const coincideCasa = filtroCasa.value === "" ||personaje.hogwartsHouse === filtroCasa.value; 
      const coincideActor = filtroActor.value === "" ||personaje.interpretedBy === filtroActor.value; 
           return coincideCasa && coincideActor;
  }); 
   
   mostrarPersonajes(personajesFiltrados)
  }
  
  function buscar() {
    let texto = busqueda.value.toLowerCase();
    let personajesFiltrados = personajes.filter(personaje => {
      return personaje.fullName.toLowerCase().includes(texto) ||
            (personaje.interpretedBy && personaje.interpretedBy.toLowerCase().includes(texto)) ||
            (personaje.hogwartsHouse && personaje.hogwartsHouse.toLowerCase().includes(texto));
 });
  mostrarPersonajes(personajesFiltrados);
}
    
  filtroCasa.addEventListener("change", filtrar)
  filtroActor.addEventListener("change", filtrar)
  busqueda.addEventListener("input", buscar)

  function cargarOpcionesFiltros () {
    filtroCasa.innerHTML= '<option value=""> Todas las casas </option> '
    filtroActor.innerHTML= '<option value=""> Todos los actores </option> '
    let listaCasas= [];
    let listaActores= [];
  
         personajes.forEach(item => {
       if (item.hogwartsHouse && !listaCasas.includes(item.hogwartsHouse)) {
      listaCasas.push(item.hogwartsHouse);
    }

     if (item.interpretedBy && !listaActores.includes(item.interpretedBy)) {
      listaActores.push(item.interpretedBy);
    }
  });
    
  listaCasas.forEach(casa =>{
  filtroCasa.innerHTML += `<option value="${casa}">${casa}</option>`;
}); 

  listaActores.forEach(actor => {
  filtroActor.innerHTML += `<option value="${actor}">${actor}</option>`;
 });
}
