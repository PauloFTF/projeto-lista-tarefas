// 1. O "OUVINTE" PRINCIPAL
// Isso é uma proteção. Diz: "Espere o HTML inteiro (DOM) ser carregado
// antes de tentar executar qualquer código aqui dentro."
document.addEventListener('DOMContentLoaded', () => {

    // 2. CAPTURA DOS ELEMENTOS FIXOS
    // Usamos 'const' pois essas variáveis não vão mudar.
    // Estamos "guardando" os elementos do HTML em variáveis JavaScript.
    
    // Pega o elemento com id 'btn-adicionar'
    const btnAdicionar = document.getElementById('btn-adicionar');
    // Pega o elemento com id 'input-nova-tarefa'
    const inputNovaTarefa = document.getElementById('input-nova-tarefa');
    // Pega o elemento com id 'lista-tarefas' (a <ul>)
    const listaTarefas = document.getElementById('lista-tarefas');

    // 3. ADICIONANDO O "OUVINTE DE EVENTO" (EVENT LISTENER)
    // Dizemos ao JavaScript: "Fique de olho no 'btnAdicionar'.
    // Quando um 'click' acontecer nele, execute a função chamada 'adicionarTarefa'."
    btnAdicionar.addEventListener('click', adicionarTarefa);

    // 4. DEFINIÇÃO DA FUNÇÃO (O BLOCO DE INSTRUÇÕES)
    // Esta é a função que será executada no clique.
    function adicionarTarefa() {
        
        // 5. LEITURA DO VALOR
        // Pega o texto ATUAL que está dentro do campo de input.
        const textoTarefa = inputNovaTarefa.value;

        // 6. VALIDAÇÃO
        // .trim() remove espaços em branco do início e do fim.
        // Se, após remover os espaços, o texto for VAZIO ('')...
        if (textoTarefa.trim() === '') {
            alert('Por favor, digite uma tarefa.'); // Mostra um alerta
            return; // Para a execução da função aqui. O resto não roda.
        }

        // 7. CRIAÇÃO DOS NOVOS ELEMENTOS EM MEMÓRIA
        // O JavaScript está criando "tags" HTML do zero.
        // Elas ainda não existem na página, só na memória.

        // Cria um elemento <li>
        const itemTarefa = document.createElement('li');
        // Adiciona a classe CSS 'tarefa-item' a esse <li>
        itemTarefa.className = 'tarefa-item';

        // Cria um elemento <span> (para guardar o texto)
        const texto = document.createElement('span');
        // Define o conteúdo de texto do <span> como o texto que o usuário digitou
        texto.textContent = textoTarefa;

        // Cria um elemento <button>
        const btnDeletar = document.createElement('button');
        // Adiciona a classe CSS 'btn-deletar'
        btnDeletar.className = 'btn-deletar';
        // Define o texto do botão
        btnDeletar.textContent = 'Deletar';

        // 8. MONTAGEM DA HIERARQUIA
        // Agora vamos "aninhá-los" (colocar um dentro do outro)
        
        // Coloca o <span> (com o texto) DENTRO do <li>
        itemTarefa.appendChild(texto);
        // Coloca o <button> (deletar) DENTRO do <li> (depois do span)
        itemTarefa.appendChild(btnDeletar);
        
        // A estrutura em memória agora é:
        // <li class="tarefa-item">
        //   <span>Texto da tarefa</span>
        //   <button class="btn-deletar">Deletar</button>
        // </li>

        // 9. ADIÇÃO À PÁGINA (AO DOM)
        // Pega a <ul> (listaTarefas) que capturamos lá em cima
        // e "anexa" o <li> (itemTarefa) inteiro como um novo filho.
        // ESTE É O MOMENTO QUE A TAREFA APARECE NA TELA!
        listaTarefas.appendChild(itemTarefa);

        // 10. LIMPEZA
        // Limpa o campo de input para o usuário digitar de novo.
        inputNovaTarefa.value = '';

        // 11. ADICIONAR EVENTOS AOS NOVOS ELEMENTOS
        // Os elementos que acabamos de criar (texto e btnDeletar)
        // também precisam "ouvir" por cliques.
        
        // Adiciona um "ouvinte" de clique NO TEXTO (<span>)
        texto.addEventListener('click', () => {
            // 'classList.toggle' é um "interruptor".
            // Ele "liga/desliga" a classe 'concluida' no <li> (itemTarefa).
            // Se tem, remove. Se não tem, adiciona.
            // É isso que faz o CSS (.tarefa-item.concluida) funcionar.
            itemTarefa.classList.toggle('concluida');
        });

        // Adiciona um "ouvinte" de clique NO BOTÃO DELETAR
        btnDeletar.addEventListener('click', () => {
            // Pega o PAI (a <ul>) e manda ele REMOVER um FILHO (o <li>)
            listaTarefas.removeChild(itemTarefa);
        });
    }

}); // Fim do 'DOMContentLoaded'