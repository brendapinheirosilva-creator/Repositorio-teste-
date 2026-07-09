// Função para o sistema de curtidas
function toggleLike(button) {
    const countSpan = button.querySelector('.like-count');
    let currentLikes = parseInt(countSpan.innerText);
    
    // Simula o ato de curtir/descurtir mudando a cor e somando
    if (button.classList.contains('liked')) {
        button.classList.remove('liked');
        button.style.background = '#e74c3c';
        countSpan.innerText = currentLikes - 1;
    } else {
        button.classList.add('liked');
        button.style.background = '#27ae60'; // Fica verde ao curtir
        countSpan.innerText = currentLikes + 1;
    }
}

// Manipulação do formulário de comentários
document.getElementById('comment-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar

    // Pega os valores digitados
    const nameInput = document.getElementById('user-name');
    const commentInput = document.getElementById('user-comment');
    const commentsList = document.getElementById('comments-list');

    // Cria o novo elemento de lista para o comentário
    const newComment = document.createElement('li');
    newComment.innerHTML = `<strong>${nameInput.value}:</strong> ${commentInput.value}`;

    // Adiciona o comentário no topo da lista
    commentsList.insertBefore(newComment, commentsList.firstChild);

    // Limpa os campos do formulário
    nameInput.value = '';
    commentInput.value = '';
});