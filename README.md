<div align="center">

# 🐾 PetCare

### Cuidado que acolhe. Saúde e bem-estar para cada fase do seu pet.

Uma landing page institucional para uma clínica veterinária fictícia, criada para apresentar serviços, transmitir confiança e oferecer uma experiência digital acolhedora para tutores e seus animais.

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-Styles-000000?style=for-the-badge&logo=cssmodules&logoColor=white)

</div>

---

## 📌 Sobre o projeto

O **PetCare** é um projeto front-end que apresenta o conceito de uma clínica veterinária, com foco no cuidado, na saúde e no bem-estar dos animais de estimação.

A proposta é construir uma página institucional que comunique os serviços oferecidos, destaque os diferenciais do atendimento e facilite a navegação dos tutores pelas principais informações da clínica.

O projeto foi desenvolvido com **React**, utilizando componentes reutilizáveis e CSS Modules para organizar a interface e seus estilos.

> **Importante:** PetCare é um protótipo visual fictício. As informações de contato, endereço, horários e depoimentos exibidos são ilustrativos. O projeto não realiza agendamentos nem representa uma clínica em funcionamento.

## 🎯 Objetivos

- Desenvolver uma landing page institucional para o segmento veterinário.
- Apresentar serviços de cuidado e bem-estar animal de maneira clara.
- Criar uma interface acolhedora, organizada e responsiva.
- Aplicar componentização com React e organização de estilos com CSS Modules.
- Trabalhar conceitos de UI/UX, hierarquia visual e navegação por seções.

## ✨ Seções e recursos

- **Página inicial:** apresentação da proposta da PetCare e chamadas para conhecer os serviços ou acessar a área de contato.
- **Serviços:** cards ilustrativos para consultas, vacinação, exames e banho e tosa.
- **Diferenciais:** apresentação dos pilares do conceito da clínica, como atendimento personalizado, profissionais qualificados e ambiente seguro.
- **Depoimentos:** seção demonstrativa com depoimentos fictícios, identificados como exemplos.
- **Contato:** área com informações ilustrativas de endereço, telefone, e-mail e horário de atendimento.
- **Navegação responsiva:** menu adaptado para dispositivos móveis, com controle de abertura e fechamento.
- **Animações:** efeitos de entrada durante a rolagem, transições e interações sutis nos elementos da interface.
- **Acessibilidade e movimento:** uso de atributos de navegação e respeito à preferência do sistema por movimento reduzido.

## 🛠️ Tecnologias utilizadas

<div align="center">

<img src="https://skillicons.dev/icons?i=react,vite,js,css" alt="React, Vite, JavaScript e CSS" />

</div>

- **React 19:** construção da interface por meio de componentes e gerenciamento de estado do menu.
- **JavaScript (ES6+):** lógica e interatividade da aplicação.
- **CSS3:** estilização, layouts responsivos, animações e transições.
- **CSS Modules:** organização e isolamento dos estilos de cada componente.
- **Vite:** ambiente de desenvolvimento e ferramenta de build.
- **Google Fonts:** utilização das famílias Poppins e Bitter.

## 🧩 Organização dos componentes

A interface é dividida em componentes para facilitar a manutenção e a evolução do projeto:

- `Header`: identidade visual e navegação principal.
- `Section1`: apresentação inicial da clínica.
- `Section2`: cards de serviços.
- `Section3`: diferenciais e proposta de atendimento.
- `Section4`: depoimentos demonstrativos.
- `Footer`: informações ilustrativas de contato e encerramento da página.

## 📁 Estrutura do projeto

```
PetCare/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── css/
│   │   │   ├── footer.module.css
│   │   │   ├── header.module.css
│   │   │   ├── section1.module.css
│   │   │   ├── section2.module.css
│   │   │   ├── section3.module.css
│   │   │   └── section4.module.css
│   │   ├── footer.jsx
│   │   ├── header.jsx
│   │   ├── section1.jsx
│   │   ├── section2.jsx
│   │   ├── section3.jsx
│   │   └── section4.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── eslint.config.js
```

## 🚀 Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- npm (gerenciador de pacotes que acompanha o Node.js).

### Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/euFehVieira/PetCare.git
   ```

2. Acesse a pasta:

   ```bash
   cd PetCare
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse no navegador o endereço local informado pelo Vite no terminal.

### Outros comandos

```bash
npm run build    # Gera a versão de produção
npm run preview  # Pré-visualiza a build de produção
npm run lint     # Executa a análise estática com ESLint
```

## 📱 Interface e experiência do usuário

O PetCare utiliza uma identidade visual voltada ao universo veterinário, com tons de verde, elementos gráficos suaves e imagens relacionadas ao cuidado animal.

A estrutura foi pensada para conduzir o visitante pelas informações em uma sequência intuitiva: apresentação da clínica, serviços, diferenciais, depoimentos demonstrativos e contato.

A responsividade e as animações contribuem para uma experiência consistente em diferentes tamanhos de tela.

## 👨‍💻 Desenvolvedor

<div align="center">

**Fernando Vieira**

Desenvolvedor Front-end | UI/UX Designer

[![GitHub](https://img.shields.io/badge/GitHub-euFehVieira-181717?style=for-the-badge&logo=github)](https://github.com/euFehVieira)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Perfil-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/perfilfernandovieira)

</div>

---

<div align="center">

Desenvolvido com dedicação, tecnologia e carinho pelo universo pet. 🐶🐱

</div>
