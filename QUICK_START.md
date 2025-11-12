# 🚀 Quick Start - Sistema de Carregamento de Personagens

## Instalação & Setup (Uma única vez)

```bash
# 1. Instale dependências
npm install

# 2. Configure Firebase
# - Abra src/firebase/firebase.js
# - Adicione suas credenciais do Firebase

# 3. Inicie o servidor
npm run dev

# 4. Abra no navegador
# http://localhost:5173/
```

---

## 🎮 Como Usar (Passo a Passo)

### 1️⃣ Faça Signup

```
Login (/) → "Cadastre-se"

Preencha:
- Nome: Seu Nome
- Idade: Sua Idade
- Email: seu@email.com
- Senha: SuaSenha123

Clique: "Registrar"
```

### 2️⃣ Crie um Personagem

```
GenderSel → Escolha "👩 Feminino" ou "👨 Masculino"

Customize:
- Arraste/clique em Corpo, Pele, Rosto, Cabelo
- Veja mudança em tempo real no 3D ✨

Clique: "💾 Salvar Personagem"
  └─ Digite nome
  └─ Clique "Salvar"
```

### 3️⃣ Veja Seus Personagens

```
GenderSel → Clique "📚 Meus Personagens"

Ou clique direto em /my-characters

Veja:
- Lista de todos seus personagens
- Filtro por gênero (abas)
- Informações completas (Corpo, Pele, Rosto, Cabelo)
```

### 4️⃣ Edite um Personagem

```
MyCharacters → Clique "✏️ Editar"

O editor carrega COM TODAS as características! ✅
- Mesmo corpo
- Mesma pele
- Mesmo rosto
- Mesmo cabelo

Modifique o que quiser e salve novamente
```

### 5️⃣ Delete um Personagem

```
MyCharacters → Clique "🗑️ Deletar"

Confirme → Pronto! Deletado do Firebase
```

---

## 📁 Arquivos Criados/Modificados

### ✨ Novos
- `src/pages/MyCharacters.jsx` - Galeria de personagens
- `src/styles/mycharacters.css` - Estilos da galeria
- `PERSONAGEM_LOADING.md` - Documentação técnica
- `RESUMO_IMPLEMENTACAO.md` - Resumo do que foi feito
- `GUIA_VISUAL_SISTEMA.md` - Diagramas e fluxos
- `CHECKLIST_TESTES.md` - Testes completos
- `QUICK_START.md` - Este arquivo

### 🔧 Modificados
- `src/pages/homeFemale.jsx` - Adicionado useEffect de carregamento
- `src/pages/homeMale.jsx` - Adicionado useEffect de carregamento
- `src/pages/GenderSel.jsx` - Adicionado botão "Meus Personagens"
- `src/styles/gendersel.css` - Atualizado para novo header
- `src/App.jsx` - Adicionada rota `/my-characters`

---

## 🔌 Fluxo de Dados

```
Firebase Firestore
        ↓
   useCharacters hook
        ↓
   MyCharacters.jsx (Galeria)
        ↓
  localStorage (Transferência)
        ↓
homeFemale.jsx / homeMale.jsx (Editor)
        ↓
    Estado React
        ↓
    3D Canvas ✨
```

---

## 🎯 Funcionalidades

| Funcionalidade | Status | Onde Acessar |
|---|---|---|
| **Criar Personagem** | ✅ | /Female ou /Male |
| **Salvar no Firebase** | ✅ | Clique "💾 Salvar" |
| **Ver Meus Personagens** | ✅ | Botão "📚 Meus Personagens" |
| **Filtrar por Gênero** | ✅ | Abas em MyCharacters |
| **Editar Personagem** | ✅ | Clique "✏️ Editar" |
| **Carregar Características** | ✅ | **NOVO!** Automático ao editar |
| **Deletar Personagem** | ✅ | Clique "🗑️ Deletar" |
| **Logout** | ✅ | Botão "Sair" |

---

## 🔒 Segurança

- ✅ Autenticação via Firebase
- ✅ Dados protegidos por userId
- ✅ Rotas privadas (PrivateRoute)
- ✅ localStorage automático (apenas transferência)

---

## 🐛 Troubleshooting Rápido

### "Personagem não carrega ao editar"
```javascript
// Abra console (F12) e execute:
localStorage.getItem('selectedCharacter')
// Deve retornar JSON do personagem
```

### "Mostra erro de Firebase"
```javascript
// Verifique em src/firebase/firebase.js
// Se as credenciais estão corretas
```

### "Tudo está padrão ao abrir editor"
```javascript
// Pode ser localStorage apagado
// Tente carregar de novo em MyCharacters
```

### "Não vejo 'Meus Personagens'"
```javascript
// Verifique se está logado
// Clique "Logout" e "Login" de novo
```

---

## 📊 Dados do Personagem

Cada personagem armazena:
```javascript
{
  id: "UUID",
  userId: "SEU_UID",
  characterName: "Nome Escolhido",
  gender: "FEMALE" | "MALE",
  bodyType: "body1" | "body2" | "body3",
  skinColor: "skin1" | "skin2" | "skin3" | "skin4" | "skin5",
  faceOption: "face1" | "face2" | "face3" | "face4" | "face5",
  hairId: 1-16,
  hairCategory: "LISO" | "CACHEADO" | "ONDULADO" | "CRESPO" | "CULTURAL",
  description: "Opcional",
  imageUrl: "Opcional",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

---

## ⌨️ Atalhos

| Ação | Atalho |
|---|---|
| Hard Refresh | Ctrl+Shift+R |
| Abrir DevTools | F12 |
| Limpar localStorage | DevTools → Application → localStorage → Clear |
| Abrir Console | F12 → Console |

---

## 🚀 Próximas Melhorias (Futuro)

- [ ] Screenshot do personagem
- [ ] Exportar/Importar personagem
- [ ] Compartilhar personagem
- [ ] Histórico de versões
- [ ] Busca por nome
- [ ] Ordenação (data, nome)

---

## 📞 Help & Support

### Documentação Técnica
Leia `PERSONAGEM_LOADING.md` para entender o sistema em profundidade

### Guia Visual
Leia `GUIA_VISUAL_SISTEMA.md` para ver diagramas e fluxos

### Testes
Siga `CHECKLIST_TESTES.md` para testar tudo

### Código
- `src/pages/MyCharacters.jsx` - Galeria
- `src/pages/homeFemale.jsx` - Editor feminino (veja useEffect)
- `src/pages/homeMale.jsx` - Editor masculino (veja useEffect)

---

## ✅ Teste Rápido (5 minutos)

1. **Signup** (1 min)
2. **Crie um personagem feminino** (2 min)
3. **Vá a "Meus Personagens"** (30 seg)
4. **Clique "Editar"** (30 seg)
5. **Verifique características carregadas** ✅

---

**Pronto para usar! 🎉**

Se encontrar problemas, procure em:
1. Console (F12)
2. Documentação `PERSONAGEM_LOADING.md`
3. Guia Visual `GUIA_VISUAL_SISTEMA.md`
4. Checklist `CHECKLIST_TESTES.md`
