// Função simples para validação do formulário (opcional)
document.querySelector("form").addEventListener("submit", function(event) {
    let nome = document.querySelector("#nome").value;
    let email = document.querySelector("#email").value;

    if (!nome || !email) {
        alert("Por favor, preencha todos os campos.");
        event.preventDefault();
    }
});
