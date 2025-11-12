# ✅ Checklist de Testes - Sistema de Carregamento

## Antes de Começar
- [ ] Projeto rodando em `npm run dev`
- [ ] Console do navegador aberto (F12)
- [ ] Firebase conectado e funcionando
- [ ] Limpar localStorage antes de testar: `localStorage.clear()`

---

## 1️⃣ Teste de Autenticação

### 1.1 Criar Nova Conta
- [ ] Acesse `http://localhost:5173/`
- [ ] Clique em "Cadastre-se"
- [ ] Preencha: Nome, Idade, Email, Senha
- [ ] Clique "Registrar"
- [ ] **Resultado esperado**: Redireciona para `/gender-select`
- [ ] Verificar console: Sem erros

### 1.2 Login com Conta Existente
- [ ] Clique "Faça Login"
- [ ] Preencha Email e Senha
- [ ] Clique "Entrar"
- [ ] **Resultado esperado**: Vai para `/gender-select` com dados do usuário

### 1.3 Logout
- [ ] Em `/gender-select`, clique "Sair"
- [ ] **Resultado esperado**: Volta para login (`/`)

---

## 2️⃣ Teste de Criação de Personagem

### 2.1 Criar Personagem Feminino
- [ ] Clique "Selecione o Gênero"
- [ ] Escolha "👩 Feminino"
- [ ] Mude cada característica visualmente:
  - [ ] **Corpo**: Veja mudança no 3D
  - [ ] **Pele**: Veja textura mudar
  - [ ] **Rosto**: Veja mudança no rosto
  - [ ] **Cabelo**: Veja modelo de cabelo mudar
- [ ] Clique "💾 Salvar Personagem"
- [ ] Digite nome (ex: "Guerreira")
- [ ] Clique "Salvar"
- [ ] **Resultado esperado**: Modal fecha, volta ao editor

### 2.2 Criar Personagem Masculino
- [ ] Clique botão voltar "← Voltar"
- [ ] Escolha "👨 Masculino"
- [ ] Customize características diferentes
- [ ] Salve com nome (ex: "Cavaleiro")
- [ ] **Resultado esperado**: Salva corretamente

### 2.3 Verificar no Firebase
- [ ] Abra Firebase Console
- [ ] Vá para Firestore Database
- [ ] Procure em `users/{seuUserId}/characters`
- [ ] **Resultado esperado**: Vê os 2 personagens criados com todos os dados

---

## 3️⃣ Teste de Página "Meus Personagens"

### 3.1 Navegar para Galeria
- [ ] Em `/gender-select`, clique "📚 Meus Personagens"
- [ ] **Resultado esperado**: Vai para `/my-characters`

### 3.2 Verificar Listagem
- [ ] **Aba Femininos está ativa**
  - [ ] Vê "Guerreira" na lista
  - [ ] Vê informações: Corpo, Pele, Rosto, Cabelo
  - [ ] Vê data de criação
  - [ ] Botões "✏️ Editar" e "🗑️ Deletar" visíveis

- [ ] **Clique na aba Masculinos**
  - [ ] Vê "Cavaleiro" na lista
  - [ ] Femininos desaparecem
  - [ ] Botões funcionam

### 3.3 Design Responsivo
- [ ] **Desktop (>1200px)**
  - [ ] Cards em grid de múltiplas colunas
  - [ ] Botões lado a lado
  
- [ ] **Tablet (768px)**
  - [ ] Redimensione navegador
  - [ ] Cards se ajustam
  - [ ] Texto legível
  
- [ ] **Mobile (<480px)**
  - [ ] F12 → Toggle device toolbar (iPhone/Android)
  - [ ] Cards em 1 coluna
  - [ ] Botões stacked verticalmente
  - [ ] Header compacto

---

## 4️⃣ Teste de Carregamento de Personagem ⭐ CRÍTICO

### 4.1 Carregar Personagem para Editar
- [ ] Em "Meus Personagens", clique "✏️ Editar" no "Guerreira"
- [ ] **Resultado esperado**: Navega para `/Female`

### 4.2 Verificar Carregamento de Características
- [ ] **Abra console (F12) e procure por erros**
- [ ] Espere 2-3 segundos o 3D carregar
- [ ] **Verifique cada característica:**

| Característica | Esperado | Verificado |
|---|---|---|
| **Corpo** | Mesmo tipo que salvou | ☐ |
| **Pele** | Mesma cor que salvou | ☐ |
| **Rosto** | Mesma opção A1-A5 que salvou | ☐ |
| **Cabelo** | Mesmo ID e tipo que salvou | ☐ |
| **3D Visual** | Renderiza com todas as mudanças | ☐ |

### 4.3 Teste com Diferentes Características
- [ ] Volte e crie outro personagem "Maga" com:
  - Corpo: Tipo 3
  - Pele: Preta
  - Rosto: A1
  - Cabelo: Crespo ID 11
- [ ] Salve
- [ ] Volte a "Meus Personagens"
- [ ] Clique "✏️ Editar" em "Maga"
- [ ] **Verifique**: Tudo carregou corretamente
- [ ] **Verificação bônus**: localStorage limpo automaticamente
  - [ ] Abra DevTools → Application → localStorage
  - [ ] Procure por `selectedCharacter`
  - [ ] **Deve estar vazio** (limpo após carregamento)

---

## 5️⃣ Teste de Edição

### 5.1 Modificar Personagem Carregado
- [ ] Carregue o "Guerreira"
- [ ] Mude o cabelo para outra opção (ex: Liso)
- [ ] Veja mudança em tempo real no 3D ✨
- [ ] Mude a pele para Parda
- [ ] Veja textura atualizar
- [ ] Clique "💾 Salvar Personagem"
- [ ] Digite novo nome (ex: "Guerreira V2")
- [ ] Clique "Salvar"
- [ ] **Resultado esperado**: Salva como novo ou sobrescreve

### 5.2 Verificar Atualização
- [ ] Volte a "Meus Personagens"
- [ ] **Verifique se:**
  - [ ] Vê "Guerreira V2" ou atualização da anterior
  - [ ] Pele mostra "Parda"
  - [ ] Cabelo mostra "Liso"

---

## 6️⃣ Teste de Deleção

### 6.1 Deletar Personagem
- [ ] Em "Meus Personagens", clique "🗑️ Deletar" em qualquer personagem
- [ ] **Aparece confirmação**: "Tem certeza que deseja deletar ...?"
- [ ] Clique "OK"
- [ ] **Resultado esperado**: Personagem desaparece da lista

### 6.2 Verificar no Firebase
- [ ] Abra Firebase Console
- [ ] Procure em `users/{userId}/characters`
- [ ] **Resultado esperado**: Personagem deletado não está mais lá

### 6.3 Deletar Todos (Teste Completo)
- [ ] Delete todos os personagens
- [ ] **Vê mensagem**: "Nenhum personagem feminino/masculino encontrado."
- [ ] **Vê botão**: "Criar novo personagem"

---

## 7️⃣ Teste de Múltiplos Personagens

### 7.1 Criar Vários Personagens
- [ ] Crie pelo menos 5 personagens:
  - 3 femininos (nomes diferentes)
  - 2 masculinos (nomes diferentes)
  - Características bem diferentes entre eles

### 7.2 Filtro por Gênero
- [ ] Clique "👩 Femininos"
  - [ ] Vê apenas 3
  - [ ] Nenhum masculino
- [ ] Clique "👨 Masculinos"
  - [ ] Vê apenas 2
  - [ ] Nenhum feminino
- [ ] Alterne várias vezes
  - [ ] Funciona suave e responsivo

### 7.3 Carregar Cada Um
- [ ] Carregue cada personagem feminino
  - [ ] ✏️ Editar → Carrega correto → Voltar
- [ ] Carregue cada personagem masculino
  - [ ] ✏️ Editar → Carrega correto → Voltar
- [ ] **Nenhum erro deve ocorrer**

---

## 8️⃣ Teste de Roteamento

### 8.1 Sequência de Navegação
- [ ] `/` → Login
- [ ] Signup → `/gender-select`
- [ ] Clique Feminino → `/Female`
- [ ] Clique voltinha → `/gender-select`
- [ ] Clique "Meus Personagens" → `/my-characters`
- [ ] Clique "← Voltar" → `/gender-select`
- [ ] Clique Masculino → `/Male`
- [ ] Clique "Meus Personagens" → `/my-characters`
- [ ] Clique personagem → `/Male` ou `/Female` (correto)

### 8.2 Proteção de Rotas
- [ ] Digite direto na URL: `http://localhost:5173/gender-select`
- [ ] **Se logout**: Redireciona para `/`
- [ ] **Se login**: Permite acesso

---

## 9️⃣ Teste de Erros & Edge Cases

### 9.1 localStorage Corrompido
- [ ] Abra DevTools → Console
- [ ] Execute: `localStorage.setItem('selectedCharacter', 'invalid json')`
- [ ] Vá para "Meus Personagens"
- [ ] Clique "✏️ Editar"
- [ ] **Resultado esperado**: 
  - [ ] Não quebra a página
  - [ ] Console mostra erro "Error loading saved character"
  - [ ] Carrega com valores padrão

### 9.2 Sem Personagens Salvos
- [ ] Delete todos os personagens
- [ ] Clique "📚 Meus Personagens"
- [ ] **Vê mensagem de vazio** ✓
- [ ] Clique "Criar novo personagem"
- [ ] **Vai para /gender-select** ✓

### 9.3 Sem Conexão Firebase
- [ ] (Opcional) Desconecte internet
- [ ] Tente carregar "Meus Personagens"
- [ ] **Resultado esperado**: Erro amigável no console

### 9.4 Caracteres Especiais em Nome
- [ ] Crie personagem com nome: "Élfa ~!@#$%"
- [ ] Salve e carregue
- [ ] **Deve funcionar sem problemas** ✓

---

## 🔟 Teste de Performance

### 10.1 Carregamento Rápido
- [ ] Abra DevTools → Performance (ou Network)
- [ ] Vá para "Meus Personagens"
- [ ] **Tempo esperado**: <2 segundos (com 10+ personagens)

### 10.2 Renderização 3D
- [ ] Carregue um personagem
- [ ] Mude características rapidamente
- [ ] **Resultado esperado**: 
  - [ ] Sem lag visível
  - [ ] 3D atualiza suave
  - [ ] 60 FPS (abra DevTools → Performance Monitor)

### 10.3 Muitos Personagens
- [ ] Se tiver <10 personagens, crie mais alguns
- [ ] Vá para "Meus Personagens"
- [ ] **Deve scrollar suave** ✓
- [ ] **Grid se ajusta responsivo** ✓

---

## 1️⃣1️⃣ Teste Cross-Browser (Opcional)

Se possível, teste em:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (se tiver Mac)

**Verificar:**
- [ ] Renderização 3D funciona
- [ ] CSS alinha corretamente
- [ ] LocalStorage funciona
- [ ] Sem erros de compatibilidade

---

## 1️⃣2️⃣ Teste Completo End-to-End

### Cenário: "Da criação ao recarregamento"

```
1. [ ] Signup com novo usuário
2. [ ] Crie Personagem 1: "Herói Épico"
   - Corpo: 3
   - Pele: Amarela
   - Rosto: A4
   - Cabelo: Cultural
3. [ ] Salve
4. [ ] Clique "📚 Meus Personagens"
5. [ ] Veja "Herói Épico" com características corretas
6. [ ] Clique "✏️ Editar"
7. [ ] Verifique 3D carregou com tudo correto ✓
8. [ ] Mude cabelo para Ondulado
9. [ ] Mude pele para Branca
10. [ ] Salve como "Herói Épico V2"
11. [ ] Volte a Galeria
12. [ ] Veja ambas as versões (ou versão atualizada)
13. [ ] Carregue novamente
14. [ ] Verifique mudanças carregaram ✓
15. [ ] Delete uma versão
16. [ ] Confirme exclusão ✓

RESULTADO FINAL: ✅ Sistema funcionando perfeitamente!
```

---

## 📊 Resumo de Testes

| Área | Testes | Status |
|------|--------|--------|
| Autenticação | 3 | ☐☐☐ |
| Criação | 3 | ☐☐☐ |
| Galeria | 3 | ☐☐☐ |
| **Carregamento** | 3 | ☐☐☐ |
| Edição | 2 | ☐☐ |
| Deleção | 3 | ☐☐☐ |
| Múltiplos | 3 | ☐☐☐ |
| Roteamento | 2 | ☐☐ |
| Erros | 4 | ☐☐☐☐ |
| Performance | 3 | ☐☐☐ |
| **Total** | **31** | |

**Teste quando todos os ☐ tiverem marcados ✅**

---

## 🐛 Se Algo Não Funcionar

### Checklist de Debug

1. **Abra Console (F12)**
   - [ ] Procure por erros vermelhos
   - [ ] Anote exatamente qual é
   
2. **Verifique localStorage**
   - [ ] `localStorage.getItem('selectedCharacter')`
   - [ ] Deve retornar o personagem quando "Editar"

3. **Verifique Firebase**
   - [ ] Está conectado?
   - [ ] Dados existem em Firestore?
   - [ ] Rules permitem acesso?

4. **Verifique Network**
   - [ ] DevTools → Network
   - [ ] Requisições ao Firebase funcionando?
   - [ ] Respostas com status 200?

5. **Recarregue a Página**
   - [ ] `Ctrl+Shift+R` (hard refresh)
   - [ ] Limpe cache: `localStorage.clear()`

6. **Reinicie o Dev Server**
   - [ ] Ctrl+C no terminal
   - [ ] `npm run dev`

---

**Boa sorte com os testes! 🚀**
