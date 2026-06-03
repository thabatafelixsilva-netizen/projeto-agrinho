function simular(acao) {
    const resultadoDiv = document.getElementById('resultado-simulacao');
    
    if (acao === 'agrotoxico') {
        resultadoDiv.innerHTML = "<strong>⚠️ Alerta de Desequilíbrio:</strong> O uso excessivo aumenta a produção a curto prazo, mas polui o solo e os lençóis freáticos, prejudicando o futuro da própria região.";
        resultadoDiv.style.borderLeftColor = "#d9534f"; // Vermelho de alerta
        resultadoDiv.style.backgroundColor = "#fdf7f7";
    } 
    else if (acao === 'biologico') {
        resultadoDiv.innerHTML = "<strong>🌱 Excelente Escolha:</strong> O manejo biológico reduz pragas de forma natural, mantém a terra fértil e garante alimentos mais saudáveis na mesa de todos!";
        resultadoDiv.style.borderLeftColor = "#5cb85c"; // Verde de sucesso
        resultadoDiv.style.backgroundColor = "#f4f9f4";
    } 
    else if (acao === 'tecnologia') {
        resultadoDiv.innerHTML = "<strong>🚜 Agro Forte e Inteligente:</strong> A agricultura de precisão (sensores e drones) economiza água e insumos, aplicando apenas o necessário. Máxima eficiência com mínimo impacto!";
        resultadoDiv.style.borderLeftColor = "#f0ad4e"; // Laranja/Amarelo de atenção positiva
        resultadoDiv.style.backgroundColor = "#fcf8e3";
    }
}