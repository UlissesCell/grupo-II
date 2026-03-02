const cadastroForm = document.getElementById('cadastroForm');

cadastroForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const contato = document.getElementById('contato').value;
    const endereco = document.getElementById('endereço').value;
    const usuario = document.getElementById('novoUsuario').value;
    const senha = document.getElementById('novaSenha').value;

    const usuariosCadastrados = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioExiste = usuariosCadastrados.find(u => u.usuario === usuario);

    if (usuarioExiste) {
        alert("Este nome de usuário já está em uso.");
    } else {
        usuariosCadastrados.push({ nome, contato, endereco, usuario, senha });
        localStorage.setItem('usuarios', JSON.stringify(usuariosCadastrados));
        alert("Cadastro realizado com sucesso!");
        window.location.href = "login.html";
    }
});

