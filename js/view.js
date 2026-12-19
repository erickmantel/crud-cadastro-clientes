import { readClient } from './model.js';

export const openModal = () => {
    document.getElementById('modal').classList.add('active');
};

export const closeModal = () => {
    document.querySelector('.modal-header > h2').innerHTML = 'Novo Cliente';
    document.getElementById('modal').classList.remove('active');
    clearFields();
};

export const updateTable = () => {
    const dbClient = readClient();
    clearTable();
    dbClient.forEach(creatRow);
};

const clearFields = () => {
    const form = document.getElementById('form');
    document.getElementById('nome').dataset.index = 'new';
    form.reset();
};

const creatRow = (client, index) => {
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
    <td>${client.name}</td>
    <td>${client.email}</td>
    <td>${client.phone}</td>
    <td>${client.city}</td>
    <td>
        <button type="button" class="button btn-save" id="edit-${index}" >Editar</button>
        <button type="button" class="button btn-cancel" id="delete-${index}" >Excluir</button>
    </td>
    `;
    document.querySelector('#tableClient>tbody').appendChild(newRow);
};

const clearTable = () => {
    const rows = document.querySelectorAll('#tableClient>tbody tr');
    rows.forEach(row => row.remove());
};

export const fillFields = (client) => {
    document.getElementById('nome').value = client.name;
    document.getElementById('email').value = client.email;
    document.getElementById('celular').value = client.phone;
    document.getElementById('cidade').value = client.city;
    document.getElementById('nome').dataset.index = client.index;
};

export const editNameModal = (nameClient) => {
    document.querySelector('.modal-header > h2').innerHTML = `Editando ${nameClient}`;
};

export const getClientFormData = () => {
    return {
        name: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('celular').value,
        city: document.getElementById('cidade').value,
        index: document.getElementById('nome').dataset.index
    }
};

export const openError = () => {
    //Escrever dentro do elemento antes de error-active.


    document.getElementById('error-container').classList.add('error-active');
}

export const renderFormErros = (erros) => {
        const camposRequired = [];
        const camposInvalidFormat = [];
    //Aqui vai manipular o objeto usando map e preencher os campos.
    Object.entries(erros).map(([campo, tipoErro]) => {
        if (tipoErro === 'REQUIRED') {
            camposRequired.push(campo);          
        }else if (tipoErro === "INVALID_FORMAT"){
            camposInvalidFormat.push(campo);
        }
    })
    const rotuloCampos = {
        name: 'nome',
        email: 'e-mail',
        phone: 'telefone',
        city: 'cidade',
    };
    const formatarListaCampos = (campos, rotulos) => {
        const nomes = campos.map((campos) => rotulos[campos] ?? campo);
        if (nomes.length === 1) return nomes[0];
        const anteriores = nomes.slice(0, -1).join(", ");
        const ultimo = nomes[nomes.length - 1];
        return `${anteriores} e ${ultimo}`;
    }
    const msgErro = [];
    if (camposRequired.length > 0){
        const listaFormatada = formatarListaCampos(camposRequired, rotuloCampos);
        
        if (camposRequired.length === 1){
            msgErro.push(`Erro! Preencha o campo ${listaFormatada}.`);
            console.log(`${msgErro}`)
        }else {
            msgErro.push = [`Erro! Preeencha os campos ${listaFormatada}.`];
            console.log(`${msgErro}`);
        }
    };

    if (camposInvalidFormat.length > 0){
        const listaFormatada = formatarListaCampos(camposInvalidFormat, rotuloCampos);
        if (camposInvalidFormat.length === 1){
            msgErro.push(`Erro! Formato do campo ${listaFormatada} invalido!`);
            console.log(`${msgErro}`);
        }else {
            msgErro.push(`Erro! Forma dos campos ${listaFormatada} invalido!`);
            console.log(`${msgErro}`);
        }
    };
}