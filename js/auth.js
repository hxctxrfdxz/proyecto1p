//auth.js
// Manejo de autenticación y sesiones
class AuthManager {
  constructor() {
    this.currentUser = null;
    this.init();
  }
  
  init() {
    // Verificar si hay una sesión activa
    const userSession = sessionStorage.getItem('currentUser');
    if (userSession) {
      this.currentUser = JSON.parse(userSession);
    }
  }
  
  login(identifier, password, role) {
    const data = getData();
    const user = data.users.find(u => 
      (u.email === identifier || u.name === identifier) && 
      u.password === password && 
      u.role === role
    );
    
    if (user) {
      this.currentUser = user;
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true, user };
    } else {
      return { success: false, message: "Credenciales incorrectas" };
    }
  }
  
  logout() {
    this.currentUser = null;
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
  }
  
  isLoggedIn() {
    return this.currentUser !== null;
  }
  
  getUser() {
    return this.currentUser;
  }
  
  getUserRole() {
    return this.currentUser ? this.currentUser.role : null;
  }
  
  // Verificar si el usuario actual tiene permisos para una página
  checkAccess(requiredRole) {
    if (!this.isLoggedIn()) {
      window.location.href = 'index.html';
      return false;
    }
    
    const currentPage = window.location.pathname.split('/').pop();
    
    // Páginas que pueden ser accedidas por múltiples roles
    const multiRolePages = {
      'crear-tarea.html': ['tutor', 'administrador']
    };
    
    if (multiRolePages[currentPage]) {
      if (!multiRolePages[currentPage].includes(this.getUserRole())) {
        alert('No tienes permisos para acceder a esta página');
        window.location.href = this.getRedirectPage();
        return false;
      }
    } else if (this.getUserRole() !== requiredRole) {
      alert('No tienes permisos para acceder a esta página');
      window.location.href = this.getRedirectPage();
      return false;
    }
    
    return true;
  }
  
  // Obtener página de redirección según el rol
  getRedirectPage() {
    const role = this.getUserRole();
    switch(role) {
      case 'estudiante': return 'estudiante.html';
      case 'tutor': return 'tutor.html';
      case 'administrador': return 'admin.html';
      default: return 'index.html';
    }
  }
}

// Instancia global del administrador de autenticación
const authManager = new AuthManager();