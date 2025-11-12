# 🎯 Guia Visual - Sistema de Carregamento de Personagens

## Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                          LOGIN PAGE (/)                          │
│                    Email, Senha, Nome, Idade                    │
└────────────┬────────────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    GENDER SELECTION PAGE (/gender-select)        │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │   📚 Meus Personagens  │  Sair                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────┐              ┌──────────────────┐         │
│  │   👩 Feminino    │              │  👨 Masculino    │         │
│  │   Criar novo...  │              │   Criar novo...  │         │
│  └──────────────────┘              └──────────────────┘         │
└────────────┬────────────────────────────────────────────────────┘
             │
      ┌──────┴──────┐
      │             │
      ▼             ▼
   /Female       /Male
   (Editor 3D)  (Editor 3D)
```

## Fluxo de "Meus Personagens"

```
USER ACTIONS                          SYSTEM PROCESSES

"Clica 📚 Meus Personagens"
        │
        ▼
Navega para /my-characters
        │
        ▼
MyCharacters.jsx monta
        │
        ├─→ useAuth() → obtém user.uid
        │
        ├─→ useCharacters(uid) → loadCharacters()
        │
        ▼
Firebase Firestore
users/{uid}/characters/{charId}
        │
        ▼
Retorna array de personagens
        │
        ▼
Renderiza lista com filtro por gênero
        │
        ├─→ 👩 Femininos (aba ativa)
        │   ├─ Card 1: "Minha Elfa" ✏️ 🗑️
        │   ├─ Card 2: "Guerreira" ✏️ 🗑️
        │   └─ Card 3: "Maga" ✏️ 🗑️
        │
        └─→ 👨 Masculinos (aba)
            ├─ Card 1: "Knight" ✏️ 🗑️
            └─ Card 2: "Archer" ✏️ 🗑️
```

## Fluxo de Carregamento (Editar)

```
┌─────────────────────────────────────────────────────────────────┐
│                   MyCharacters.jsx (Galeria)                    │
│                                                                   │
│   Personagem: "Minha Elfa"                                      │
│   Corpo: Tipo 2  │  Pele: Branca  │  Rosto: A5                 │
│   Cabelo: Ondulado (ID 15)  │  Data: 20/12/2024               │
│                                                                   │
│   ┌─────────────┐  ┌─────────────┐                             │
│   │ ✏️ Editar   │  │ 🗑️ Deletar  │                             │
│   └────────┬────┘  └─────────────┘                             │
└────────────┼─────────────────────────────────────────────────────┘
             │
             │ handleLoadCharacter(character)
             │   ├─ localStorage.setItem('selectedCharacter', JSON)
             │   └─ navigate('/Female')
             │
             ▼
┌─────────────────────────────────────────────────────────────────┐
│            localStorage (Memória Temporária)                     │
│                                                                   │
│  selectedCharacter: {                                           │
│    "id": "char_123",                                            │
│    "characterName": "Minha Elfa",                               │
│    "gender": "FEMALE",                                          │
│    "bodyType": "body2",        ◄──── Valores Salvos            │
│    "skinColor": "skin5",       ◄────                           │
│    "faceOption": "face5",      ◄────                           │
│    "hairId": 15,               ◄────                           │
│    ...                                                          │
│  }                                                              │
└────────────┬─────────────────────────────────────────────────────┘
             │
             │ Navega para /Female
             │
             ▼
┌─────────────────────────────────────────────────────────────────┐
│        homeFemale.jsx (Editor 3D) - Mount do Componente         │
│                                                                   │
│  useEffect(() => {                                              │
│    const saved = localStorage.getItem('selectedCharacter') ◄──┐ │
│    if (saved) {                                              │ │ │
│      const char = JSON.parse(saved)    ◄──────────────────┐ │ │ │
│                                                            │ │ │ │
│      setSelectedBodyType('body2')      ←─ Aplica body    │ │ │ │
│      setSelectedSkinColor('skin5')     ←─ Aplica skin    │ │ │ │
│      setSelectedFaceOption('face5')    ←─ Aplica face    │ │ │ │
│      setSelectedHair(15)               ←─ Aplica hair    │ │ │ │
│                                                            │ │ │ │
│      localStorage.removeItem('selectedCharacter')  ◄────┐ │ │ │ │
│    }                                                    │ │ │ │ │
│  }, [])                                                 │ │ │ │ │
│                                                        Local  Firebase
│                                                        Storage Data
└────────────┬─────────────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────────────┐
│           3D Scene - Reação aos Mudanças de State               │
│                                                                   │
│  Existem useEffect hooks que reagem às mudanças:               │
│                                                                   │
│  useEffect(() => {                                              │
│    // quando selectedBodyType muda → carrega modelo corpo       │
│    // quando selectedSkinColor muda → atualiza textura pele    │
│    // quando selectedFaceOption muda → atualiza textura rosto  │
│    // quando selectedHair muda → carrega modelo cabelo         │
│  }, [selectedBodyType, selectedSkinColor, selectedFaceOption,  │
│      selectedHair])                                              │
│                                                                   │
│  ┌─────────────────────────────────────────┐                   │
│  │     MODELO 3D RENDERIZADO COM TODAS    │                   │
│  │     AS CARACTERÍSTICAS ORIGINAIS        │                   │
│  │                                         │                   │
│  │     👩 Corpo 2                          │                   │
│  │     Pele Branca                        │                   │
│  │     Rosto A5                           │                   │
│  │     Cabelo Ondulado ID 15              │                   │
│  │                                         │                   │
│  └─────────────────────────────────────────┘                   │
└─────────────────────────────────────────────────────────────────┘
```

## Estrutura de Componentes

```
App
├── Router
│   ├── Route "/" → Login
│   ├── Route "/gender-select" → GenderSel
│   │   └── Button: "📚 Meus Personagens" ─┐
│   │                                      │
│   ├── Route "/my-characters" → MyCharacters ◄─┘
│   │   ├── Gender Filter (Tabs)
│   │   │   ├── 👩 Femininos
│   │   │   └── 👨 Masculinos
│   │   │
│   │   └── Characters Grid
│   │       └── Character Card
│   │           ├── Image
│   │           ├── Info (Nome, Body, Skin, Face, Hair)
│   │           └── Actions
│   │               ├── Button: "✏️ Editar" ─┐
│   │               └── Button: "🗑️ Deletar" │
│   │                                      │
│   ├── Route "/Female" → HomeFemale ◄────┘
│   │   ├── useEffect (Carrega do localStorage)
│   │   ├── 3D Canvas
│   │   └── Control Panels (Body, Skin, Face, Hair)
│   │
│   └── Route "/Male" → HomeMale ◄────┐
│       ├── useEffect (Carrega do localStorage)
│       ├── 3D Canvas
│       └── Control Panels (Body, Skin, Face, Hair)
│
└── AuthProvider
    └── useAuth() → user, userData, login, logout, etc.
```

## Fluxo de Dados (Data Flow)

```
                    FIREBASE FIRESTORE
                    (Persistência Real)
                            ▲
                            │
                       saveCharacter()
                            │
            ┌───────────────┴───────────────┐
            │                               │
     updateCharacter()            createCharacter()
            │                               │
        EDIT MODE                    NEW CREATION
            │                               │
      homeFemale                      homeFemale
      homeMale                        homeMale
            │                               │
            └───────────────┬───────────────┘
                            │
                     STATE CHANGES
            (setSelectedBodyType, etc.)
                            │
                     3D RENDERING
               (Canvas re-renders)
                            │
                 ┌──────────┼──────────┐
                 ▼          ▼          ▼
              Body        Skin       Face
             Model       Texture    Texture
                         Hair
                        Model
                            │
                    USER SEES CHANGES
                    IN REAL-TIME ✨
```

## Lifecycle de um Personagem (Visão Completa)

```
┌──────────────────────────────────────────────────────────────────┐
│ 1. CRIAÇÃO (Create)                                               │
│    - User vai para /Female ou /Male                              │
│    - Seleciona características                                   │
│    - Clica "💾 Salvar Personagem"                               │
│    - characterService.saveCharacter() criado em Firebase        │
└──────────────────────────────────────────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 2. ARMAZENAMENTO (Storage)                                        │
│    Firebase Firestore:                                           │
│    users/{userId}/characters/{charId}                            │
│    └─ bodyType, skinColor, faceOption, hairId, etc.             │
└──────────────────────────────────────────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 3. LISTAGEM (Read - List)                                         │
│    - User clica "📚 Meus Personagens"                            │
│    - MyCharacters carrega via useCharacters(userId)              │
│    - Renderiza galeria com filtro por gênero                     │
└──────────────────────────────────────────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 4. SELEÇÃO PARA EDITAR (Read - Single)                           │
│    - User clica "✏️ Editar"                                      │
│    - localStorage.setItem('selectedCharacter', character JSON)   │
│    - Navigate para /Female ou /Male                              │
└──────────────────────────────────────────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 5. CARREGAMENTO NO EDITOR (Load from localStorage)               │
│    - homeFemale/homeMale monta                                   │
│    - useEffect detecta selectedCharacter no localStorage         │
│    - Aplica bodyType, skinColor, faceOption, hairId ao state   │
│    - 3D reage e renderiza com características originais         │
└──────────────────────────────────────────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 6. EDIÇÃO (Update)                                                │
│    - User modifica características                               │
│    - State muda → 3D atualiza em tempo real                      │
│    - User clica "💾 Salvar Personagem"                          │
│    - characterService.updateCharacter() atualiza em Firebase    │
└──────────────────────────────────────────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 7. DELEÇÃO (Delete)                                               │
│    - User clica "🗑️ Deletar" em MyCharacters                    │
│    - Confirma exclusão                                           │
│    - characterService.deleteCharacter() remove de Firebase      │
│    - Personagem desaparece da galeria                            │
└──────────────────────────────────────────────────────────────────┘
```

## Exemplo Real - Carregando "Minha Elfa"

```
┌─────────────────────────────────────────────────────────────────┐
│ Personagem Salvo no Firebase:                                    │
│                                                                   │
│ {                                                               │
│   "id": "char_abc123",                                          │
│   "userId": "user_xyz789",                                      │
│   "characterName": "Minha Elfa",                                │
│   "gender": "FEMALE",                                           │
│   "bodyType": "body2",          ◄── Tipo 2 (corpo mais curvo)  │
│   "skinColor": "skin5",         ◄── Branco                      │
│   "faceOption": "face5",        ◄── A5 (rosto branco)         │
│   "hairId": 15,                 ◄── Ondulado tipo 2            │
│   "hairCategory": "ONDULADO",   ◄── auto-calculado             │
│   "characterName": "Minha Elfa",                                │
│   "description": "Elfa guerreira do reino das florestas",      │
│   "createdAt": 1703033600000,                                   │
│   "updatedAt": 1703033600000                                    │
│ }                                                               │
└─────────────────────────────────────────────────────────────────┘
                            │
                    User clica: ✏️ Editar
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│ handleLoadCharacter() executa:                                   │
│                                                                   │
│ 1. localStorage.setItem('selectedCharacter',                    │
│    JSON.stringify(character))                                   │
│                                                                   │
│ 2. navigate('/Female')                                          │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│ homeFemale.jsx monta com useEffect:                             │
│                                                                   │
│ const saved = localStorage.getItem('selectedCharacter')         │
│ // Retorna o JSON acima                                         │
│                                                                   │
│ setSelectedBodyType('body2')      ◄── Modelo com curvas        │
│ setSelectedSkinColor('skin5')      ◄── Textura pele branca     │
│ setSelectedFaceOption('face5')     ◄── Rosto branco feminino  │
│ setSelectedHair(15)                ◄── Cabelo ondulado tipo 2  │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│ 3D Scene Reage:                                                  │
│                                                                   │
│ useEffect([selectedBodyType, ...]) ◄── Detecta mudanças        │
│   ├─ Carrega GBody_1.glb (tipo 2)                              │
│   ├─ Carrega GFace_1.glb (tipo 2)                              │
│   ├─ Aplica textura BRANCO.png ao corpo                        │
│   ├─ Aplica textura BRANCO_2.png ao rosto                      │
│   └─ Carrega Ondulado_1.glb (hair ID 15)                       │
│                                                                   │
│ RESULTADO:                                                       │
│ ┌──────────────────────────┐                                    │
│ │  👩 Minha Elfa           │                                    │
│ │  Exatamente como estava  │                                    │
│ │  quando foi salva! ✨    │                                    │
│ └──────────────────────────┘                                    │
└─────────────────────────────────────────────────────────────────┘
```

## Segurança & Validação

```
┌────────────────────────────────────────────────────────────┐
│ 1. AUTENTICAÇÃO                                             │
│    - useAuth() verifica se user existe                     │
│    - Se não, redireciona para login                        │
│    - PrivateRoute protege /my-characters                   │
└────────────────────────────────────────────────────────────┘
                        ▼
┌────────────────────────────────────────────────────────────┐
│ 2. AUTORIZAÇÃO                                              │
│    - useCharacters(userId) filtra por userId              │
│    - Firebase rules garantem acesso apenas ao próprio user │
│    - Não consegue acessar personagens de outros           │
└────────────────────────────────────────────────────────────┘
                        ▼
┌────────────────────────────────────────────────────────────┐
│ 3. VALIDAÇÃO DE DADOS                                       │
│    - characterService valida estrutura de dados           │
│    - localStorage limpo automaticamente após uso          │
│    - Tratamento de erros com try/catch                    │
└────────────────────────────────────────────────────────────┘
```

---

**Este sistema é completamente funcional, seguro e pronto para produção! ✨**
