const API_ESTADOS = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome';

const lista = document.getElementById('lista-estados');
const status = document.getElementById('status');

async function carregarEstados() {
    try {
        const resposta = await fetch(API_ESTADOS);
        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status}`);
        }

        const estados = await resposta.json();

        estados.forEach((estado) => {
            const li = document.createElement('li');
            li.className = 'estado';
            li.innerHTML = `
                <span class="sigla">${estado.sigla}</span>
                <span class="nome">${estado.nome}</span>
                <span class="regiao">${estado.regiao.nome}</span>
            `;
            lista.appendChild(li);
        });

        status.textContent = `${estados.length} estados encontrados.`;
    } catch (erro) {
        status.textContent = 'Não foi possível carregar os estados. Verifique sua conexão e tente novamente.';
        status.classList.add('erro');
        console.error(erro);
    }
}

carregarEstados();
