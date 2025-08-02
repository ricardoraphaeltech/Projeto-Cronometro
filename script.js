/*
        setTimeout -> Executa uma vez
        setInterval -> Executa infinitas vezes
            clearInterval -> Vai pausar o setInterval
*/

// Variáveis para armazenar o temporizador e o estado do cronômetro
let temporizador;
let emExecucao = false;
let [horas, minutos, segundos] = [0, 0, 0];
let botaoIniciarParar = document.getElementById("botaoIniciarParar");

// Função que atualiza o display do cronômetro na tela
function atualizarDisplay() {
    let = cronometro = document.getElementById("cronometro");
    cronometro.innerHTML = `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
}

// Função que controla o início e a parada do cronômetro
function iniciarParar() {
    if(emExecucao) {
        // Se o cronômetro está em execução, paramos o temporizador
        clearInterval(temporizador);
        botaoIniciarParar.innerHTML = "Iniciar";
    } else {
        // Caso contrário, iniciamos o temporizador para incrementar os segundos a cada segundo
        temporizador = setInterval(function() {
            segundos++;
            if(segundos === 60) {
                segundos = 0;
                minutos++;
                if(minutos === 60) {
                    minutos = 0;
                    horas++;
                }
            }
            atualizarDisplay(); // Atualiza o display com os novos valores
        }, 1000);
        botaoIniciarParar.innerHTML = "Parar";
    };
    emExecucao = !emExecucao; // Alterna o estado do cronômetro (executando/parado)
};

// Função que reseta o cronômetro para o valor inicial 00:00:00
function resetar() {
    clearInterval(temporizador); // Para o temporizador
    [horas, minutos, segundos] = [0, 0, 0]; // Reseta os valores
    atualizarDisplay(); // Atualiza o display com os valores zerados
    botaoIniciarParar.innerHTML = "iniciar";
    emExecucao = false; // Define o estado como parado
}