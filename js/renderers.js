//renderers.js
// Funciones para renderizar datos en las páginas
class DataRenderer {
  // Renderizar tabla de estudiantes
  static renderEstudiantesTable() {
    const data = getData();
    const tableBody = document.querySelector('#tabla-estudiantes tbody');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    data.estudiantes.forEach(estudiante => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${estudiante.name}</td>
        <td>${estudiante.email}</td>
        <td>${estudiante.tema || 'Sin tema asignado'}</td>
        <td>${estudiante.tutor || 'Sin tutor asignado'}</td>
      `;
      tableBody.appendChild(row);
    });
  }
  
  // Renderizar resumen del admin
  static renderAdminResumen() {
    const resumenContainer = document.getElementById('admin-resumen');
    if (!resumenContainer) return;
    
    const data = getData();
    
    resumenContainer.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
        <div class="card summary-card">
          <div class="summary-number">${data.estudiantes.length}</div>
          <div class="summary-label">Estudiantes</div>
        </div>
        <div class="card summary-card">
          <div class="summary-number">${data.tutores.length}</div>
          <div class="summary-label">Tutores</div>
        </div>
        <div class="card summary-card">
          <div class="summary-number">${data.tareas.length}</div>
          <div class="summary-label">Tareas Activas</div>
        </div>
        <div class="card summary-card">
          <div class="summary-number">${data.solicitudesTutoria.filter(s => s.estado === 'pendiente').length}</div>
          <div class="summary-label">Tutorías Pendientes</div>
        </div>
      </div>
    `;
  }
  
  // Renderizar notificaciones para estudiante
  static renderNotificacionesEstudiante() {
    const container = document.getElementById('estudiante-notificaciones');
    if (!container) return;
    
    const data = getData();
    const notificaciones = data.notificaciones.estudiante;
    
    if (notificaciones.length === 0) {
      container.innerHTML = '<p>No hay notificaciones nuevas.</p>';
      return;
    }
    
    let html = '<div class="notificaciones-list">';
    
    notificaciones.forEach(notif => {
      html += `
        <div class="notificacion-item ${notif.leida ? 'leida' : ''}">
          <div class="notificacion-header">
            <strong>${notif.tipo.replace('_', ' ').toUpperCase()}</strong>
            <span class="notificacion-fecha">${notif.fecha}</span>
          </div>
          <div class="notificacion-mensaje">${notif.mensaje}</div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Renderizar notificaciones para tutor
  static renderNotificacionesTutor() {
    const container = document.getElementById('tutor-notificaciones');
    if (!container) return;
    
    const data = getData();
    const notificaciones = data.notificaciones.tutor;
    
    if (notificaciones.length === 0) {
      container.innerHTML = '<p>No hay notificaciones nuevas.</p>';
      return;
    }
    
    let html = '<div class="notificaciones-list">';
    
    notificaciones.forEach(notif => {
      html += `
        <div class="notificacion-item ${notif.leida ? 'leida' : ''}">
          <div class="notificacion-header">
            <strong>${notif.tipo.replace('_', ' ').toUpperCase()}</strong>
            <span class="notificacion-fecha">${notif.fecha}</span>
          </div>
          <div class="notificacion-mensaje">${notif.mensaje}</div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Renderizar tareas activas para estudiante
  static renderTareasActivas() {
    const container = document.getElementById('tareas-activas');
    if (!container) return;
    
    const data = getData();
    
    if (data.tareas.length === 0) {
      container.innerHTML = '<p>No hay tareas activas en este momento.</p>';
      return;
    }
    
    let html = '<div class="tareas-list">';
    
    data.tareas.forEach(tarea => {
      const fechaLimite = new Date(`${tarea.fechaLimite}T${tarea.hora}`);
      const hoy = new Date();
      const estado = fechaLimite < hoy ? 'atrasado' : 'en-progreso';
      
      html += `
        <div class="tarea-item">
          <div class="tarea-header">
            <h3>${tarea.titulo}</h3>
            <span class="status ${estado}">${estado === 'atrasado' ? 'Atrasado' : 'En progreso'}</span>
          </div>
          <div class="tarea-descripcion">
            <p><strong>Descripción:</strong> ${tarea.descripcion}</p>
            <p><strong>Fase:</strong> ${tarea.fase}</p>
            <p><strong>Fecha límite:</strong> ${tarea.fechaLimite} a las ${tarea.hora}</p>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Renderizar solicitudes de tutoría para estudiante
  static renderSolicitudesTutoriaEstudiante() {
    const container = document.getElementById('mis-solicitudes');
    if (!container) return;
    
    const data = getData();
    const user = authManager.getUser();
    const solicitudes = data.solicitudesTutoria.filter(s => s.estudiante === user.name);
    
    if (solicitudes.length === 0) {
      container.innerHTML = '<p>No has realizado solicitudes de tutoría.</p>';
      return;
    }
    
    let html = '<div class="tutorias-list">';
    
    solicitudes.forEach(solicitud => {
      html += `
        <div class="tutoria-item">
          <div class="tutoria-fecha">
            <strong>${solicitud.fecha}</strong>
            <div>${solicitud.hora}</div>
          </div>
          <div class="tutoria-info">
            <div><strong>${solicitud.titulo}</strong></div>
            <div class="tutoria-lugar">Estado: ${solicitud.estado}</div>
          </div>
          <div class="tutoria-actions">
            <button class="btn btn-small ${solicitud.estado === 'pendiente' ? 'secondary' : 'primary'}">
              ${solicitud.estado === 'pendiente' ? 'Pendiente' : 'Confirmada'}
            </button>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Renderizar entregas para estudiante
  static renderEntregasEstudiante() {
    const container = document.getElementById('mis-entregas');
    if (!container) return;
    
    const data = getData();
    const user = authManager.getUser();
    const entregas = data.entregas.filter(e => e.estudiante === user.name);
    
    if (entregas.length === 0) {
      container.innerHTML = '<p>No has realizado entregas.</p>';
      return;
    }
    
    let html = '<div class="historial-entregas">';
    
    entregas.forEach(entrega => {
      html += `
        <div class="entrega-historial ${entrega.estado}">
          <div class="entrega-header">
            <h4>${entrega.fase}</h4>
            <span class="status ${entrega.estado}">${entrega.estado}</span>
          </div>
          <p><strong>Descripción:</strong> ${entrega.descripcion}</p>
          <p><strong>Fecha de entrega:</strong> ${entrega.fecha}</p>
          <p><strong>Archivo:</strong> ${entrega.archivo}</p>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Renderizar entregas para tutor
  static renderEntregasTutor() {
    const container = document.getElementById('entregas-para-revisar');
    if (!container) return;
    
    const data = getData();
    
    if (data.entregas.length === 0) {
      container.innerHTML = '<p>No hay entregas para revisar.</p>';
      return;
    }
    
    let html = '<div class="historial-entregas">';
    
    data.entregas.forEach(entrega => {
      html += `
        <div class="entrega-historial ${entrega.estado}">
          <div class="entrega-header">
            <h4>${entrega.estudiante} - ${entrega.fase}</h4>
            <span class="status ${entrega.estado}">${entrega.estado}</span>
          </div>
          <p><strong>Descripción:</strong> ${entrega.descripcion}</p>
          <p><strong>Fecha de entrega:</strong> ${entrega.fecha}</p>
          <p><strong>Archivo:</strong> ${entrega.archivo}</p>
          <div class="entrega-actions">
            <button class="btn btn-small primary">Descargar</button>
            <button class="btn btn-small secondary">Devolver con observaciones</button>
            <button class="btn btn-small">Aprobar</button>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Renderizar solicitudes de tutoría para tutor
  static renderSolicitudesTutor() {
    const container = document.getElementById('solicitudes-tutor');
    if (!container) return;
    
    const data = getData();
    
    if (data.solicitudesTutoria.length === 0) {
      container.innerHTML = '<p>No hay solicitudes de tutoría pendientes.</p>';
      return;
    }
    
    let html = '<div class="tutorias-list">';
    
    data.solicitudesTutoria.forEach(solicitud => {
      html += `
        <div class="tutoria-item">
          <div class="tutoria-fecha">
            <strong>${solicitud.fecha}</strong>
            <div>${solicitud.hora}</div>
          </div>
          <div class="tutoria-info">
            <div><strong>${solicitud.estudiante}</strong></div>
            <div>${solicitud.titulo}</div>
            <div class="tutoria-lugar">Estado: ${solicitud.estado}</div>
          </div>
          <div class="tutoria-actions">
            ${solicitud.estado === 'pendiente' ? 
              `<button class="btn btn-small primary">Aceptar</button>
               <button class="btn btn-small secondary">Rechazar</button>` :
              `<button class="btn btn-small ${solicitud.estado === 'confirmada' ? 'primary' : 'secondary'}">
                 ${solicitud.estado === 'confirmada' ? 'Confirmada' : 'Rechazada'}
               </button>`
            }
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  // Llenar selectores de estudiantes y tutores
  static populateSelectors() {
    const data = getData();
    
    // Selector de estudiantes para asignar tutor
    const estSelect = document.getElementById('asig-estudiante');
    if (estSelect) {
      estSelect.innerHTML = '<option value="">-- Selecciona estudiante --</option>';
      data.estudiantes.forEach(est => {
        const option = document.createElement('option');
        option.value = est.id;
        option.textContent = `${est.name} - ${est.tema || 'Sin tema'}`;
        estSelect.appendChild(option);
      });
    }
    
    // Selector de tutores para asignar
    const tutorSelect = document.getElementById('asig-tutor');
    if (tutorSelect) {
      tutorSelect.innerHTML = '<option value="">-- Selecciona tutor --</option>';
      data.tutores.forEach(tutor => {
        const option = document.createElement('option');
        option.value = tutor.id;
        option.textContent = tutor.name;
        tutorSelect.appendChild(option);
      });
    }
    
    // Selector de estudiantes para registrar tema
    const temaEstSelect = document.getElementById('tema-estudiante');
    if (temaEstSelect) {
      temaEstSelect.innerHTML = '<option value="">-- Selecciona un estudiante --</option>';
      data.estudiantes.forEach(est => {
        const option = document.createElement('option');
        option.value = est.id;
        option.textContent = est.name;
        temaEstSelect.appendChild(option);
      });
    }
  }
}