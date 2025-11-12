# Sistema de Carregamento de Personagens

## Visão Geral

O sistema de carregamento de personagens permite que usuários carreguem personagens previamente salvos no Firebase e editem todas as suas características (corpo, pele, rosto, cabelo).

## Fluxo de Carregamento

### 1. **Visualizar Personagens Salvos**
- Usuário faz login
- Clica em "📚 Meus Personagens" no canto superior direito de GenderSel
- Navega para `/my-characters`
- MyCharacters.jsx carrega todos os personagens do usuário do Firebase via `useCharacters` hook

### 2. **Dados do Personagem**
Cada personagem armazena as seguintes informações no Firebase:
```
id: string (UUID gerado)
userId: string
characterName: string
gender: "MALE" | "FEMALE"
bodyType: "body1" | "body2" | "body3"
skinColor: "skin1" | "skin2" | "skin3" | "skin4" | "skin5"
faceOption: "face1" | "face2" | "face3" | "face4" | "face5"
hairId: number (1-16)
hairCategory: "LISO" | "CACHEADO" | "ONDULADO" | "CRESPO" | "CULTURAL" (auto-calculado)
createdAt: timestamp
updatedAt: timestamp
description: string (opcional)
imageUrl: string (opcional)
```

### 3. **Selecionar Personagem para Editar**
- Usuário clica no botão "✏️ Editar" no card do personagem
- MyCharacters.jsx chama `handleLoadCharacter(character)`
- Esta função:
  1. Armazena o personagem no localStorage: `localStorage.setItem('selectedCharacter', JSON.stringify(character))`
  2. Navega para `/Female` ou `/Male` dependendo do gender: `navigate('/Female', { state: { character } })`

### 4. **Carregar Características no Editor 3D**
- homeFemale.jsx ou homeMale.jsx é montado
- O `useEffect` (executado no mount) executa:
  ```javascript
  useEffect(() => {
    try {
      const savedCharacter = localStorage.getItem('selectedCharacter')
      if (savedCharacter) {
        const character = JSON.parse(savedCharacter)
        
        // Apply loaded character characteristics to state
        if (character.bodyType) setSelectedBodyType(character.bodyType)
        if (character.skinColor) setSelectedSkinColor(character.skinColor)
        if (character.faceOption) setSelectedFaceOption(character.faceOption)
        if (character.hairId) setSelectedHair(character.hairId)
        
        // Clear localStorage to prevent persistence issues
        localStorage.removeItem('selectedCharacter')
      }
    } catch (error) {
      console.error('Error loading saved character:', error)
    }
  }, [])
  ```

### 5. **Aplicar Mudanças no 3D**
- Os setters (setSelectedBodyType, setSelectedSkinColor, etc.) atualizam o estado
- Os `useEffect` hooks existentes reagem às mudanças de estado:
  - Atualizam texturas do corpo
  - Atualizam texturas do rosto
  - Trocam modelos 3D de corpo e rosto
  - Trocam modelos de cabelo
- O 3D renderer reflete todas as mudanças em tempo real

### 6. **Editar e Salvar**
- Usuário modifica características conforme desejado
- Clica em "💾 Salvar Personagem"
- Modal de salvamento abre
- Usuário confirma com nome do personagem
- handleSaveCharacter() é chamado
- Personagem é salvo no Firebase (via characterService)
- Modal fecha e usuário pode continuar editando ou voltar

## Estrutura de Arquivos Relevantes

```
src/
├── pages/
│   ├── MyCharacters.jsx          # Galeria de personagens salvos
│   ├── homeFemale.jsx             # Editor 3D feminino com carregamento
│   ├── homeMale.jsx               # Editor 3D masculino com carregamento
│   └── GenderSel.jsx              # Seleção de gênero com botão "Meus Personagens"
│
├── hooks/
│   └── useCharacters.js           # Hook para gerenciar personagens (CRUD)
│
├── services/
│   └── characterService.js        # Serviço Firebase para personagens
│
└── styles/
    ├── mycharacters.css           # Estilos da galeria
    ├── home.css                   # Estilos do editor 3D
    └── gendersel.css              # Estilos da seleção de gênero
```

## Componentes Principais

### MyCharacters.jsx
**Responsabilidades:**
- Exibir lista de personagens salvos
- Filtrar por gênero (FEMALE/MALE)
- Carregar personagem para editar via localStorage
- Deletar personagem com confirmação

**Hooks Usados:**
- `useAuth()` - Para obter dados do usuário
- `useCharacters(user?.uid)` - Para CRUD de personagens
- `useNavigate()` - Para navegar entre rotas

### homeFemale.jsx / homeMale.jsx
**Responsabilidades:**
- Renderizar editor 3D interativo
- Carregar personagem do localStorage no mount
- Aplicar todas as características ao modelo
- Salvar personagem atualizado no Firebase

**Hooks Usados:**
- `useEffect` (novo) - Carrega personagem do localStorage
- `useEffect` (existente) - Atualiza texturas e modelos 3D
- `useAuth()` - Para dados do usuário
- `useCharacters()` - Para salvar personagem
- `useState` - Para gerenciar seleções

## Mapeamento de Valores

### Body Types
- `body1` → Tipo 1 (padrão)
- `body2` → Tipo 2
- `body3` → Tipo 3

### Skin Colors
- `skin1` → Preto
- `skin2` → Pardo
- `skin3` → Indígena
- `skin4` → Amarelo
- `skin5` → Branco

### Face Options
- `face1` → A1 (Preto)
- `face2` → A2 (Pardo)
- `face3` → A3 (Indígena)
- `face4` → A4 (Amarelo)
- `face5` → A5 (Branco)

### Hair IDs e Categorias
- **LISO**: 1, 2, 3, 12
- **CACHEADO**: 8, 9
- **ONDULADO**: 14, 15, 16
- **CRESPO**: 10, 11
- **CULTURAL**: 4, 5, 6, 7, 13

## Teste do Workflow Completo

1. **Login/Signup**
   - Ir para `/`
   - Fazer signup ou login

2. **Criar Personagem**
   - Clicar "Selecione o Gênero"
   - Escolher "Feminino" ou "Masculino"
   - Customizar todas as características
   - Clicar "💾 Salvar Personagem"
   - Inserir nome e confirmar

3. **Listar e Editar**
   - Clicar "📚 Meus Personagens"
   - Verificar que o personagem aparece com todas as características
   - Clicar "✏️ Editar"
   - Verificar que o editor carrega com as mesmas características
   - Fazer alterações e salvar novamente

4. **Deletar Personagem**
   - Na página "Meus Personagens"
   - Clicar "🗑️ Deletar"
   - Confirmar exclusão
   - Verificar que desapareceu da lista

## Troubleshooting

### Personagem não carrega após clicar "Editar"
1. Verificar se localStorage.getItem('selectedCharacter') retorna dados
2. Verificar console do navegador para erros de parsing JSON
3. Limpar localStorage: `localStorage.clear()`

### Características não refletem no 3D
1. Verificar se os setters são chamados (adicionar console.log)
2. Verificar se os useEffect existentes reagem corretamente
3. Verificar se os modelos GLB existem nos caminhos esperados

### Personagem continua salvo após reload
1. Verificar se `localStorage.removeItem('selectedCharacter')` é executado
2. Pode ser proposital para permitir edição contínua

## Notas de Implementação

- **localStorage**: Usado como meio temporário de transferência entre páginas (não persistência)
- **Firebase Firestore**: Persistência real dos dados
- **Limpeza automática**: localStorage é limpo após carregamento para evitar confusão
- **Reatividade**: Todo estado é reativo, mudanças aplicam imediatamente ao 3D
- **Validação**: Dados são validados antes de salvar no Firebase

## Próximas Melhorias (Futuro)

- [ ] Screenshot/captura de tela do personagem para armazenar como imageUrl
- [ ] Exportar personagem como JSON
- [ ] Importar personagem de JSON
- [ ] Compartilhar personagem com outros usuários
- [ ] Histórico de versões do personagem
- [ ] Preview de comparação entre versões
