const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const usuarioInput = document.getElementById('Usuario').value;
    const senhaInput = document.getElementById('senha').value;

    const usuariosCadastrados = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuarioValido = usuariosCadastrados.find(u => 
        u.usuario === usuarioInput && u.senha === senhaInput
    );

    if (usuarioValido) {
        // MUITO IMPORTANTE: Verifique se o nome do seu arquivo principal é index.html
        window.location.href = "index.html"; 
    } else {
        alert("Usuário ou senha incorretos.");
    }
});





