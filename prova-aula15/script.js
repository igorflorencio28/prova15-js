// Elementos do DOM
const fetchButton = document.getElementById('fetchButton');
const usersList = document.getElementById('usersList');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// URL da API pública
const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Função para exibir mensagens de erro
 */
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    loadingDiv.classList.add('hidden');
}

/**
 * Função para ocultar mensagens de erro
 */
function hideError() {
    errorDiv.classList.add('hidden');
}

/**
 * Função para exibir o estado de carregamento
 */
function showLoading() {
    loadingDiv.classList.remove('hidden');
    hideError();
    usersList.innerHTML = '';
}

/**
 * Função para ocultar o estado de carregamento
 */
function hideLoading() {
    loadingDiv.classList.add('hidden');
}

/**
 * Função para exibir os dados dos usuários
 */
function displayUsers(users) {
    hideLoading();
    hideError();

    if (!users || users.length === 0) {
        usersList.innerHTML = '<li class="empty-state">Nenhum usuário encontrado.</li>';
        return;
    }

    // Limpar resultados anteriores
    usersList.innerHTML = '';

    // Criar e adicionar itens de lista para cada usuário
    users.forEach(user => {
        // Criar elemento <li> usando createElement
        const listItem = document.createElement('li');
        listItem.className = 'user-item';

        // Criar elementos para nome e email
        const name = document.createElement('strong');
        name.textContent = user.name;
        name.className = 'user-name';

        const email = document.createElement('span');
        email.textContent = user.email;
        email.className = 'user-email';

        // Adicionar nome e email ao item da lista usando appendChild
        listItem.appendChild(name);
        listItem.appendChild(document.createTextNode(' - '));
        listItem.appendChild(email);

        // Adicionar o item à lista usando appendChild
        usersList.appendChild(listItem);
    });
}

/**
 * Função principal para buscar dados da API
 */
async function fetchUsers() {
    try {
        showLoading();

        // Realizar requisição HTTP usando fetch
        const response = await fetch(API_URL);

        // Verificar o status da resposta HTTP utilizando response.ok
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
        }

        // Converter a resposta para JSON
        const data = await response.json();

        // Exibir os dados processados
        displayUsers(data);

    } catch (error) {
        // Tratamento de erros com try...catch
        console.error('Erro ao buscar dados:', error);
        
        // Exibir mensagem amigável de erro
        showError('Erro ao carregar os usuários, tente novamente mais tarde.');
    }
}

// Event Listener - ao clicar no botão, iniciar a requisição
fetchButton.addEventListener('click', fetchUsers);

