//main.js
// Archivo principal que inicializa la funcionalidad de cada página
document.addEventListener('DOMContentLoaded', function() {
  // Verificar autenticación según la página
  checkPageAccess();
  
  // Inicializar funcionalidad específica de cada página
  initPageFunctionality();
  
  // Renderizar datos según la página
  renderPageData();
});

function checkPageAccess() {
  const currentPage = window.location.pathname.split('/').pop();
  
  // Páginas que no requieren autenticación
  const publicPages = ['index.html', 'registro-usuario.html'];
  
  if (publicPages.includes(currentPage)) {
    // Si el usuario ya está autenticado, redirigir a su panel
    if (authManager.isLoggedIn() && currentPage === 'index.html') {
      window.location.href = authManager.getRedirectPage();
    }
    return;
  }
  
  // Páginas que requieren autenticación específica
  const roleRequirements = {
    'estudiante.html': 'estudiante',
    'subir-entregas.html': 'estudiante',
    'agenda-estudiante.html': 'estudiante',
    'tutor.html': 'tutor',
    'entregas-tutor.html': 'tutor',
    'tutorias-tutor.html': 'tutor',
    'crear-tarea.html': 'tutor', // Ahora también accesible para tutor
    'admin.html': 'administrador',
    'estudiantes.html': 'administrador',
    'registrar-tema.html': 'administrador',
    'asignar-tutor.html': 'administrador'
    // 'crear-tarea.html' también está disponible para administrador a través de auth.js
  };
  
  if (roleRequirements[currentPage]) {
    authManager.checkAccess(roleRequirements[currentPage]);
  }
}

function initPageFunctionality() {
  const currentPage = window.location.pathname.split('/').pop();
  
  switch(currentPage) {
    case 'index.html':
      initLoginPage();
      break;
    case 'registro-usuario.html':
      initRegisterPage();
      break;
    case 'agenda-estudiante.html':
      initAgendaEstudiante();
      break;
    case 'asignar-tutor.html':
      initAsignarTutor();
      break;
    case 'crear-tarea.html':
      initCrearTarea();
      break;
    case 'subir-entregas.html':
      initSubirEntregas();
      break;
    case 'registrar-tema.html':
      initRegistrarTema();
      break;
  }
}

function renderPageData() {
  const currentPage = window.location.pathname.split('/').pop();
  
  switch(currentPage) {
    case 'admin.html':
      DataRenderer.renderAdminResumen();
      break;
    case 'estudiantes.html':
      DataRenderer.renderEstudiantesTable();
      break;
    case 'estudiante.html':
      DataRenderer.renderNotificacionesEstudiante();
      DataRenderer.renderTareasActivas();
      break;
    case 'tutor.html':
      DataRenderer.renderNotificacionesTutor();
      break;
    case 'agenda-estudiante.html':
      DataRenderer.renderSolicitudesTutoriaEstudiante();
      break;
    case 'subir-entregas.html':
      DataRenderer.renderEntregasEstudiante();
      break;
    case 'entregas-tutor.html':
      DataRenderer.renderEntregasTutor();
      break;
    case 'tutorias-tutor.html':
      DataRenderer.renderSolicitudesTutor();
      break;
    case 'asignar-tutor.html':
    case 'registrar-tema.html':
      DataRenderer.populateSelectors();
      break;
  }
}

// Funciones de inicialización para cada página
function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;
  
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const identifier = document.getElementById('login-identifier').value;
    const password = document.getElementById('login-pass').value;
    const role = document.querySelector('input[name="role"]:checked')?.value;
    
    const validation = Validator.validateLoginForm(identifier, password, role);
    
    if (!validation.valid) {
      document.getElementById('login-warn').textContent = validation.errors.join(', ');
      return;
    }
    
    const result = authManager.login(identifier, password, role);
    
    if (result.success) {
      // Forzar actualización de navegación antes de redirigir
      refreshNavigation();
      window.location.href = authManager.getRedirectPage();
    } else {
      document.getElementById('login-warn').textContent = result.message;
    }
  });
}

function initRegisterPage() {
  const registerForm = document.getElementById('register-form');
  if (!registerForm) return;
  
  registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-pass').value;
    const role = document.getElementById('reg-role').value;
    const adminPassword = document.getElementById('admin-verify').value;
    
    // Validación básica
    if (!Validator.validateRequired(name) || 
        !Validator.validateRequired(email) || 
        !Validator.validateRequired(password) || 
        !Validator.validateRequired(role) || 
        !Validator.validateRequired(adminPassword)) {
      document.getElementById('reg-warn-page').textContent = 'Todos los campos son obligatorios';
      return;
    }
    
    if (!Validator.validateEmail(email)) {
      document.getElementById('reg-warn-page').textContent = 'El correo electrónico no es válido';
      return;
    }
    
    if (!Validator.validateMinLength(password, 6)) {
      document.getElementById('reg-warn-page').textContent = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }
    
    // Verificar contraseña de administrador (en un sistema real esto sería más seguro)
    if (adminPassword !== 'admin123') {
      document.getElementById('reg-warn-page').textContent = 'Contraseña de administrador incorrecta';
      return;
    }
    
    // En un sistema real, aquí se enviarían los datos al servidor
    document.getElementById('reg-warn-page').textContent = 'Usuario registrado exitosamente (demo)';
    registerForm.reset();
  });
}

function initAgendaEstudiante() {
  const form = document.getElementById('formSolicitarTutoria');
  if (!form) return;
  
  // Establecer fecha mínima como hoy
  const fechaInput = document.getElementById('sol-fecha');
  if (fechaInput) {
    const today = new Date().toISOString().split('T')[0];
    fechaInput.min = today;
  }
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const titulo = document.getElementById('sol-titulo').value;
    const fecha = document.getElementById('sol-fecha').value;
    const hora = document.getElementById('sol-hora').value;
    
    const validation = Validator.validateTutoriaForm(titulo, fecha, hora);
    
    if (!validation.valid) {
      document.getElementById('sol-warn').textContent = validation.errors.join(', ');
      return;
    }
    
    // En un sistema real, aquí se enviaría la solicitud al servidor
    document.getElementById('sol-warn').textContent = 'Solicitud de tutoría enviada exitosamente (demo)';
    form.reset();
    
    // Actualizar la lista de solicitudes
    setTimeout(() => {
      DataRenderer.renderSolicitudesTutoriaEstudiante();
    }, 500);
  });
}

function initAsignarTutor() {
  const form = document.getElementById('formAsignar');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const estudianteId = document.getElementById('asig-estudiante').value;
    const tutorId = document.getElementById('asig-tutor').value;
    
    if (!Validator.validateRequired(estudianteId) || !Validator.validateRequired(tutorId)) {
      document.getElementById('asig-warn').textContent = 'Debe seleccionar tanto estudiante como tutor';
      return;
    }
    
    // En un sistema real, aquí se enviaría la asignación al servidor
    document.getElementById('asig-warn').textContent = 'Tutor asignado exitosamente (demo)';
    form.reset();
  });
}

function initCrearTarea() {
  const form = document.getElementById('formCrearTarea');
  if (!form) return;
  
  // Establecer fecha mínima como hoy
  const fechaInput = document.getElementById('tarea-fechalimite');
  if (fechaInput) {
    const today = new Date().toISOString().split('T')[0];
    fechaInput.min = today;
  }
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const titulo = document.getElementById('tarea-titulo').value;
    const descripcion = document.getElementById('tarea-desc').value;
    const fase = document.getElementById('tarea-fase').value;
    const fecha = document.getElementById('tarea-fechalimite').value;
    const hora = document.getElementById('tarea-hora').value;
    
    const validation = Validator.validateTareaForm(titulo, descripcion, fase, fecha, hora);
    
    if (!validation.valid) {
      document.getElementById('tarea-warn').textContent = validation.errors.join(', ');
      return;
    }
    
    // En un sistema real, aquí se enviaría la tarea al servidor
    document.getElementById('tarea-warn').textContent = 'Tarea creada exitosamente (demo)';
    form.reset();
  });
}

function initSubirEntregas() {
  const form = document.getElementById('formSubir');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fase = document.getElementById('entrega-fase').value;
    const descripcion = document.getElementById('entrega-desc').value;
    const archivo = document.getElementById('entrega-archivo').files[0];
    
    const validation = Validator.validateEntregaForm(fase, descripcion, archivo);
    
    if (!validation.valid) {
      document.getElementById('entrega-warn').textContent = validation.errors.join(', ');
      return;
    }
    
    // En un sistema real, aquí se subiría el archivo al servidor
    document.getElementById('entrega-warn').textContent = 'Entrega subida exitosamente (demo)';
    form.reset();
    
    // Actualizar la lista de entregas
    setTimeout(() => {
      DataRenderer.renderEntregasEstudiante();
    }, 500);
  });
}

function initRegistrarTema() {
  const form = document.getElementById('formTema');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const estudianteId = document.getElementById('tema-estudiante').value;
    const titulo = document.getElementById('tema-titulo').value;
    const descripcion = document.getElementById('tema-desc').value;
    
    if (!Validator.validateRequired(estudianteId) || 
        !Validator.validateRequired(titulo) || 
        !Validator.validateRequired(descripcion)) {
      document.getElementById('tema-warn').textContent = 'Todos los campos son obligatorios';
      return;
    }
    
    // En un sistema real, aquí se registraría el tema en el servidor
    document.getElementById('tema-warn').textContent = 'Tema registrado exitosamente (demo)';
    form.reset();
  });
}

// Función para forzar actualización de navegación después del login
function refreshNavigation() {
  if (typeof navManager !== 'undefined') {
    navManager.refresh();
  }
}

// Solución temporal - forzar renderizado de navegación después de carga
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    if (typeof navManager !== 'undefined') {
      navManager.refresh();
    }
  }, 200);
});