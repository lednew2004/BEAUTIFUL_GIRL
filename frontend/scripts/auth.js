export function getCliente() {
    return {
        nome: localStorage.getItem("cliente_nome"),
        contato: localStorage.getItem("cliente_telefone")
    };
}

export function isClienteLogado() {
    const { nome, contato } = getCliente();
    return !!(nome && contato);
}
