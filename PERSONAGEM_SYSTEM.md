# Sistema de Salvamento e Carregamento de Personagens

## Arquitetura Implementada

### 1. **Service Layer** (`src/services/characterService.js`)
- ✅ Salvamento de personagens no Firebase Firestore
- ✅ Carregamento de personagens por usuário
- ✅ Filtragem por gênero (MALE/FEMALE)
- ✅ Organização automática por categoria de cabelo
- ✅ Atualização e exclusão de personagens

### 2. **Hook Customizado** (`src/hooks/useCharacters.js`)
- ✅ `useCharacters(userId)` - Gerencia estado de personagens
- ✅ `loadCharacters()` - Carrega todos os personagens
- ✅ `loadCharactersByGender(gender)` - Filtra por gênero
- ✅ `loadCharactersByHairAndGender(gender)` - Organiza por categoria de cabelo
- ✅ `createCharacter(data)` - Cria novo personagem
- ✅ `updateExistingCharacter(id, updates)` - Atualiza personagem
- ✅ `removeCharacter(id)` - Deleta personagem
- ✅ `captureImage(id, imageDataUrl)` - Salva screenshot

### 3. **Categorização de Cabelos**

Os IDs de cabelo são automaticamente categorizados:

```
LISO: [1, 2, 3, 12]
CACHEADO: [8, 9]
ONDULADO: [14, 15, 16]
CRESPO: [10, 11]
CULTURAL: [4, 5, 6, 7, 13]
```

### 4. **Estrutura de Dados no Firestore**

```
users/
  {userId}/
    - name
    - email
    - personagens: []
    
    characters/
      {characterId}/
        - id
        - characterName
        - gender: "MALE" | "FEMALE"
        - bodyType: "body1" | "body2" | "body3"
        - skinColor: "skin1" | "skin2" | "skin3" | "skin4" | "skin5"
        - faceOption: "face1" | "face2" | "face3" | "face4" | "face5"
        - hairId: number (1-16)
        - hairCategory: "LISO" | "CACHEADO" | "ONDULADO" | "CRESPO" | "CULTURAL"
        - createdAt: timestamp
        - updatedAt: timestamp
        - imageUrl: null | string
        - description: string
```

### 5. **UI Implementada**

Nas páginas `/Female` e `/Male`:
- ✅ Botão "Voltar" - retorna para `/gender-select`
- ✅ Botão "💾 Salvar Personagem" - abre modal
- ✅ Modal de Salvamento com:
  - Campo de nome obrigatório
  - Preview dos dados do personagem
  - Confirmação/Cancelamento
  - Tratamento de erros

### 6. **Dados Salvos Para Cada Personagem**

Quando o usuário clica em "Salvar Personagem", os seguintes dados são salvos:

```javascript
{
  characterName: "Guerreira Nativa",
  gender: "FEMALE",                 // Determinado pela página
  bodyType: "body1",                // 1, 2 ou 3
  skinColor: "skin3",               // 1-5 (Preta, Parda, Indígena, Amarela, Branca)
  faceOption: "face3",              // 1-5 (A1-A5)
  hairId: 6,                        // ID numérico 1-16
  hairCategory: "CULTURAL"          // Auto-calculado
}
```

### 7. **Funcionalidades Futuros (Prontas para Expandir)**

- [ ] Listagem de personagens salvos
- [ ] Carregar personagem salvo para editar
- [ ] Deletar personagem
- [ ] Compartilhar personagem
- [ ] Exportar dados do personagem
- [ ] Upload de imagem (screenshot) do personagem

## Como Usar

### Salvar um Personagem

```javascript
const { createCharacter } = useCharacters(userId)

await createCharacter({
  characterName: "Meu Personagem",
  gender: "FEMALE",
  bodyType: "body2",
  skinColor: "skin1",
  faceOption: "face4",
  hairId: 14,
})
```

### Carregar Personagens

```javascript
const { loadCharactersByGender, characters } = useCharacters(userId)

// Carregar apenas personagens femininos
await loadCharactersByGender("FEMALE")

// Acessar personagens carregados
console.log(characters)
```

### Organizar por Cabelo

```javascript
const { loadCharactersByHairAndGender } = useCharacters(userId)

const organized = await loadCharactersByHairAndGender("MALE")
// organized = {
//   LISO: [...],
//   CACHEADO: [...],
//   ONDULADO: [...],
//   CRESPO: [...],
//   CULTURAL: [...]
// }
```

## Notas Importantes

1. **Persistência**: Todos os dados são salvos no Firebase Firestore
2. **Validação**: Nome é obrigatório, idade já foi validada no login
3. **Segregação de Gênero**: Personagens são salvos com gênero específico
4. **Categorização Automática**: Cabelos são categorizados automaticamente pelo ID
5. **Timestamps**: Cada personagem tem data de criação e atualização
6. **Fácil Expansão**: Pode-se adicionar mais campos sem quebrar existentes

## Próximos Passos Recomendados

1. Criar página de "Meus Personagens" para listar todos
2. Implementar edição de personagem salvo
3. Adicionar visualização em galeria de personagens
4. Implementar busca/filtro por nome
5. Adicionar compartilhamento de personagens
