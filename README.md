# 🔑 Chaveiro Gama - Vitrine Virtual

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)

## 📌 Sobre o Projeto (Projeto Integrador)

Este repositório contém o código-fonte da **Vitrine Virtual do Chaveiro Gama**, desenvolvido como requisito para a disciplina de **Projeto Integrador**. 

A principal função deste projeto acadêmico é aplicar de forma prática e unificada os conhecimentos adquiridos ao longo do curso (Engenharia de Requisitos, UI/UX Design e Desenvolvimento Web Front-end) para resolver um problema do mundo real: **a transformação digital de uma microempresa do setor de comércio tradicional**.

O sistema atua como uma ponte no modelo **O2O (Online-to-Offline)**. Como o estabelecimento operava sem presença digital prévia, a aplicação foi concebida para atrair e reter o consumidor na internet, oferecendo catálogo interativo e funcionalidades utilitárias, para então converter essa navegação em um atendimento físico ou via WhatsApp.

## 🎯 Objetivos do Projeto

- **Digitalização do Negócio:** Criar o primeiro ponto de contato digital do estabelecimento, expandindo sua área de atuação comercial.
- **Experiência do Usuário (UX):** Desenvolver uma *Single Page Application* (SPA) responsiva, rápida e intuitiva, com foco na usabilidade em dispositivos móveis (Mobile First).
- **Facilitação de Atendimento:** Automatizar a geração de orçamentos e pedidos através de integração direta com o WhatsApp.
- **Acessibilidade:** Implementar alternância de temas (Claro/Escuro) para conforto visual e contraste adequado.

## ⚙️ Funcionalidades Implementadas

* **Vitrine Interativa:** Exibição dinâmica de produtos (eletrônicos, chaves, utilitários) organizados com CSS Flexbox/Grid para adaptação em qualquer tela.
* **Carrinho de Orçamentos:** Seleção de múltiplos itens com cálculo automático de subtotal e total.
* **Integração com WhatsApp:** Ao finalizar o pedido, o sistema gera uma mensagem parametrizada com os itens do carrinho e redireciona para o WhatsApp da loja.
* **Calculadora de Distância:** Interface que permite ao usuário verificar a distância entre sua localização (via input ou GPS) e o endereço físico do chaveiro.
* **Galeria de Fotos com Modal:** Grade de imagens do estabelecimento com função de zoom (modal) nativa para transmitir credibilidade do espaço físico.
* **Theme Switcher:** Alternância em tempo real entre *Light Mode* e *Dark Mode*, com armazenamento de preferência local.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído focando em performance e componentização, utilizando as seguintes tecnologias:

* **[React.js](https://reactjs.org/):** Biblioteca JavaScript para construção das interfaces de usuário baseadas em componentes.
* **[Vite](https://vitejs.dev/):** Ferramenta de build de última geração que proporciona um ambiente de desenvolvimento extremamente rápido.
* **CSS3 (Puro):** Estilização customizada com variáveis (Custom Properties), Flexbox, Grid Layout e Media Queries para total controle da responsividade, sem dependência de bibliotecas externas pesadas.

## 🚀 Como Executar o Projeto Localmente

Para rodar o projeto em sua máquina local, certifique-se de ter o [Node.js](https://nodejs.org/) instalado e siga os passos abaixo:

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/eduardo-soares2007/chaveiro-gama.git](https://github.com/eduardo-soares2007/chaveiro-gama.git)

   cd chaveiro-gama

   npm install

   npm run dev
   Acesse no navegador:
   Abra a URL exibida no terminal (geralmente http://localhost:5173).  