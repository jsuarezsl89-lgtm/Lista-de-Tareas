// Referencias al DOM
const inputNuevaTarea = document.querySelector('#nuevaTarea');
const btnAgregarTarea = document.querySelector('#agregarTarea');
const totalTareas = document.querySelector('#tareasAgregadas');
const tareasRealizadas = document.querySelector('#tareasRealizadas');
const listaDeTareas = document.querySelector('#listaDeTareas');



// Arreglo de tareas iniciales
const tareas = [
    {
        id: "T1",
        descripcion: "Responder consultas de clientes",
        estado: false
    },
    {
        id: "T2",
        descripcion: "Publicar contenido en redes sociales",
        estado: false
    },
    {
        id: "T3",
        descripcion: "Revisar stock de productos",
        estado: false
    }
];

// Función para renderizar la lista de tareas
function renderizarTareas() {
    listaDeTareas.innerHTML = ""; // limpia la lista

    tareas.forEach((tarea, index) => {
        const li = document.createElement("li");

        const id = document.createElement("p");
        id.textContent = tarea.id;

        const span = document.createElement("span");
        span.textContent = tarea.descripcion;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarea.estado;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "X";
        btnEliminar.classList.add("btn-eliminar");


        // Evento para eliminar la tarea
        btnEliminar.addEventListener("click", () => {
            tareas.splice(index, 1);
            renderizarTareas();
        });

        // Evento para cambiar el estado de la tarea
        checkbox.addEventListener("change", () => {
            tarea.estado = checkbox.checked;
            renderizarTareas();
        });

        if (tarea.estado === true) {
            // Tarea completada
            span.style.fontWeight = "bold";
            span.style.color = "#000";
            span.style.opacity = "1";
        } else {
            // Tarea no completada
            span.style.fontWeight = "bold";
            span.style.color = "#666";
            span.style.opacity = "0.8";
        }

        listaDeTareas.appendChild(li);
  
        li.appendChild(id);
        li.appendChild(span);
        li.appendChild(checkbox);
        li.appendChild(btnEliminar);
    });

    // Contador de tareas agregadas
    tareasAgregadas.textContent = "Agregadas: " + tareas.length;

    // Contador de tareas realizadas
    const realizadas = tareas.filter(tarea => tarea.estado === true);
    tareasRealizadas.textContent = "Realizadas: " + realizadas.length;
}

// Evento para agregar nueva tarea
btnAgregarTarea.addEventListener("click", () => {
    const textoTarea = inputNuevaTarea.value;

    if (textoTarea === "") return;

    const nuevaTarea = {
        id: "T" + (tareas.length + 1),
        descripcion: textoTarea,
        estado: false
    };

    tareas.push(nuevaTarea);
    inputNuevaTarea.value = "";
    renderizarTareas();
});

// Mostrar tareas iniciales al cargar la página
renderizarTareas();
