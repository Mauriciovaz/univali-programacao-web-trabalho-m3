# Trabalho M3 - Programação Web

Projeto dividido em duas partes:

- `backend/` — API em Node.js + Express + Prisma (MySQL), porta `3333`
- `frontend/` — aplicação Vue 3 + Vite

## Pré-requisitos

- Node.js `^22.18.0` ou `>=24.12.0`
- MySQL rodando (ex.: XAMPP)

## Backend

### 1. Instalar dependências

```bash
cd backend
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo de exemplo e preencha os valores:

```bash
cp .env.example .env
```

```env
DATABASE_URL="mysql://root:@localhost:3306/nome_do_banco"

EMAIL_ADMIN=
SENHA_ADMIN=

EMAIL_VENDEDOR1=
SENHA_VENDEDOR1=

EMAIL_VENDEDOR2=
SENHA_VENDEDOR2=

JWT_SECRET=
JWT_EXPIRES_IN=
```

As variáveis `EMAIL_*` e `SENHA_*` são usadas pelo seed para criar os usuários iniciais.

#### Gerar o `JWT_SECRET`

Use uma string aleatória e longa. Para gerar uma com o Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copie o valor gerado para `JWT_SECRET` no `.env`. Não versione esse valor: se ele mudar, os tokens já emitidos deixam de ser válidos.

### 3. Rodar as migrations

Aplicar as migrations existentes no banco:

```bash
npx prisma migrate deploy
# ou
npm run prisma:deploy
```

Em desenvolvimento, após alterar o `prisma/schema.prisma`, crie uma nova migration:

```bash
npx prisma migrate dev --name nome_da_migration
```

Gerar o Prisma Client (feito automaticamente pelo `migrate dev`, mas pode ser rodado manualmente):

```bash
npx prisma generate
```

Para apagar o banco e recriar tudo do zero (migrations + seed):

```bash
npx prisma migrate reset
```

> Atenção: `migrate reset` apaga todos os dados do banco.

### 4. Rodar o seed

```bash
npx prisma db seed
```

Executa o arquivo `prisma/seed.js`.

### 5. Iniciar o servidor

```bash
npm run dev
```

API disponível em `http://localhost:3333/api/`.

## Frontend

### 1. Instalar dependências

```bash
cd frontend
npm install
```

### 2. Iniciar em modo de desenvolvimento

```bash
npm run dev
```

Acesse o endereço exibido no terminal (padrão `http://localhost:5173`).

A URL da API está definida em `src/services/api.js` (`http://localhost:3333/api/`).

### Outros comandos

```bash
npm run build     # gera a build de produção em dist/
npm run preview   # serve a build de produção localmente
npm run lint      # roda oxlint e eslint
```
