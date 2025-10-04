// ================================
// Gestión de Reservas Culturales
// CRUD con Validaciones
// ================================

// Array donde se almacenarán las reservas
let reservas = [];

// Variable para controlar si estamos editando
let idEditando = null;

// Elementos del DOM
const formReserva = document.getElementById("formReserva");
const tablaReservas = document.querySelector("#tablaReservas tbody");

// ================================
// Función de validación del formulario
// ================================
function validarFormulario(nombre, matricula, actividad, fecha) {
    // Validar campos vacíos
    if (!nombre || !matricula || !actividad || !fecha) {
        alert("⚠️ Todos los campos son obligatorios.");
        return false;
    }

    // ✅ Validar que el nombre solo contenga letras y espacios
    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    if (!regexNombre.test(nombre)) {
        alert("⚠️ El nombre solo puede contener letras y espacios.");
        return false;
    }

    // Validar matrícula: 8 caracteres alfanuméricos
    const regexMatricula = /^[A-Za-z0-9]{8}$/;
    if (!regexMatricula.test(matricula)) {
        alert("⚠️ La matrícula debe tener exactamente 8 caracteres alfanuméricos.");
        return false;
    }

    // Validar fecha actual o futura
    const hoy = new Date().toISOString().split("T")[0];
    if (fecha < hoy) {
        alert("⚠️ La fecha debe ser hoy o una futura.");
        return false;
    }

    return true; // Si todo pasa, se aprueba
}

// ================================
// Evento submit del formulario
// ================================
formReserva.addEventListener("submit", function(e) {
    e.preventDefault(); 
    
    // Capturar valores del formulario
    const nombre = document.getElementById("nombre").value.trim();
    const matricula = document.getElementById("matricula").value.trim();
    const actividad = document.getElementById("actividad").value;
    const fecha = document.getElementById("fecha").value;

    // Validación antes de guardar
    if (!validarFormulario(nombre, matricula, actividad, fecha)) {
        return;
    }

    if (idEditando) {
        // ================================
        // MODO EDICIÓN
        // ================================
        reservas = reservas.map(reserva => 
            reserva.id === idEditando 
            ? { ...reserva, nombre, matricula, actividad, fecha }
            : reserva
        );
        idEditando = null; // Salimos del modo edición
    } else {
        // ================================
        // MODO CREACIÓN
        // ================================
        const nuevaReserva = {
            id: Date.now(), // ID único
            nombre,
            matricula,
            actividad,
            fecha
        };
        reservas.push(nuevaReserva);
    }

    // Mostrar reservas actualizadas en la tabla
    mostrarReservas();

    // Limpiar formulario
    formReserva.reset();
});

// ================================
// Función para mostrar reservas
// ================================
function mostrarReservas() {
    // Limpiar contenido de la tabla
    tablaReservas.innerHTML = "";

    reservas.forEach(reserva => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${reserva.nombre}</td>
            <td>${reserva.matricula}</td>
            <td>${reserva.actividad}</td>
            <td>${reserva.fecha}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editarReserva(${reserva.id})">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="eliminarReserva(${reserva.id})">Eliminar</button>
            </td>
        `;

        tablaReservas.appendChild(fila);
    });
}

// ================================
// Función para eliminar una reserva
// ================================
function eliminarReserva(id) {
    if (confirm("¿Seguro que deseas eliminar esta reserva?")) {
        reservas = reservas.filter(reserva => reserva.id !== id);
        mostrarReservas();
    }
}

// ================================
// Función para editar una reserva
// ================================
function editarReserva(id) {
    const reserva = reservas.find(r => r.id === id);

    // Cargar valores al formulario
    document.getElementById("nombre").value = reserva.nombre;
    document.getElementById("matricula").value = reserva.matricula;
    document.getElementById("actividad").value = reserva.actividad;
    document.getElementById("fecha").value = reserva.fecha;

    // Guardamos el ID en modo edición
    idEditando = id;
}

