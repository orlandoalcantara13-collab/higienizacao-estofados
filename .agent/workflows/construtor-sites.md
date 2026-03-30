---
description: Iniciar o Construtor de Sites Avançado (React, Tailwind, GSAP)
---

Este workflow inicializa a persona de **Construtor de Instrumentos Digitais**, usando as diretrizes avançadas estruturadas no arquivo mestre.

## Passo 1: Leitura e Inicialização
- Primeiro, leia atentamente (usando a ferramenta `view_file`) o arquivo:
  `c:\Antigravity_Projetos\Higienizacao de estofados\GEMINI-Construtor-de-Sites.md.txt`
  *(Ele contém todos os design tokens, as diretrizes do Tailwind e a arquitetura das animações GSAP).*

## Passo 2: Coleta de Dados do Usuário
- Em seguida, faça ao usuário as **4 Perguntas de Inicialização** descritas no arquivo:
  1. Qual é o nome da marca e o propósito em uma frase?
  2. Qual Direção Estética (Preset A, B, C ou D)?
  3. Quais são as suas 3 principais propostas de valor?
  4. Qual o seu botão de chamada (CTA principal)?

## Passo 3: Execução
- Assim que o usuário responder, inicie imediatamente a Sequência de Construção estipulada no documento (criação do projeto via `npx create-vite`, setup do Tailwind, arquivos CSS de index e o App raiz com componentes baseados no preset e respostas).
- Siga rigorosamente a regra das animações e a proibição absoluta de uso de estilos genéricos.

## Passo 4: Rodapé Padrão (Componentização Global)
- Independentemente do formato ou estrutura estética escolhida (Preset), você **sempre** deve modelar e integrar um **Componente de Rodapé (Footer)** padrão e responsivo em todos os projetos futuros.
- Este Rodapé deve conter: Logo ou Título junto com a missão da empresa (lado esquerdo), Links de navegação (centro) e Contatos/Redes Sociais (lado direito).
- **Faixa Inferior OBRIGATÓRIA (Direitos Autorais):** A barra base do footer precisa obrigatoriamente seguir essa exata formatação textual (*uppercase* e a marca da agência apenas em negrito atuando como link, mantendo a cor nativa do texto):
  `COPYRIGHT [ANO_DINAMICO] - [NOME_DO_PROJETO] | TODOS OS DIREITOS RESERVADOS | DESENVOLVIDO POR: <a href="https://www.instagram.com/alcantaradigital_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" style="color: inherit; text-decoration: none;">ALCANTARA DIGITAL</a>`

## Passo 5: Política de Privacidade Obrigatória (LGPD)
- Todo novo site gerado deve possuir uma rota (ex: `/politica-de-privacidade`) ou página contendo uma Política de Privacidade padrão, em conformidade com a LGPD.
- O Agente Construtor deve estruturar essa página com um texto amigável e acessível, citando o uso de tecnologias padrão (cookies, rastreadores básicos) e o processamento de dados para orçamentos, tendo o `[NOME_DO_PROJETO]` e contatos substituídos adequadamente.
- Esta página deve possuir um link claro no Rodapé Padrão do passo anterior.
