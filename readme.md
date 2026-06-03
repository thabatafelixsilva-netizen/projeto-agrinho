# 🚜 Agrinho 2026 — Agro Forte, Futuro Sustentável

Este projeto é uma aplicação web interativa e responsiva desenvolvida para o **Concurso Agrinho 2026**. O objetivo da página é conscientizar os utilizadores sobre a importância do equilíbrio entre a alta produtividade agrícola e a preservação do meio ambiente, utilizando elementos visuais e uma ferramenta prática de simulação.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Estrutura do Código](#-estrutura-do-código)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Como Executar](#-como-executar)
- [Melhorias e Boas Práticas Aplicadas](#-melhorias-e-boas-práticas-aplicadas)

---

## 🌱 Sobre o Projeto

A agricultura moderna enfrenta o desafio de alimentar uma população global crescente enquanto protege os recursos naturais do planeta. Este website simula o impacto socioambiental de diferentes escolhas no manejo do campo, demonstrando de forma clara que a tecnologia e a sustentabilidade devem caminhar juntas para garantir o futuro do ecossistema e das próximas gerações.

---

## ✨ Funcionalidades

- **Layout Responsivo:** Desenvolvido com uma abordagem moderna (Mobile-First adaptável), garantindo visualização perfeita em computadores, tablets e smartphones.
- **Cartões Informativos:** Apresentação clara dos pilares do agro moderno: *Produção Forte* e *Ambiente Protegido*.
- **Simulador Interativo:** Um painel dinâmico onde o utilizador escolhe uma prática agrícola e recebe um feedback visual e textual imediato sobre as consequências dessa ação:
  - ⚠️ **Uso Desenfreado de Defensivos:** Alerta em tom vermelho sobre a contaminação do solo e lençóis freáticos.
  - 🌱 **Manejo Biológico e Orgânico:** Sucesso em tom verde sobre a manutenção da fertilidade e alimentos saudáveis.
  - 🚜 **Agricultura de Precisão:** Destaque em tom amarelo/laranja sobre a eficiência tecnológica com economia de recursos.

---

## 📂 Estrutura do Código

O projeto está organizado em três arquivos principais na raiz do diretório:

1. **`index.html`**
   - Define a estrutura semântica da página (`<header>`, `<main>`, `<section>`, `<footer>`).
   - Contém a marcação dos cartões institucionais e os botões interativos ligados ao motor de simulação.

2. **`style.css`**
   - Responsável pela identidade visual, utilizando uma paleta de cores inspirada na natureza e na terra (tons de verde e laranja).
   - Implementa transições suaves (`transition`), efeitos de foco/passagem de rato (`:hover`, `:focus`) com elevação dos botões (`translateY`), e flexibilidade de layout através do Flexbox com quebra de linha automática (`flex-wrap`).

3. **`script.js`**
   - Contém a função lógica `simular(acao)`.
   - Modifica dinamicamente o Document Object Model (DOM), injetando o veredicto da simulação, alterando a cor de fundo e a borda do painel de resultados de acordo com o nível de sustentabilidade da escolha.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica e acessível.
- **CSS3:** Estilização avançada, transições, gradientes e design responsivo (Flexbox).
- **JavaScript (Vanilla):** Lógica de programação pura para manipulação de eventos e dinamismo da interface.

---

## 🚀 Como Executar

Como o projeto foi construído utilizando tecnologias web nativas (Client-Side), não é necessário instalar dependências ou compiladores.

1. Faça o download ou clone este repositório.
2. Certifique-se de que os três ficheiros (`index.html`, `style.css`, `script.js`) estão na **mesma pasta**.
3. Abra o ficheiro `index.html` em qualquer navegador web moderno (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, etc.) clicando duas vezes sobre ele.
4. *Dica de Desenvolvimento:* No **Visual Studio Code**, pode utilizar a extensão **Live Server** para rodar o projeto num servidor local com atualização em tempo real.

---

## 🎨 Melhorias e Boas Práticas Aplicadas

- **Acessibilidade & Usabilidade:** Os botões incluem o estado `:focus`, permitindo uma navegação por teclado fluida e profissional.
- **Micro-interações:** A troca de cores e estados no simulador possui um efeito de transição suavizado (`transition: all 0.5s ease`), evitando mudanças bruscas que prejudiquem a experiência do utilizador.
- **Prevenção de Bugs:** Configuração do `box-sizing: border-box` no CSS global para evitar que padding ou bordas quebrem as dimensões calculadas dos elementos.

---

<p align="center">
  <strong>Projeto Desenvolvido para o Concurso Agrinho 2026 | Futuro Sustentável</strong>
</p>