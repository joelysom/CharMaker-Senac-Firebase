# SiteDia 2.0 - Sistema de Criação e Gerenciamento de Personagens 3D

Uma aplicação web interativa para criar, customizar, salvar e editar personagens 3D com diferentes características de corpo, pele, rosto e cabelo.

## ✨ Características Principais

- 🎨 **Editor 3D Interativo** - Customize personagens em tempo real
- 👤 **Múltiplos Personagens** - Salve e gerencie vários personagens
- 🔐 **Autenticação** - Login/Signup com Firebase
- 💾 **Persistência** - Dados salvos no Firebase Firestore
- 🎭 **Customização Completa**:
  - 3 tipos de corpo
  - 5 cores de pele
  - 5 opções de rosto
  - 16 estilos de cabelo (5 categorias)
- 📱 **Responsivo** - Funciona em desktop, tablet e mobile

## 🚀 Quick Start

### Instalação

```bash
# Clone ou baixe o projeto
cd SiteDia20

# Instale dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

### Primeiro Uso

1. **Cadastre-se** na página de login
2. **Selecione um gênero** (Feminino ou Masculino)
3. **Customize seu personagem**:
   - Mude o corpo
   - Escolha a cor da pele
   - Selecione o rosto
   - Escolha o cabelo
4. **Clique "💾 Salvar Personagem"**
5. **Acesse seus personagens** clicando "📚 Meus Personagens"

## 📁 Estrutura do Projeto

```
SiteDia20/
├── src/
│   ├── pages/
│   │   ├── Login.jsx              # Autenticação
│   │   ├── GenderSel.jsx          # Seleção de gênero
│   │   ├── homeFemale.jsx         # Editor 3D feminino
│   │   ├── homeMale.jsx           # Editor 3D masculino
│   │   └── MyCharacters.jsx       # Galeria de personagens ✨ NOVO
│   │
│   ├── auth/
│   │   ├── auth.jsx               # Contexto de autenticação
│   │   └── PrivateRoute.jsx       # Proteção de rotas
│   │
│   ├── hooks/
│   │   └── useCharacters.js       # Hook para CRUD de personagens
│   │
│   ├── services/
│   │   ├── firebase.js            # Configuração Firebase
│   │   └── characterService.js    # Operações Firestore
│   │
│   ├── styles/
│   │   ├── home.css               # Editor 3D
│   │   ├── gendersel.css          # Seleção de gênero
│   │   ├── mycharacters.css       # Galeria ✨ NOVO
│   │   └── ...
│   │
│   ├── App.jsx                    # Roteamento principal
│   └── main.jsx                   # Entrada da aplicação
│
├── public/
│   └── models/                    # Modelos 3D (GLTF/GLB)
│       ├── female/
│       │   ├── Hair(FEMALE)/
│       │   │   ├── Cacheado/
│       │   │   ├── Crespo/
│       │   │   ├── Cultural/
│       │   │   ├── Liso/
│       │   │   └── Ondulado/
│       │   └── TEXTURES/
│       │       ├── PRETO/
│       │       ├── PARDO/
│       │       ├── INDIGENA/
│       │       ├── AMARELO/
│       │       └── BRANCO/
│       └── male/
│           └── (estrutura similar)
│
└── docs/
    ├── QUICK_START.md             # Quick start rápido
    ├── PERSONAGEM_LOADING.md      # Sistema de carregamento
    ├── RESUMO_IMPLEMENTACAO.md    # O que foi implementado
    ├── GUIA_VISUAL_SISTEMA.md     # Diagramas e fluxos
    └── CHECKLIST_TESTES.md        # Testes completos
```

## 🔄 Fluxo da Aplicação

```
Login → Signup/Autenticação → Seleção de Gênero → Editor 3D
                                      ↓
                        "📚 Meus Personagens"
                                      ↓
                        Galeria com Filtro por Gênero
                                      ↓
                    ✏️ Editar | 🗑️ Deletar
                                      ↓
                    Carrega no Editor com Características
```

## 🎯 Funcionalidades por Página

### 🔐 Login (`/`)
- Signup com Nome, Idade, Email, Senha
- Login com Email e Senha
- Autenticação via Firebase Auth

### 👥 Seleção de Gênero (`/gender-select`)
- Escolha entre Feminino ou Masculino
- Botão "📚 Meus Personagens"
- Logout

### 🎨 Editor 3D (`/Female` ou `/Male`)
- Visualização 3D interativa
- Customização de:
  - **Corpo**: 3 tipos
  - **Pele**: 5 cores (Preto, Pardo, Indígena, Amarelo, Branco)
  - **Rosto**: 5 opções (A1-A5)
  - **Cabelo**: 16 estilos em 5 categorias (Liso, Cacheado, Ondulado, Crespo, Cultural)
- Salvar personagem com nome

### 📚 Meus Personagens (`/my-characters`) ✨ NOVO
- Galeria de personagens salvos
- Filtro por gênero
- Cards com informações completas
- **✏️ Editar** - Carrega com todas as características
- **🗑️ Deletar** - Remove personagem

## 🔐 Sistema de Autenticação

- **Método**: Firebase Authentication (Email/Senha)
- **Armazenamento**: Firebase Firestore
- **Dados do Usuário**: Nome, Idade, Email
- **Proteção**: PrivateRoute para rotas autenticadas

## 💾 Persistência de Dados

### Firebase Firestore
```javascript
users/{userId}/characters/{characterId}
├── id
├── userId
├── characterName
├── gender
├── bodyType
├── skinColor
├── faceOption
├── hairId
├── hairCategory
├── description
├── imageUrl
├── createdAt
└── updatedAt
```

### localStorage (Temporário)
Transferência de dados entre páginas - **Limpo automaticamente**

## 🎨 Customizações de Corpo

| Tipo | Descrição | Arquivo |
|------|-----------|---------|
| **Tipo 1** | Padrão | GBody_0.glb |
| **Tipo 2** | Curvilinear | GBody_1.glb |
| **Tipo 3** | Atlético | GBody_2.glb |

## 🌈 Cores de Pele

| ID | Cor | Pasta |
|----|-----|-------|
| skin1 | Preta | PRETO |
| skin2 | Parda | PARDO |
| skin3 | Indígena | INDIGENA |
| skin4 | Amarela | AMARELO |
| skin5 | Branca | BRANCO |

## 😊 Opções de Rosto

| ID | Nome | Descrição |
|----|------|-----------|
| face1 | A1 | Rosto Preto |
| face2 | A2 | Rosto Pardo |
| face3 | A3 | Rosto Indígena |
| face4 | A4 | Rosto Amarelo |
| face5 | A5 | Rosto Branco |

## 💇 Estilos de Cabelo

### LISO (IDs: 1, 2, 3, 12)
- Cabelo liso e comprido
- 4 variações

### CACHEADO (IDs: 8, 9)
- Cabelo encaracolado
- 2 variações

### ONDULADO (IDs: 14, 15, 16)
- Cabelo ondulado
- 3 variações

### CRESPO (IDs: 10, 11)
- Cabelo crespo/afro
- 2 variações

### CULTURAL (IDs: 4, 5, 6, 7, 13)
- Tranças, coques, penteados culturais
- 5 variações

## 🛠️ Tecnologias

- **Frontend**: React 18 + Vite
- **3D**: Three.js + React Three Fiber
- **Animações**: React Spring
- **Backend**: Firebase (Auth + Firestore)
- **Styling**: CSS vanilla com gradientes e transições
- **Roteamento**: React Router v6
- **Ícones**: React Icons

## 📦 Dependências Principais

```json
{
  "@react-three/fiber": "^8.x",
  "@react-three/drei": "^9.x",
  "three": "^r128",
  "firebase": "^10.x",
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "@react-spring/three": "^9.x"
}
```

## 🚀 Build & Deploy

### Build para Produção
```bash
npm run build
```

Saída em `dist/` - pronto para fazer deploy

### Teste de Build
```bash
npm run preview
```

## 🧪 Testes

Siga o `CHECKLIST_TESTES.md` para testar todas as funcionalidades:
- Autenticação
- Criação de personagens
- Carregamento de características
- Edição
- Deleção
- Responsividade

## 📖 Documentação Completa

| Documento | Propósito |
|-----------|-----------|
| **QUICK_START.md** | Começar rapidamente (5 min) |
| **PERSONAGEM_LOADING.md** | Entender o sistema de carregamento |
| **RESUMO_IMPLEMENTACAO.md** | O que foi implementado e como |
| **GUIA_VISUAL_SISTEMA.md** | Diagramas, fluxos e visualizações |
| **CHECKLIST_TESTES.md** | Teste completo do sistema |

## 🎯 Próximas Melhorias (Roadmap)

- [ ] Screenshot/captura de tela do personagem
- [ ] Exportar personagem como JSON
- [ ] Importar personagem de JSON
- [ ] Compartilhar personagem com outros usuários
- [ ] Histórico de versões
- [ ] Busca e ordenação de personagens
- [ ] Temas de cores personalizados
- [ ] Animações de personagem (caminhada, pulo, dança)
- [ ] Editor de acessórios (roupas, armas, etc)

## 🐛 Troubleshooting

### Personagem não carrega ao editar
```javascript
// Verificar localStorage
console.log(localStorage.getItem('selectedCharacter'))
```

### Erro de Firebase
- Verifique as credenciais em `src/firebase/firebase.js`
- Certifique-se de que as regras Firestore permitem acesso

### 3D não renderiza
- Verifique se os modelos GLB estão em `public/models/`
- Abra console (F12) e procure por erros de carregamento

## 📞 Suporte

1. Verifique a documentação em `docs/`
2. Procure por erros no console (F12)
3. Siga o `CHECKLIST_TESTES.md` para diagnóstico

## 📄 Licença

Este projeto é fornecido como-é para fins educacionais e comerciais.

## 👨‍💻 Desenvolvido com ❤️

**SiteDia 2.0** - Um sistema completo de criação e gerenciamento de personagens 3D com tecnologia moderna.
