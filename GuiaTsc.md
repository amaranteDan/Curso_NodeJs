Aqui estão os principais comandos e *flags* (opções) que você usará para verificar e compilar seus arquivos `.ts`:

---

## ⚙️ Principais Comandos `tsc`

### 1. Inicialização e Configuração

O primeiro passo em qualquer projeto TypeScript é criar o arquivo de configuração.

| Comando | Descrição |
| :--- | :--- |
| **`tsc --init`** | Cria um arquivo de configuração `tsconfig.json` na pasta atual. Este arquivo define como o compilador (`tsc`) deve funcionar (quais *targets* de JS usar, onde salvar os arquivos compilados, quais regras de tipagem aplicar, etc.). |

---

### 2. Compilação Básica

Este é o comando que você usará para transformar seus arquivos `.ts` em arquivos `.js`.

| Comando | Descrição |
| :--- | :--- |
| **`tsc`** | Executa a compilação de todos os arquivos `.ts` do seu projeto com base nas regras definidas no **`tsconfig.json`**. |
| **`tsc nome_do_arquivo.ts`** | Compila um arquivo TypeScript específico, ignorando o `tsconfig.json` (usando as opções padrão). |

---

### 3. Modos de Verificação e Monitoramento

Essas *flags* são cruciais para o desenvolvimento, pois automatizam o processo de compilação.

| Comando/Flag | Descrição |
| :--- | :--- |
| **`tsc --watch`** ou **`tsc -w`** | Coloca o compilador em **modo de observação (watch)**. Ele executa a compilação uma vez e, em seguida, **monitora** todos os arquivos do projeto. Sempre que um arquivo `.ts` é modificado e salvo, o `tsc` o recompila automaticamente. |
| **`tsc --noEmit`** | Faz a **verificação de tipo** de todo o código sem realmente **emitir** (gerar) os arquivos `.js` compilados. Útil para verificar se o código está tipado corretamente durante a integração contínua (CI) ou em tarefas de *linting*. |
| **`tsc --version`** | Exibe a versão atual do compilador TypeScript instalado. |
| **`tsc --help`** | Exibe todas as opções e *flags* disponíveis para o compilador. |

---

## 📋 Flags Importantes para Verificação (dentro do `tsconfig.json`)

Embora não sejam comandos em si, as seguintes opções (dentro da seção `"compilerOptions"` do seu `tsconfig.json`) são vitais para a **verificação de tipos** e a **qualidade do código**:

| Opção | Valor Recomendado | Finalidade |
| :--- | :--- | :--- |
| **`strict`** | `true` | **Habilita todas as verificações de tipo rigorosas** em uma única flag. Isso inclui `noImplicitAny`, `noImplicitReturns`, `strictNullChecks`, etc. **Altamente recomendado.** |
| **`noImplicitAny`** | `true` | Causa um erro se o compilador não consegue inferir um tipo para uma variável e ela é implicitamente definida como `any`. |
| **`strictNullChecks`** | `true` | Impede que você atribua `null` ou `undefined` a variáveis que não foram explicitamente declaradas para aceitá-los (usando `string \| null`, por exemplo), forçando um tratamento mais seguro de valores nulos. |
| **`outDir`** | `"./dist"` | Especifica o diretório onde os arquivos `.js` compilados serão salvos. |
| **`rootDir`** | `"./src"` | Especifica o diretório raiz dos seus arquivos `.ts` (fontes). |