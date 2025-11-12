import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/auth'
import '../styles/gendersel.css'

export default function GenderSel() {
  const navigate = useNavigate()
  const { userData, logout } = useAuth()

  const handleGenderSelect = (gender) => {
    if (gender === 'female') {
      navigate('/Female')
    } else if (gender === 'male') {
      navigate('/Male')
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    }
  }

  return (
    <div className="gender-container">
      <div className="gender-header">
        <button className="btn-my-characters" onClick={() => navigate('/my-characters')}>
          📚 Meus Personagens
        </button>
        <button className="btn-logout" onClick={handleLogout}>
          Sair
        </button>
      </div>

      <div className="gender-content">
        {userData && (
          <p className="user-info">
            Bem-vindo, <strong>{userData.nome}</strong>! ({userData.idade} anos)
          </p>
        )}
        <h1>Selecione o Gênero</h1>
        
        <div className="cards-container">
          {/* Card Feminino */}
          <div 
            className="gender-card female-card"
            onClick={() => handleGenderSelect('female')}
          >
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4"></circle>
                <path d="M12 14v8M8 18h8M8 18l-2 4M16 18l2 4"></path>
              </svg>
            </div>
            <h2>Feminino</h2>
            <p>Criar personagem feminino</p>
          </div>

          {/* Card Masculino */}
          <div 
            className="gender-card male-card"
            onClick={() => handleGenderSelect('male')}
          >
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4"></circle>
                <path d="M12 14v8M8 18h8M12 14l3-3M12 14l-3-3"></path>
              </svg>
            </div>
            <h2>Masculino</h2>
            <p>Criar personagem masculino</p>
          </div>
        </div>
      </div>
    </div>
  )
}
