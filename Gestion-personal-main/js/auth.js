document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const errorMsg = document.getElementById("errorMsg");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const user = document.getElementById("user").value;
            const pass = document.getElementById("pass").value;

            // Validación simple
            if (user === "admin" && pass === "1234") {
                sessionStorage.setItem("isLoggedIn", "true");
                window.location.href = "index.html";
            } else {
                errorMsg.classList.remove("d-none");
            }
        });
    }
});

// Función para cerrar sesión (puedes llamarla desde un botón)
function logout() {
    sessionStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}