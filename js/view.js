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

export const renderFormErros = (erros) => {
    //console.log(Object.entries(erros));
    const camposRequired = [];
    const camposInvalidFormat = [];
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
    const formatarListaCampos = (campos, rotulo) => {
        const primeirosValores = camposRequired.slice(0, -1).join(", ");
        

        return `${anteriores} e ${ultimo}`
    }
    //Erro Required
    if (camposRequired.length === 1){
        console.log(`Erro! Preencha o campo ${camposRequired}.`);
    }else if(camposRequired.length > 1){
        const primeirosValores = camposRequired.slice(0, -1).join(", ");
        const ultimoValor = camposRequired[camposRequired.length - 1];
        const listaFormatada = `${primeirosValores} e ${ultimoValor}`;
        console.log(`Erro! Preencha os campos ${listaFormatada}.`);
    }
    //Erro InvalidFormat
    if (camposInvalidFormat.length === 1){
        console.log(`Erro! Preencha o campo ${camposRequired}.`);
    }else if(camposRequired.length > 1){
        const primeirosValores = camposInvalidFormat.slice(0, -1).join(", ");
        const ultimoValor = camposInvalidFormat[camposInvalidFormat.length - 1];
        const listaFormatada = `${primeirosValores} e ${ultimoValor}`;
        console.log(`Erro! Preencha os campos ${listaFormatada}.`);
    }


    /*console.log(`Quantidade de erros 'REQUIRED' = ${camposRequired.length}`)
    console.log(camposInvalidFormat.length)*/

    //console.log({ camposRequired, camposInvalidFormat });
}
//Erro! Preencha o campo x.
//Erro! Formato do campo x invalido!