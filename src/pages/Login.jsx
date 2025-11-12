import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/auth'
import '../styles/login.css'

export default function Login() {
  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [eRegistro, setERegistro] = useState(true) // true = registro, false = login
  const navigate = useNavigate()
  const { register, login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')
    setCarregando(true)

    try {
      if (eRegistro) {
        // Modo REGISTRO
        if (!nome.trim()) {
          throw new Error('Por favor, insira seu nome')
        }
        if (!idade) {
          throw new Error('Por favor, insira sua idade')
        }

        const idadeNum = parseInt(idade)
        if (idadeNum < 1 || idadeNum > 120) {
          throw new Error('Idade deve estar entre 1 e 120 anos')
        }

        if (!email.trim()) {
          throw new Error('Por favor, insira seu email')
        }

        if (!senha) {
          throw new Error('Por favor, insira uma senha')
        }

        if (senha.length < 6) {
          throw new Error('Senha deve ter pelo menos 6 caracteres')
        }

        // Registrar usuário
        await register(nome, idadeNum, email, senha)
      } else {
        // Modo LOGIN
        if (!email.trim()) {
          throw new Error('Por favor, insira seu email')
        }

        if (!senha) {
          throw new Error('Por favor, insira sua senha')
        }

        // Fazer login
        await login(email, senha)
      }

      // Redirecionar para seleção de gênero
      navigate('/gender-select')
    } catch (error) {
      setErro(error.message || 'Erro ao autenticar')
    } finally {
      setCarregando(false)
    }
  }

  const toggleMode = () => {
    setERegistro(!eRegistro)
    setErro('')
    setNome('')
    setIdade('')
    setEmail('')
    setSenha('')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>CharMaker</h1>
          <p>Crie seu personagem único</p>
        </div>

        <div className="tabs-mode">
          <button
            className={`tab-btn ${eRegistro ? 'ativo' : ''}`}
            onClick={() => setERegistro(true)}
            disabled={carregando}
          >
            Cadastro
          </button>
          <button
            className={`tab-btn ${!eRegistro ? 'ativo' : ''}`}
            onClick={() => setERegistro(false)}
            disabled={carregando}
          >
            Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {eRegistro && (
            <>
              <div className="form-group">
                <label htmlFor="nome">Nome</label>
                <input
                  type="text"
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite seu nome completo"
                  disabled={carregando}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="idade">Idade</label>
                <input
                  type="number"
                  id="idade"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  placeholder="Digite sua idade"
                  min="1"
                  max="120"
                  disabled={carregando}
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu email"
              disabled={carregando}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              disabled={carregando}
              required
            />
          </div>

          {erro && <div className="erro-mensagem">{erro}</div>}

          <button
            type="submit"
            className="btn-entrar"
            disabled={carregando}
          >
            {carregando
              ? (eRegistro ? 'Cadastrando...' : 'Entrando...')
              : (eRegistro ? 'Cadastrar' : 'Entrar')
            }
          </button>
        </form>

        <div className="login-footer">
          <p>
            {eRegistro
              ? 'Já tem uma conta? '
              : 'Não tem uma conta? '
            }
            <button
              type="button"
              className="link-btn"
              onClick={toggleMode}
              disabled={carregando}
            >
              {eRegistro ? 'Faça login' : 'Cadastre-se'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
