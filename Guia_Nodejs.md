
### 🚀 Primeiros Passos com Node.js

#### 1\. Instalação e Verificação

  * **Instale o Node.js:** Vá para o site oficial do [Node.js](https://www.google.com/search?q=https://nodejs.org/pt-br/) e baixe a versão **LTS** (Long-Term Support - Suporte de Longo Prazo), pois é a mais estável e recomendada para a maioria dos usuários.
  * **Verifique a Instalação:** Abra o seu terminal (ou Prompt de Comando/PowerShell) e digite os seguintes comandos para verificar se a instalação foi bem-sucedida. Eles também instalam o **NPM** (Node Package Manager).
    ```bash
    node -v  # Deve mostrar a versão do Node.js
    npm -v   # Deve mostrar a versão do NPM
    ```

#### 2\. Seu Primeiro "Hello World" (Puro Node.js)

1.  Crie uma nova pasta para o seu projeto:
    ```bash
    mkdir meu-primeiro-node
    cd meu-primeiro-node
    ```
2.  Crie um arquivo chamado `app.js` e adicione o JavaScript mais básico:
    ```javascript
    // app.js
    console.log("Olá, Node.js! Este é o JavaScript rodando fora do navegador.");
    ```
3.  Execute o arquivo no terminal:
    ```bash
    node app.js
    ```
    Você verá a mensagem impressa no console\! Isso prova que o Node.js está funcionando.

#### 3\. Criando um Servidor Web Simples (Com Express)

Na prática, a maioria dos projetos Node.js usa um framework para simplificar a criação de rotas e manipulação de requisições, sendo o **Express.js** o mais popular.

1.  **Inicialize o Projeto e Instale o Express:**
    ```bash
    npm init -y  # Cria o arquivo package.json
    npm install express
    ```
2.  **Crie o Servidor em `server.js`:**
    ```javascript
    // server.js
    const express = require('express');
    const app = express();
    const port = 3000;

    // Define uma rota para o endereço raiz (/)
    app.get('/', (req, res) => {
      res.send('Servidor Node com Express: Olá, Mundo!');
    });

    // Inicia o servidor na porta definida
    app.listen(port, () => {
      console.log(`Servidor rodando em http://localhost:${port}`);
    });
    ```
3.  **Execute o Servidor:**
    ```bash
    node server.js
    ```
    Abra seu navegador e acesse `http://localhost:3000`. 🎉

-----

### 📚 Tutoriais Recomendados (Em Português)

  * **Para Iniciantes Totais:**

      * **Tutorial: Node.js no Windows para iniciantes - Microsoft Learn:** Oferece um passo a passo claro, desde a instalação até o uso do Express.
      * **Curso de Node.js Para Completos Iniciantes (Vídeo - YouTube):** Um curso em vídeo que aborda desde a teoria básica (o que é o Node, módulos) até a criação do primeiro servidor web.

  * **Foco na Construção de API (Backend):**

      * **Criando API do Zero com Node e Express (Vídeo - YouTube):** Excelente para quem quer começar a construir serviços de *backend* (APIs RESTful), que é o uso mais comum do Node.js.

## Modulo com erro:  code: 'MODULE_NOT_FOUND'

`$ npm install prompt-sync`

Vou dividir em:

1. *Pré-requisitos essenciais (o mínimo)*
2. *O que aprender de Node.js especificamente*
3. *O que aprender de TypeScript*
4. *Conceitos essenciais de APIs REST*
5. *Base do NestJS (rápido e direto)*
6. *Um roteiro prático de aprendizagem (7 dias)*

---

# ✅ 1. *Pré-requisitos essenciais*

Antes de começar NestJS, você precisa conhecer:

### ✔ *JavaScript (intermediário)*

* Variáveis
* Funções
* Objetos
* Arrays
* Promises
* Async / Await

Não precisa ser avançado, mas precisa estar confortável com funções assíncronas.

---

# ✅ 2. *Node.js – Conhecimentos realmente necessários para APIs*

Você NÃO precisa aprender tudo de Node.
Basta entender:

### ✔ Como funciona o event loop (conceito básico)

### ✔ Módulos (import/export)

### ✔ npm / npx

### ✔ Como rodar um servidor

### ✔ Como lidar com erros assíncronos

### ✔ Como organizar arquivos e pastas

Depois disso, o NestJS faz o resto por você.

---

# ✅ 3. *TypeScript — essencial no NestJS*

NestJS é 100% baseado em TypeScript, então você precisa do básico:

### ⚡ O que realmente importa:

* Tipos (string, number, boolean, Date, etc.)
* Tipos customizados (type, interface)
* Generics (não precisa avançado)
* Decorators (importantíssimo no NestJS!)
* Classes
* Métodos
* Construtores

Se souber isso, já consegue usar 90% do NestJS.

---

# ✅ 4. *Conceitos essenciais de APIs REST*

Você precisa entender:

### ✔ O que é um endpoint

### ✔ Métodos HTTP: GET, POST, PATCH, PUT, DELETE

### ✔ Query params

### ✔ Route params

### ✔ Headers

### ✔ Body (JSON)

### ✔ Status codes

### ✔ Respostas (payloads)

### ✔ Segurança básica (JWT, API Keys — depois)

E, muito importante:

### ✔ CRUD (Create / Read / Update / Delete)

Se você entende CRUD → você entende 70% das APIs.

---

# ✅ 5. *Essenciais do NestJS*

Aqui é o núcleo do que você precisa aprender:

---

## 5.1 *Modules*

São responsáveis por agrupar partes da aplicação.
→ Toda API NestJS começa com módulos.

---

## 5.2 *Controllers*

Recebem a requisição HTTP.
São equivalentes às “rotas” do Express.

Exemplo:

ts
@Get('users')
findAll() {}


---

## 5.3 *Services*

Onde fica a lógica.
Controllers chamam services.

Exemplo:

ts
@Injectable()
export class UserService {
  findAll() { ... }
}


---

## 5.4 *DTOs*

Objeto que valida entrada de dados.
Com class-validator você garante:

* tipo correto
* campos obrigatórios
* formatos

Exemplo:

ts
class CreateUserDto {
  @IsString()
  name: string;
}


---

## 5.5 *Models (Schemas)*

Se usar MongoDB → Mongoose.
Se usar SQL → Prisma.

---

## 5.6 *Pipes (validação)*

Fazem validação automática de DTOs.

---

## 5.7 *Swagger*

Documentação automática (você já viu como funciona 👌).

---

# 🎯 6. *Roteiro prático (7 dias)*

### *📅 Dia 1 – JavaScript e Async/Await*

* callbacks
* promises
* async/await
* imports/exports

---

### *📅 Dia 2 – TypeScript (básico ao necessário)*

* interface
* type
* classes
* decorators
* tipos básicos

---

### *📅 Dia 3 – Node.js*

* npm
* scripts
* node vs ts-node
* estrutura de projeto

---

### *📅 Dia 4 – Introdução ao NestJS*

* criar um projeto
* entender módulos
* criar o primeiro controller e service

---

### *📅 Dia 5 – CRUD completo*

* POST / GET / PATCH / DELETE
* DTOs
* validações
* Pipes

---

### *📅 Dia 6 – Banco de Dados*

Escolha:

* MongoDB (Mongoose)
* SQL (Prisma)

Criar:

* schema
* model
* service de banco
* queries

---

### *📅 Dia 7 – Documentação, testes e boas práticas*

* Swagger
* Interceptors
* Middleware
* Filtros de exceção
* Como organizar pastas

---

Como você *já sabe Python, podemos montar um projeto prático em NestJS focado em **conceitos equivalentes ao que você já usa em Python (Flask/Django/FastAPI)*.
Assim você aprende rápido, sem enrolação.

---

# 🚀 *PROJETO PRÁTICO – “Gerenciador de Dispositivos IoT”*

Esse projeto vai te ensinar:

✔ CRUD real completo
✔ Conexão com banco de dados (MongoDB)
✔ DTOs com validação
✔ Controllers vs Services
✔ Rotas REST
✔ Documentação Swagger
✔ Estrutura profissional de pastas
✔ Atualização com $set
✔ Soft delete
✔ Logs e interceptors
✔ Paginação

Exatamente o tipo de API que empresas usam.

---

# 🧱 *Arquitetura final do projeto*


iot-api/
│
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── devices/
│   │   ├── devices.controller.ts
│   │   ├── devices.service.ts
│   │   ├── devices.module.ts
│   │   ├── dto/
│   │   │   ├── create-device.dto.ts
│   │   │   └── update-device.dto.ts
│   │   └── schemas/device.schema.ts
│   │
│   └── common/
│       ├── pipes/
│       ├── interceptors/
│       ├── filters/
│       └── utils/
│
├── .env
└── package.json


---

# 📌 *Descrição do projeto*

Você vai criar uma API que gerencia dispositivos IoT:

* cadastrar dispositivo
* listar (com paginação -> ?page=1&limit=10)
* buscar por ID
* atualizar parcialmente
* desativar ou excluir
* logar cada requisição
* documentar tudo com Swagger

---

# 📡 *Endpoints*

| Método | Rota           | Descrição                         |
| ------ | -------------- | --------------------------------- |
| POST   | /devices     | Criar dispositivo                 |
| GET    | /devices     | Listar todos (com paginação)      |
| GET    | /devices/:id | Buscar por ID                     |
| PATCH  | /devices/:id | Atualizar parcialmente (set)      |
| DELETE | /devices/:id | Soft delete (status = "inactive") |

---

# 🗄 *Banco de dados*

Vamos usar *MongoDB com Mongoose*, porque é rápido e similar ao que você deve ter visto em Python com ODMs (como MongoEngine).

---

# 🛠 *1. Gerar o projeto NestJS*

bash
npm i -g @nestjs/cli
nest new iot-api


---

# 🛠 *2. Instalar dependências*

bash
npm install @nestjs/mongoose mongoose class-validator class-transformer


---

# 🛠 *3. Criar o módulo “Devices”*

bash
nest g module devices
nest g controller devices
nest g service devices


---

# 🛠 *4. Criar o schema do MongoDB*

### *src/devices/schemas/device.schema.ts*

ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Device {
  @Prop({ required: true })
  name: string;

  @Prop()
  type: string;

  @Prop({ default: Date.now })
  created_at: Date;

  @Prop({ default: Date.now })
  last_update: Date;

  @Prop({ default: 'active' })
  status: string;
}

export const DeviceSchema = SchemaFactory.createForClass(Device);


---

# 🛠 *5. DTO – CreateDevice*

### *src/devices/dto/create-device.dto.ts*

ts
import { IsString, IsOptional } from 'class-validator';

export class CreateDeviceDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  type?: string;
}


---

# 🛠 *6. DTO – UpdateDevice*

### *src/devices/dto/update-device.dto.ts*

ts
import { IsOptional, IsString } from 'class-validator';

export class UpdateDeviceDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  status?: string;
}


---

# 🛠 *7. Service – Lógica da API*

### *src/devices/devices.service.ts*

```ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { Device } from './schemas/device.schema';

