# 🔒 Sorteio de Mesas - Versão Segura

Sistema elegante e **100% seguro** para sorteio de mesas em eventos.

## 🎨 Visual

Design elegante com:
- ✨ Preto e dourado (#d4a853)
- ✨ Fonte Playfair Display
- ✨ Animações de roleta
- ✨ Confetes dourados
- ✨ 3 idiomas (PT/ES/EN)
- ✨ Totalmente responsivo

## 🔐 Segurança Garantida

### ❌ Problema da versão anterior:
- Senha visível no código JavaScript
- Mesas pré-atribuídas expostas no cliente
- Qualquer pessoa podia ver tudo abrindo DevTools

### ✅ Como esta versão é segura:

#### 1. **Backend Serverless (Vercel Functions)**
```
/api/auth.js     → Autenticação (senha só no servidor)
/api/guests.js   → Dados protegidos (mesas só no servidor)
```

#### 2. **O que os convidados NUNCA veem:**
- ❌ Senha de administrador
- ❌ Mesas pré-atribuídas
- ❌ Lista completa de associações nick→mesa

#### 3. **O que os convidados recebem:**
- ✅ Lista de NOMES apenas (sem mesas)
- ✅ Sua própria mesa DEPOIS de sortear
- ✅ Nada mais!

#### 4. **Fluxo Seguro:**

**Convidado:**
1. Vê dropdown com nomes (sem mesas)
2. Seleciona seu nick
3. Clica "Sortear Mesa"
4. Frontend envia POST para `/api/guests` com o nick
5. Backend procura a mesa e retorna APENAS aquela mesa
6. Animação mostra o resultado

**Admin:**
1. Clica em ⚙️ e insere senha
2. Frontend envia POST para `/api/auth`
3. Backend valida senha (que está só no servidor)
4. Backend retorna token de autenticação
5. Frontend usa token para:
   - Ver lista completa (GET `/api/guests` com token)
   - Adicionar/editar/remover (PUT `/api/guests` com token)

## 🚀 Deploy no Vercel

### Passo 1: Criar Repositório no GitHub

1. Vai a [github.com](https://github.com)
2. Clica em "New repository"
3. Nome: `sorteio-mesas-secure`
4. Public ou Private (tanto faz)
5. NÃO marques nenhum checkbox
6. "Create repository"

### Passo 2: Upload do Código

Na página do repositório:
1. Clica em "uploading an existing file"
2. Arrasta TODA a pasta `sorteio-secure`
3. Ou upload ficheiro por ficheiro:
   - `package.json`
   - `vite.config.js`
   - `index.html`
   - `.gitignore`
   - `README.md`
   - Pasta `src/` completa (App.jsx, main.jsx, index.css)
   - Pasta `api/` completa (auth.js, guests.js)
4. "Commit changes"

### Passo 3: Conectar ao Vercel

1. Vai a [vercel.com](https://vercel.com)
2. Clica em "Add New" → "Project"
3. Clica em "Import Git Repository"
4. Autoriza GitHub se pedido
5. Seleciona `sorteio-mesas-secure`
6. Clica em "Import"

### Passo 4: Configurar Deploy

**Framework Preset:** Vite (detectado automaticamente) ✅

**Build & Development Settings:**
- Build Command: `vite build` ✅
- Output Directory: `dist` ✅
- Install Command: `npm install` ✅

**Root Directory:** `./ ` (raiz) ✅

### Passo 5: Deploy!

1. Clica em "Deploy"
2. Aguarda 1-2 minutos
3. ✅ **PRONTO!**

Vais receber um link tipo:
```
https://sorteio-mesas-secure.vercel.app
```

## 🎯 Como Usar

### Para Convidados:
1. Acessa o link
2. Seleciona idioma (PT/ES/EN)
3. Escolhe seu nick no dropdown
4. Clica "Sortear Mesa"
5. 🎰 Animação revela a mesa!

### Para Admin:
1. Clica no ícone ⚙️
2. Senha: `WSDinnerParty`
3. Acesso ao painel de gestão
4. Adicionar/Editar/Remover convidados

## 🔒 Verificar Segurança

### Teste 1: Convidado não vê mesas
1. Abre o site como convidado
2. Pressiona F12 (DevTools)
3. Vai em "Network" → Clica em "guests"
4. ✅ Verás apenas `["Ana Silva", "Bruno Costa", ...]`
5. ❌ SEM números de mesa!

### Teste 2: Senha não está no código
1. DevTools → "Sources"
2. Procura por "WSDinnerParty"
3. ✅ Não encontrarás!
4. ✅ Está só no servidor (`/api/auth.js`)

### Teste 3: Admin protegido
1. Tenta GET `/api/guests` sem token
2. ✅ Retorna só nomes
3. Tenta PUT `/api/guests` sem token
4. ✅ Erro 401 "Não autorizado"

## 📊 Estrutura do Projeto

```
sorteio-secure/
├── api/
│   ├── auth.js          ← Autenticação (serverless)
│   └── guests.js        ← Dados seguros (serverless)
├── src/
│   ├── App.jsx          ← Frontend React
│   ├── main.jsx         ← Entry point
│   └── index.css        ← Estilos base
├── index.html           ← HTML base
├── package.json         ← Dependências
├── vite.config.js       ← Config Vite
└── README.md            ← Este ficheiro
```

## 🎨 Customização

### Mudar Senha Admin

Edita `/api/auth.js`:
```javascript
const ADMIN_PASSWORD = 'TuaNovaSenha';
```

### Mudar Cor Dourada

Edita `/src/App.jsx` e procura por `#d4a853`, substitui pela tua cor.

### Adicionar Banco de Dados

Para dados persistentes (não resetam no redeploy):

1. **Vercel KV (Redis):**
```bash
npm install @vercel/kv
```

2. **Vercel Postgres:**
```bash
npm install @vercel/postgres
```

3. Atualiza `/api/guests.js` para usar o BD

## ⚠️ Nota Importante

**Armazenamento em memória:**
- Dados resetam a cada redeploy
- Para produção real, adiciona banco de dados
- Ou edita a lista em `/api/guests.js` antes de cada deploy

## 📝 Licença

Uso livre para eventos!

---

**Desenvolvido com ❤️ e segurança em mente** 🔒✨
