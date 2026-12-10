/* ====================================
   FUNCIONALIDADES JAVASCRIPT
   ==================================== */

// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada correctamente');
    
    // Inicializar funciones
    inicializarEventos();
    inicializarFormulario();
});

/* ====================================
   MANEJO DE EVENTOS DEL BOTÓN
   ==================================== */
function inicializarEventos() {
    const btnAction = document.getElementById('btnAction');
    
    if (btnAction) {
        btnAction.addEventListener('click', function() {
            console.log('Botón presionado');
            mostrarAlerta('¡Bienvenido! Scroll hacia abajo para explorar más.');
            
            // Scroll suave a la sección de acerca de
            setTimeout(() => {
                document.getElementById('acerca').scrollIntoView({ behavior: 'smooth' });
            }, 500);
        });
    }
}

/* ====================================
   MANEJO DEL FORMULARIO
   ==================================== */
function inicializarFormulario() {
    const formulario = document.getElementById('formulario');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            
            // Validación básica
            if (nombre === '' || email === '' || mensaje === '') {
                mostrarAlerta('Por favor, completa todos los campos.', 'error');
                return;
            }
            
            // Validar formato de email
            if (!validarEmail(email)) {
                mostrarAlerta('Por favor, ingresa un email válido.', 'error');
                return;
            }
            
            // Simular envío del formulario
            console.log('Formulario enviado:', {
                nombre: nombre,
                email: email,
                mensaje: mensaje
            });
            
            mostrarAlerta('¡Mensaje enviado exitosamente! Gracias por contactarnos.', 'success');
            formulario.reset();
        });
    }
}

/* ====================================
   FUNCIONES AUXILIARES
   ==================================== */

// Función para mostrar alertas personalizadas
function mostrarAlerta(texto, tipo = 'info') {
    const alertaDiv = document.createElement('div');
    alertaDiv.className = `alerta alerta-${tipo}`;
    alertaDiv.textContent = texto;
    
    // Agregar estilos inline si no existen en CSS
    Object.assign(alertaDiv.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '4px',
        fontSize: '1rem',
        fontWeight: 'bold',
        zIndex: '1000',
        animation: 'slideIn 0.3s ease',
        maxWidth: '90%'
    });
    
    // Colores según el tipo
    const colores = {
        info: { bg: '#3498db', text: '#fff' },
        success: { bg: '#2ecc71', text: '#fff' },
        error: { bg: '#e74c3c', text: '#fff' },
        warning: { bg: '#f39c12', text: '#fff' }
    };
    
    const color = colores[tipo] || colores.info;
    alertaDiv.style.backgroundColor = color.bg;
    alertaDiv.style.color = color.text;
    
    document.body.appendChild(alertaDiv);
    
    // Remover la alerta después de 3 segundos
    setTimeout(() => {
        alertaDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            alertaDiv.remove();
        }, 300);
    }, 3000);
}

// Función para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para registrar eventos de navegación
function registrarNavegacion() {
    const enlaces = document.querySelectorAll('.nav a');
    
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            const target = this.getAttribute('href');
            console.log('Navegando a:', target);
        });
    });
}

// Smooth scroll para navegación (soporte adicional)
function habilitarSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Detectar cuando el usuario hace scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
    }
});

// Agregar animación a elementos cuando aparecen en viewport
function observarElementos() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.servicio-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Ejecutar observador de elementos
document.addEventListener('DOMContentLoaded', function() {
    habilitarSmoothScroll();
    registrarNavegacion();
    observarElementos();
});

console.log('Script de JavaScript cargado correctamente');
