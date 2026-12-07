let alunos = ['Ana', 'Lucas', 'Mariana'];

const cadastrar = () => {

    let nome = document.getElementById('nome').value;

    if (nome.trim() !== '') {

        alunos.push(nome.toUpperCase());

        document.getElementById('nome').value = '';

        listarAlunos();

    }

};

const listarAlunos = () => {

    let lista = document.getElementById('lista');

    lista.innerHTML = '';

    alunos.forEach((aluno) => {

        lista.innerHTML += `<li>${aluno.toUpperCase()}</li>`;

    });

};

listarAlunos();