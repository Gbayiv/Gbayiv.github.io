
// Verificar si el usuario está logueado
if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}
document.addEventListener("DOMContentLoaded", () => {
    // Código específico para la página de inicio si es necesario
    console.log("Página de inicio cargada");
});