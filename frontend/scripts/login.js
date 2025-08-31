document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();

    if (nome && telefone) {
        localStorage.setItem('cliente_nome', nome);
        localStorage.setItem('cliente_telefone', telefone);
        window.location.href = 'index.html';
    } else {
        alert('Por favor, preencha todos os campos corretamente.');
    }
});
