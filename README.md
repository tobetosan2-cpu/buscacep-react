# 📍 BuscaCEP

<p align="center">
  <strong>Aplicação web para consulta de endereços através de CEP.</strong>
</p>

<p align="center">
  Desenvolvida com React + Vite e integração com a API pública ViaCEP.
</p>

---

## 🚀 Sobre o projeto

O **BuscaCEP** é uma aplicação web desenvolvida com **React** que permite consultar informações de endereços brasileiros utilizando um CEP.

A aplicação realiza a consulta através da **API ViaCEP** e apresenta os dados de maneira organizada e intuitiva.

Este projeto foi desenvolvido com o objetivo de colocar em prática conceitos importantes de desenvolvimento Frontend, como **componentização, estados, eventos, consumo de APIs, manipulação de dados e renderização dinâmica**.

---

## ✨ Funcionalidades

- 🔎 Consulta de endereço através do CEP
- 🌐 Integração com API externa
- 📮 Exibição do CEP
- 🏠 Exibição do logradouro
- 📍 Exibição do bairro
- 🏙️ Exibição da cidade
- 🗺️ Exibição do estado
- 🇧🇷 Informações relacionadas à UF
- 🔍 Busca e filtragem de informações
- 📋 Organização dos resultados em cards
- 📱 Interface responsiva
- ⚠️ Tratamento de consultas inválidas

---

## 🔎 Exemplo de consulta

O usuário pode informar um CEP como:

```text
01001000
```

A aplicação realiza a consulta e apresenta os dados correspondentes ao endereço encontrado.

---

## 🛠️ Tecnologias utilizadas

<p>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

</p>

---

## 🌐 API utilizada

O projeto utiliza a **ViaCEP**, uma API pública para consulta de CEPs brasileiros.

Exemplo de requisição:

```text
https://viacep.com.br/ws/01001000/json/
```

Exemplo de resposta:

```json
{
  "cep": "01001-000",
  "logradouro": "Praça da Sé",
  "bairro": "Sé",
  "localidade": "São Paulo",
  "uf": "SP"
}
```

---

## 📂 Estrutura do projeto

```text
buscacep-react/
│
├── public/
│
├── src/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ▶️ Como executar o projeto

### 1️⃣ Clone o repositório

```bash
git clone https://github.com/tobetosan2/buscacep-react.git
```

### 2️⃣ Acesse a pasta do projeto

```bash
cd buscacep-react
```

### 3️⃣ Instale as dependências

```bash
npm install
```

### 4️⃣ Execute o projeto

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para acessar a aplicação pelo navegador.

---

## 🧠 Conceitos aplicados

Durante o desenvolvimento deste projeto foram aplicados conceitos como:

- ⚛️ Componentização com React
- 🎯 Manipulação de estados
- 🖱️ Eventos
- 🌐 Consumo de API
- ⏳ Requisições assíncronas
- 📦 Manipulação de dados JSON
- 🔄 Renderização dinâmica
- 🔎 Busca e filtragem de informações
- ⚠️ Tratamento de erros
- 📱 Responsividade
- ⚡ Organização do projeto utilizando Vite
- 🔧 Versionamento com Git e GitHub

---

## 🎯 Objetivo do projeto

O BuscaCEP foi desenvolvido como parte do meu processo de aprendizado e evolução profissional na área de tecnologia.

O projeto demonstra na prática conhecimentos relacionados a:

**React • JavaScript • APIs • Vite • HTML • CSS • Git/GitHub**

Além do desenvolvimento da interface, o projeto trabalha com **consulta, recebimento, tratamento e apresentação de dados provenientes de uma API externa**.

---

## 👨‍💻 Autor

### Carlos Santos

🎓 Estudante de **Análise e Desenvolvimento de Sistemas (ADS)**

💻 Desenvolvimento  
📊 Dados  
⚙️ Automação

**GitHub:**  
https://github.com/tobetosan2

---

## 📈 Em evolução

Este projeto faz parte do meu portfólio profissional e poderá receber novas funcionalidades e melhorias conforme avanço nos estudos e no desenvolvimento de novas habilidades.

---

⭐ **Obrigado por visitar o projeto!**
