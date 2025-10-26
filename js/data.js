//data.js
// Datos de prueba para el sistema
const demoData = {
  // Usuarios de prueba
  users: [
    { id: 1, name: "Ana García", email: "estudiante@uleam.edu.ec", password: "123456", role: "estudiante" },
    { id: 2, name: "Carlos López", email: "tutor@uleam.edu.ec", password: "123456", role: "tutor" },
    { id: 3, name: "María Rodríguez", email: "admin@uleam.edu.ec", password: "123456", role: "administrador" },
    { id: 4, name: "Juan Pérez", email: "juan@uleam.edu.ec", password: "123456", role: "estudiante" },
    { id: 5, name: "Laura Martínez", email: "laura@uleam.edu.ec", password: "123456", role: "tutor" }
  ],
  
  // Estudiantes con temas
  estudiantes: [
    { id: 1, name: "Ana García", email: "estudiante@uleam.edu.ec", tema: "Sistema de gestión académica", tutor: "Carlos López" },
    { id: 4, name: "Juan Pérez", email: "juan@uleam.edu.ec", tema: "Plataforma de e-learning", tutor: "Laura Martínez" }
  ],
  
  // Tutores disponibles
  tutores: [
    { id: 2, name: "Carlos López", email: "tutor@uleam.edu.ec" },
    { id: 5, name: "Laura Martínez", email: "laura@uleam.edu.ec" }
  ],
  
  // Tareas creadas
  tareas: [
    { id: 1, titulo: "Avance del capítulo 2", descripcion: "Realizar un resumen del capítulo 2 del libro de texto", fase: "Desarrollo", fechaLimite: "2023-12-15", hora: "23:59" },
    { id: 2, titulo: "Propuesta de proyecto", descripcion: "Entregar la propuesta inicial del proyecto de grado", fase: "Propuesta", fechaLimite: "2023-11-30", hora: "18:00" }
  ],
  
  // Solicitudes de tutoría
  solicitudesTutoria: [
    { id: 1, estudiante: "Ana García", titulo: "Dudas sobre el capítulo 3", fecha: "2023-11-20", hora: "10:00", estado: "pendiente" },
    { id: 2, estudiante: "Juan Pérez", titulo: "Revisión de propuesta", fecha: "2023-11-22", hora: "14:30", estado: "confirmada" }
  ],
  
  // Entregas de estudiantes
  entregas: [
    { id: 1, estudiante: "Ana García", fase: "Propuesta", descripcion: "Primera entrega de la propuesta", fecha: "2023-11-10", archivo: "propuesta_ana.pdf", estado: "revisión" },
    { id: 2, estudiante: "Juan Pérez", fase: "Desarrollo", descripcion: "Avance del desarrollo", fecha: "2023-11-15", archivo: "desarrollo_juan.zip", estado: "aprobada" }
  ],
  
  // Notificaciones
  notificaciones: {
    estudiante: [
      { id: 1, tipo: "nueva_tarea", mensaje: "Nueva tarea asignada: Avance del capítulo 2", fecha: "2023-11-10", leida: false },
      { id: 2, tipo: "recordatorio", mensaje: "Recordatorio: Tu tutoría está programada para mañana", fecha: "2023-11-19", leida: true }
    ],
    tutor: [
      { id: 1, tipo: "solicitud_tutoria", mensaje: "Ana García ha solicitado una tutoría", fecha: "2023-11-18", leida: false },
      { id: 2, tipo: "nueva_entrega", mensaje: "Juan Pérez ha subido una nueva entrega", fecha: "2023-11-15", leida: true }
    ]
  }
};

// Guardar datos en localStorage si no existen
if (!localStorage.getItem('uleamData')) {
  localStorage.setItem('uleamData', JSON.stringify(demoData));
}

// Función para obtener datos
function getData() {
  return JSON.parse(localStorage.getItem('uleamData') || '{}');
}

// Función para guardar datos
function saveData(data) {
  localStorage.setItem('uleamData', JSON.stringify(data));
}