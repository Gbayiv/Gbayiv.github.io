// Verificar si el usuario está logueado
if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const inbox = document.getElementById("inbox");
    const msgBadge = document.getElementById("msgBadge");

    const renderMsgs = () => {
        const msgs = JSON.parse(localStorage.getItem("mensajes")) || [];
        msgBadge.innerText = msgs.length;
        
        // Limpiar inbox y mostrar vacío si no hay nada
        if (msgs.length === 0) {
            inbox.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-chat-left-text text-muted display-4"></i>
                    <p class="text-muted mt-3">No hay mensajes registrados aún.</p>
                </div>`;
            return;
        }

        // Mostrar mensajes (el más reciente primero)
        inbox.innerHTML = "";
        msgs.reverse().forEach((m, i) => {
            inbox.innerHTML += `
                <div class="mb-3 p-3 rounded-4" style="background: rgba(255,255,255,0.25); border: 1px solid rgba(255,255,255,0.3)">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div style="width:10px; height:10px; background:#4f46e5; border-radius:50%"></div>
                            <strong class="text-dark">${m.nombre}</strong>
                        </div>
                        <small class="text-muted" style="font-size: 0.75rem">${m.fecha}</small>
                    </div>
                    <p class="mb-0 small text-secondary" style="line-height: 1.6">${m.msg}</p>
                </div>`;
        });
    };

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const newMsg = {
                nombre: document.getElementById("c-nom").value,
                msg: document.getElementById("c-msg").value,
                fecha: new Date().toLocaleString('es-ES', { hour12: true })
            };

            const msgs = JSON.parse(localStorage.getItem("mensajes")) || [];
            msgs.push(newMsg);
            localStorage.setItem("mensajes", JSON.stringify(msgs));

            contactForm.reset();
            renderMsgs();
        });
    }

    renderMsgs();
});

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            
            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();

            if (!nombre || !correo || !mensaje) {
                alert("Todos los campos son obligatorios.");
                return;
            }

            // Aquí puedes agregar el código para enviar el formulario
            alert("Mensaje enviado correctamente. Nos pondremos en contacto pronto.");
            contactForm.reset();
        });
    }
});