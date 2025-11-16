Olá\! O erro que você está vendo, **`SyntaxError: Missing initializer in const declaration`**, geralmente ocorre porque você está tentando executar código **TypeScript** (`const a: string = 'Hello World';`) diretamente em um ambiente **Node.js** que espera **JavaScript** puro, sem ter compilado ou transpilado o código antes.

## 🔎 Análise do Erro

  * **Código:** `const a: string = 'Hello World';`
  * **Problema:** A parte `: string` é a **anotação de tipo** do **TypeScript**. O Node.js padrão (que executa JavaScript) não entende essa sintaxe.
  * **Mensagem de Erro:** **`SyntaxError: Missing initializer in const declaration`**. O Node.js está confuso com o que vê após `const a` e, de alguma forma, interpreta que o valor inicial (`= 'Hello World'`) está faltando, embora não esteja. A confusão se deve à sintaxe de tipagem que ele não reconhece.
  * **Causa Raiz:** O ambiente de execução (Node.js) não suporta a sintaxe do TypeScript nativamente.

-----

## 🛠️ Como Corrigir

Existem duas maneiras principais de resolver isso:

### 1\. Remover a Anotação de Tipo (Usar JavaScript Puro)

Se você pretende executar o arquivo como JavaScript normal, simplesmente **remova a anotação de tipo** do TypeScript. O Node.js aceitará isso sem problemas, e o tipo será inferido:

```javascript
const a = 'Hello World'; // Versão corrigida em JavaScript
console.log(a); // Para testar
```

### 2\. Configurar para Executar TypeScript (Recomendado para Projetos TS)

Se você **quer** escrever em TypeScript e usar a tipagem, você precisa configurar um processo de transpile/execução para que o Node.js possa entender o código.

  * **Para Testes Rápidos/Scripts:** Use ferramentas como `ts-node`.

    ```bash
    # Instale ts-node e typescript no seu projeto
    npm install -g ts-node typescript # Para instalação global
    # OU
    npm install --save-dev ts-node typescript # Para instalação local

    # Execute o arquivo .ts
    ts-node seu_arquivo.ts
    ```

  * **Para Projetos Maiores (O Mais Comum):** Use o compilador oficial do TypeScript (`tsc`) para converter seu arquivo `.ts` em um arquivo `.js` antes de executá-lo com o Node.js.

    1.  **Compile:** `tsc`
    2.  **Execute:** `node dist/seu_arquivo.js` (ou onde o `tsc` salvar a saída).

O erro **`TypeError: Unknown file extension ".ts"`** ao executar `ts-node hello-world.ts` indica que o **Node.js** está tentando carregar seu arquivo como um **Módulo ES (ESM)**.

Isso acontece quando o Node.js em sua versão moderna (a que você está usando, v21.7.0) detecta que está no modo ESM, mas não sabe como lidar com a extensão `.ts` nesse contexto.

-----

## 💡 Como Corrigir Este Erro

A correção mais comum envolve garantir que o **`ts-node`** e o **Node.js** estejam configurados para trabalhar juntos no modo correto, geralmente o **CommonJS** para scripts simples ou configurando explicitamente o **ESM** para TypeScript.

### 1\. Corrigir Configuração via `tsconfig.json` (Recomendado)

O `ts-node` usa seu arquivo de configuração **`tsconfig.json`** para saber como transpilar o código. Você precisa definir o sistema de módulos (module system).

Crie ou atualize o arquivo **`tsconfig.json`** na raiz do seu projeto com as seguintes configurações:

```json
{
  "compilerOptions": {
    "module": "CommonJS", // Use CommonJS para evitar problemas com o carregamento do Node.js
    "target": "ES2020",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "outDir": "./dist"
  },
  "ts-node": {
    "esm": false // Explicitamente diga ao ts-node para não usar o modo ESM
  }
}
```

-----

### 2\. Corrigir Configuração via `package.json`

Se a opção acima não funcionar ou se você não tiver um `tsconfig.json`, verifique o arquivo **`package.json`**. A presença de **`"type": "module"`** no `package.json` força o Node.js a usar o modo ESM, causando esse erro.

Se você estiver apenas fazendo um script simples, remova ou comente essa linha:

```json
// package.json
{
  "name": "typescript-project",
  // REMOVA ou COMENTE a linha abaixo se não precisar de módulos ES
  // "type": "module", 
  "scripts": {
    "start": "ts-node hello-world.ts"
  }
}
```

Se você **precisa** usar módulos ES (`import`/`export`), você deve garantir que o `ts-node` saiba como carregar, habilitando o modo **ESM nativo** para `ts-node`:

```bash
# Execute com a flag --esm
ts-node --esm hello-world.ts
```

Ou adicione isso nas suas configurações do `ts-node` no `tsconfig.json` (como mostrado no Ponto 1).