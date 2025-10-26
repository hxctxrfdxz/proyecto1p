//nav.js
// Manejo de la barra de navegación
class NavigationManager {
  constructor() {
    this.init();
  }
  
  init() {
    // Esperar a que la autenticación esté lista antes de renderizar
    setTimeout(() => {
      this.renderNavbar();
      this.setupEventListeners();
    }, 100);
  }
  
  renderNavbar() {
    const navbarPlaceholder = document.getElementById('top-navbar-placeholder');
    if (!navbarPlaceholder) return;
    
    const currentPage = window.location.pathname.split('/').pop();
    
    // No mostrar navbar en la página de login
    if (currentPage === 'index.html') {
      navbarPlaceholder.innerHTML = '';
      return;
    }
    
    const user = authManager.getUser();
    
    if (!user) {
      // Navbar para usuarios no autenticados (solo en páginas que no sean login)
      navbarPlaceholder.innerHTML = `
        <nav class="navbar">
          <div class="navbar-brand">
            <img src="images/favicon_ULEAM_2.png" alt="ULEAM" class="navbar-logo">
          </div>
          <ul class="navbar-menu">
            <li><a href="index.html">Inicio</a></li>
            <li><a href="registro-usuario.html">Registro</a></li>
          </ul>
        </nav>
      `;
      return;
    }
    
    // Navbar según el rol del usuario
    let navItems = '';
    
    switch(user.role) {
      case 'estudiante':
        navItems = `
          <li><a href="estudiante.html">Panel</a></li>
          <li><a href="subir-entregas.html">Subir Entregas</a></li>
          <li><a href="agenda-estudiante.html">Solicitar Tutoría</a></li>
        `;
        break;
        
      case 'tutor':
        navItems = `
          <li><a href="tutor.html">Panel</a></li>
          <li><a href="entregas-tutor.html">Revisar Entregas</a></li>
          <li><a href="tutorias-tutor.html">Tutorías</a></li>
          <li><a href="crear-tarea.html">Crear Tarea</a></li>
        `;
        break;
        
      case 'administrador':
        navItems = `
          <li><a href="admin.html">Panel</a></li>
          <li><a href="estudiantes.html">Estudiantes</a></li>
          <li><a href="registrar-tema.html">Registrar Tema</a></li>
          <li><a href="asignar-tutor.html">Asignar Tutor</a></li>
          <li><a href="crear-tarea.html">Crear Tarea</a></li>
        `;
        break;
    }
    
    navbarPlaceholder.innerHTML = `
      <nav class="navbar">
        <div class="navbar-brand">
          <img src="images/favicon_ULEAM_2.png" alt="ULEAM" class="navbar-logo">
        </div>
        <ul class="navbar-menu">
          ${navItems}
        </ul>
        <div class="navbar-end">
          <a href="#" id="logout-btn" class="logout-btn">Cerrar Sesión</a>
        </div>
      </nav>
    `;
    
    // Marcar enlace activo
    this.setActiveLink();
  }
  
  setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const links = document.querySelectorAll('.navbar-menu a');
    
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
  
  setupEventListeners() {
    // Delegación de eventos para el botón de logout
    document.addEventListener('click', (e) => {
      if (e.target.id === 'logout-btn' || e.target.closest('#logout-btn')) {
        e.preventDefault();
        authManager.logout();
      }
    });
  }
  
  // Método para forzar la actualización de la navegación
  refresh() {
    this.renderNavbar();
  }
}

// Inicializar navegación
const navManager = new NavigationManager();