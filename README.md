# DIGITAXI Fiscal — Versão Profissional

Sistema web em HTML, CSS e JavaScript, conectado ao projeto Firebase:

- Projeto: `faturamento-digitaxi`
- Authentication por e-mail e senha
- Cloud Firestore para dados compartilhados
- Cloud Storage para PDF/XML
- Sincronização em tempo real

## Recursos

- Login individual;
- Perfis: Administrador, Financeiro e Consulta;
- Cadastro e gestão de usuários;
- Cadastro de empresas;
- Cadastro de Nota Fiscal e CT-e;
- Número do documento;
- Data de emissão, vencimento e pagamento;
- Forma de pagamento;
- Upload de PDF/XML;
- Dashboard com indicadores e gráfico;
- Controle automático de vencimentos;
- Pesquisa e filtros;
- Histórico de alterações;
- Exportação CSV para contabilidade;
- Impressão e salvamento em PDF;
- Tema claro e escuro;
- Layout responsivo.

## 1. Ativar Authentication

No Firebase Console:

1. Abra **Authentication**.
2. Clique em **Começar**.
3. Abra **Sign-in method**.
4. Ative **E-mail/senha**.
5. Abra **Users**.
6. Crie o primeiro usuário com o e-mail:

```text
financeiro@digitaxi.com.br
```

Esse e-mail recebe automaticamente o perfil de Administrador no primeiro login.

> Depois do primeiro acesso, use o menu **Usuários** para criar as demais contas.

## 2. Criar o Firestore

1. Abra **Firestore Database**.
2. Clique em **Criar banco de dados**.
3. Escolha **Modo de produção**.
4. Escolha a região.
5. Abra a aba **Rules**.
6. Apague o conteúdo atual.
7. Cole o conteúdo de `firestore.rules`.
8. Clique em **Publicar**.

## 3. Ativar o Storage

1. Abra **Storage**.
2. Clique em **Começar**.
3. Escolha a região.
4. Abra a aba **Rules**.
5. Cole o conteúdo de `storage.rules`.
6. Clique em **Publicar**.

Observação: dependendo das regras comerciais atuais do Firebase, o Cloud Storage pode exigir ativação de faturamento no projeto. Caso não queira usar anexos, o restante do sistema funciona normalmente sem Storage.

## 4. Executar localmente

Não abra `index.html` pelo endereço `file:///`.

### VS Code + Live Server

1. Abra esta pasta no VS Code.
2. Instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.

## 5. Publicar na Vercel

1. Envie a pasta para um repositório GitHub.
2. Abra a Vercel.
3. Importe o repositório.
4. Framework Preset: **Other**.
5. Build Command: deixe vazio.
6. Output Directory: deixe vazio.
7. Publique.

Depois, no Firebase Authentication:

1. Abra **Settings**.
2. Abra **Authorized domains**.
3. Adicione o domínio fornecido pela Vercel, caso ele não apareça automaticamente.

## Perfis

### Administrador

- Visualiza todos os dados;
- Cadastra e edita documentos;
- Exclui documentos;
- Cadastra empresas;
- Gerencia usuários;
- Acessa relatórios e histórico.

### Financeiro

- Visualiza os dados;
- Cadastra e edita documentos;
- Registra pagamentos;
- Cadastra e edita empresas;
- Exporta relatórios.

### Consulta

- Apenas visualiza documentos, empresas, vencimentos, relatórios e histórico.

## Coleções usadas

```text
usuarios
empresas
documentos
historico
```

## Segurança

A chave `apiKey` do Firebase usada no navegador identifica o projeto, mas não substitui as regras de segurança. A proteção dos dados é realizada por:

- Firebase Authentication;
- `firestore.rules`;
- `storage.rules`;
- Perfis registrados na coleção `usuarios`.

Nunca publique regras como:

```text
allow read, write: if true;
```
