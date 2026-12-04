const botonMenu = document.querySelector(".menu_boton");
const menuPrincipal = document.querySelector("#menu-principal");
const contenedorMenu = document.querySelector(".menu");

function cerrarMenu() {
  menuPrincipal.classList.remove("menu--abierto");
  botonMenu.setAttribute("aria-expanded", "false");
  botonMenu.setAttribute("aria-label", "Abrir menú");
}

botonMenu.addEventListener("click", () => {
  const abierto = botonMenu.getAttribute("aria-expanded") === "true";

  if (abierto) {
    cerrarMenu();
  } else {
    menuPrincipal.classList.add("menu--abierto");
    botonMenu.setAttribute("aria-expanded", "true");
    botonMenu.setAttribute("aria-label", "Cerrar menú");
  }
});

// Cerrar cuando el cursor sale de toda la zona del menú
contenedorMenu.addEventListener("mouseleave", cerrarMenu);
