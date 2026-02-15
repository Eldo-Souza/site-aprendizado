console.log("script.js carregou");

  
    const formulario = document.querySelector(".formulario");
    const statusEl = document.getElementById("mensagem-status");
    const botao = formulario.querySelector('button[type="submit"]');

    function mostrarStatus(tipo, texto) {
        statusEl.className = "status " + tipo;
        statusEl.textContent = texto;
        statusEl.style.display = "block";
    }

    function esconderStatus() {
        statusEl.style.display = "none";
        statusEl.textContent = "";
        statusEl.className = "status";
    }

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = formulario.querySelector('input[type="text"]').value.trim();
        const email = formulario.querySelector('input[type="email"]').value.trim();
        const mensagem = formulario.querySelector("textarea").value.trim();

        if (!nome || !email || !mensagem) {
            mostrarStatus("erro", "Preencha todos os campos antes de enviar.");
            return;
        }

        // Simula envio
        botao.disabled = true;
        botao.textContent = "Enviando...";
        mostrarStatus("carregando", "Enviando sua mensagem...");

        setTimeout(() => {
            mostrarStatus("sucesso", "Mensagem enviada com sucesso!");
            formulario.reset();

            botao.disabled = false;
            botao.textContent = "Solicitar orçamento";

            // some sozinho depois de 4s
            setTimeout(esconderStatus, 4000);
        }, 2000);
    });

    const toggleBtn = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggleBtn.addEventListener("click", function () {
  menu.classList.toggle("active");
});

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});

window.addEventListener("scroll", () => {
  menu.classList.remove("active");
});
