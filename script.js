document.addEventListener('DOMContentLoaded', () => {
    const hackBtn = document.getElementById('fake-hack-btn');
    const feedbackMsg = document.getElementById('feedback-message');

    hackBtn.addEventListener('click', () => {
        // Simular un pequeño "proceso" para dar suspenso
        hackBtn.textContent = "Procesando...";
        hackBtn.disabled = true;
        
        setTimeout(() => {
            // Mostrar mensaje educativo
            feedbackMsg.classList.remove('hidden');
            feedbackMsg.classList.add('feedback-alert');
            feedbackMsg.innerHTML = `
                <div style="font-size: 3rem;">🚫</div>
                <h3>¡ERROR! ¡IMPOSIBLE!</h3>
                <p>¿Ves qué fácil fue hacer clic?</p>
                <p><strong>En una estafa real, aquí es donde perderías tu cuenta.</strong></p>
                <p>Nadie te puede dar Robux gratis. ¡Solo tú puedes proteger tu contraseña!</p>
            `;

            // Restaurar botón (opcional, para que prueben de nuevo)
            setTimeout(() => {
                hackBtn.textContent = "Intentar Hack (No funciona)";
                hackBtn.disabled = false;
            }, 5000);
        }, 800);
    });
});
