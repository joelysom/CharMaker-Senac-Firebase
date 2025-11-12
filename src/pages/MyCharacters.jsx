import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/auth'
import { useCharacters } from '../hooks/useCharacters'
import '../styles/mycharacters.css'

export default function MyCharacters() {
  const navigate = useNavigate()
  const { user, userData } = useAuth()
  const { 
    characters, 
    loading, 
    error, 
    loadCharacters, 
    removeCharacter,
    selectCharacter 
  } = useCharacters(user?.uid)

  const [selectedGender, setSelectedGender] = useState('FEMALE')
  const [deleteError, setDeleteError] = useState('')
  const [deleteLoading, setDeleteLoading] = useState(null)

  // Carregar personagens ao montar
  useEffect(() => {
    loadCharacters()
  }, [])

  const filteredCharacters = characters.filter(char => char.gender === selectedGender)

  const handleLoadCharacter = (character) => {
    // Armazenar personagem para carregar na página de edição
    localStorage.setItem('selectedCharacter', JSON.stringify(character))
    
    // Navegar para a página apropriada
    if (character.gender === 'FEMALE') {
      navigate('/Female', { state: { character } })
    } else {
      navigate('/Male', { state: { character } })
    }
  }

  const handleDeleteCharacter = async (characterId, characterName) => {
    if (!window.confirm(`Tem certeza que deseja deletar "${characterName}"?`)) {
      return
    }

    setDeleteLoading(characterId)
    setDeleteError('')

    try {
      await removeCharacter(characterId)
      setDeleteLoading(null)
    } catch (err) {
      setDeleteError(err.message)
      setDeleteLoading(null)
    }
  }

  const handleGoBack = () => {
    navigate('/gender-select')
  }

  const getSkinColorName = (skinColor) => {
    const skinMap = {
      skin1: 'Preta',
      skin2: 'Parda',
      skin3: 'Indígena',
      skin4: 'Amarela',
      skin5: 'Branca'
    }
    return skinMap[skinColor] || 'Desconhecida'
  }

  const getHairCategoryIcon = (category) => {
    const icons = {
      LISO: '〰️',
      CACHEADO: '〰️〰️',
      ONDULADO: '〰️〰️〰️',
      CRESPO: '●●●',
      CULTURAL: '✨'
    }
    return icons[category] || '?'
  }

  return (
    <div className="my-characters-page">
      <div className="my-characters-container">
        {/* Header */}
        <div className="my-characters-header">
          <div className="header-content">
            <h1>Meus Personagens</h1>
            {userData && <p>Bem-vindo, {userData.nome}!</p>}
          </div>
          <button className="btn-back" onClick={handleGoBack}>
            ← Voltar
          </button>
        </div>

        {/* Gender Filter */}
        <div className="gender-filter">
          <button
            className={`filter-btn ${selectedGender === 'FEMALE' ? 'active' : ''}`}
            onClick={() => setSelectedGender('FEMALE')}
          >
            👩 Femininos
          </button>
          <button
            className={`filter-btn ${selectedGender === 'MALE' ? 'active' : ''}`}
            onClick={() => setSelectedGender('MALE')}
          >
            👨 Masculinos
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-message">
            Carregando seus personagens...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {deleteError && (
          <div className="error-message">
            {deleteError}
          </div>
        )}

        {/* Characters Grid */}
        {!loading && filteredCharacters.length > 0 ? (
          <div className="characters-grid">
            {filteredCharacters.map(character => (
              <div key={character.id} className="character-card">
                {character.imageUrl && (
                  <div className="character-image">
                    <img src={character.imageUrl} alt={character.characterName} />
                  </div>
                )}
                
                <div className="character-info">
                  <h3>{character.characterName}</h3>
                  
                  <div className="character-details">
                    <div className="detail-row">
                      <span className="label">Corpo:</span>
                      <span className="value">Tipo {character.bodyType.replace('body', '')}</span>
                    </div>
                    
                    <div className="detail-row">
                      <span className="label">Pele:</span>
                      <span className="value">{getSkinColorName(character.skinColor)}</span>
                    </div>
                    
                    <div className="detail-row">
                      <span className="label">Rosto:</span>
                      <span className="value">
                        {['', 'A1', 'A2', 'A3', 'A4', 'A5'][parseInt(character.faceOption.replace('face', ''))]}
                      </span>
                    </div>
                    
                    <div className="detail-row">
                      <span className="label">Cabelo:</span>
                      <span className="value">
                        {getHairCategoryIcon(character.hairCategory)} {character.hairCategory} (ID {character.hairId})
                      </span>
                    </div>

                    {character.description && (
                      <div className="detail-row full-width">
                        <span className="label">Descrição:</span>
                        <span className="value">{character.description}</span>
                      </div>
                    )}

                    <div className="detail-row meta">
                      <span className="value small">
                        Criado em: {new Date(character.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  <div className="character-actions">
                    <button
                      className="btn-load"
                      onClick={() => handleLoadCharacter(character)}
                      disabled={deleteLoading === character.id}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteCharacter(character.id, character.characterName)}
                      disabled={deleteLoading === character.id}
                    >
                      {deleteLoading === character.id ? 'Deletando...' : '🗑️ Deletar'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : !loading ? (
          <div className="empty-message">
            <p>Nenhum personagem {selectedGender === 'FEMALE' ? 'feminino' : 'masculino'} encontrado.</p>
            <button 
              className="btn-create"
              onClick={() => navigate('/gender-select')}
            >
              Criar novo personagem
            </button>
          </div>
        ) : null}

        {/* Create New Button */}
        {!loading && (
          <div className="create-new-section">
            <button 
              className="btn-create-new"
              onClick={() => navigate('/gender-select')}
            >
              + Criar novo personagem
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
