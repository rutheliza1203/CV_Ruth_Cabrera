/**
 * ==============================================================================
 * PORTAFOLIO PERSONAL - LÓGICA GLOBAL (main.js)
 * Archivo cargado en todas las páginas del sitio.
 * Funcionalidades:
 * 1. Control del menú hamburguesa en dispositivos móviles.
 * 2. Detección y marcado automático del enlace de navegación activo.
 * 3. Actualización dinámica del año actual en el pie de página.
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // Inicializar todas las funciones globales
  initMobileMenu();
  initActiveNavLink();
  initCurrentYear();
});

/**
 * 1. Control del Menú Móvil
 * Abre y cierra el menú de navegación al hacer clic en el botón hamburguesa.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!menuToggle || !navMenu) return;

  // Alternar la clase 'open' al presionar el botón hamburguesa
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    const isExpanded = navMenu.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isExpanded);
  });

  // Cerrar el menú cuando el usuario hace clic en cualquiera de los enlaces
  const navLinks = navMenu.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Cerrar el menú si se hace clic fuera del encabezado en dispositivos móviles
  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * 2. Enlace de Navegación Activo
 * Compara la URL actual con el atributo href de cada enlace para agregar la clase 'active'.
 */
function initActiveNavLink() {
  const navLinks = document.querySelectorAll(".nav-menu .nav-link");
  if (!navLinks.length) return;

  // Obtener el nombre del archivo actual desde la ruta (pathname)
  // Por ejemplo: "/contact.html" -> "contact.html"
  const fullPath = window.location.pathname;
  let currentPage = fullPath.substring(fullPath.lastIndexOf("/") + 1).toLowerCase();

  // Si la ruta está vacía o es la raíz ("/" o ""), asumimos que es "index.html"
  if (currentPage === "" || currentPage === "index") {
    currentPage = "index.html";
  }

  // Recorrer los enlaces y activar el que coincida
  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href").toLowerCase();
    
    // Si coincide con la página actual, le añadimos la clase 'active'
    if (linkHref === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/**
 * 3. Año Dinámico en el Footer
 * Inserta automáticamente el año corriente en el elemento con id 'current-year'.
 */
function initCurrentYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}
