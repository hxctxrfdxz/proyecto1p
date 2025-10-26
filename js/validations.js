//validations.js
// Funciones de validación para formularios
class Validator {
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  static validateRequired(value) {
    return value && value.toString().trim().length > 0;
  }
  
  static validateMinLength(value, minLength) {
    return value && value.toString().trim().length >= minLength;
  }
  
  static validateDateFuture(date) {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  }
  
  static validateTimeFuture(date, time) {
    if (!this.validateDateFuture(date)) return false;
    
    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    
    return selectedDateTime > now;
  }
  
  static validateFile(file, allowedTypes, maxSizeMB) {
    if (!file) return { valid: false, message: "No se ha seleccionado ningún archivo" };
    
    // Validar tipo de archivo
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const allowedExtensions = allowedTypes.map(type => type.replace('.', ''));
    
    if (!allowedExtensions.includes(fileExtension)) {
      return { 
        valid: false, 
        message: `Tipo de archivo no permitido. Formatos aceptados: ${allowedTypes.join(', ')}` 
      };
    }
    
    // Validar tamaño
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return { 
        valid: false, 
        message: `El archivo es demasiado grande. Tamaño máximo: ${maxSizeMB}MB` 
      };
    }
    
    return { valid: true };
  }
  
  // Validación específica para formularios
  static validateLoginForm(identifier, password, role) {
    const errors = [];
    
    if (!this.validateRequired(identifier)) {
      errors.push("El usuario o correo es requerido");
    }
    
    if (!this.validateRequired(password)) {
      errors.push("La contraseña es requerida");
    }
    
    if (!this.validateRequired(role)) {
      errors.push("Debe seleccionar un rol");
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
  
  static validateTutoriaForm(titulo, fecha, hora) {
    const errors = [];
    
    if (!this.validateRequired(titulo)) {
      errors.push("El asunto es requerido");
    }
    
    if (!this.validateRequired(fecha)) {
      errors.push("La fecha es requerida");
    } else if (!this.validateDateFuture(fecha)) {
      errors.push("La fecha debe ser hoy o en el futuro");
    }
    
    if (!this.validateRequired(hora)) {
      errors.push("La hora es requerida");
    } else if (!this.validateTimeFuture(fecha, hora)) {
      errors.push("La fecha y hora deben ser futuras");
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
  
  static validateTareaForm(titulo, descripcion, fase, fecha, hora) {
    const errors = [];
    
    if (!this.validateRequired(titulo)) {
      errors.push("El título es requerido");
    }
    
    if (!this.validateRequired(descripcion)) {
      errors.push("La descripción es requerida");
    }
    
    if (!this.validateRequired(fase)) {
      errors.push("La fase es requerida");
    }
    
    if (!this.validateRequired(fecha)) {
      errors.push("La fecha límite es requerida");
    } else if (!this.validateDateFuture(fecha)) {
      errors.push("La fecha límite debe ser hoy o en el futuro");
    }
    
    if (!this.validateRequired(hora)) {
      errors.push("La hora límite es requerida");
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
  
  static validateEntregaForm(fase, descripcion, archivo) {
    const errors = [];
    
    if (!this.validateRequired(fase)) {
      errors.push("La fase es requerida");
    }
    
    if (!this.validateRequired(descripcion)) {
      errors.push("La descripción es requerida");
    }
    
    const fileValidation = this.validateFile(archivo, ['.pdf', '.doc', '.docx', '.zip', '.rar'], 10);
    if (!fileValidation.valid) {
      errors.push(fileValidation.message);
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
}