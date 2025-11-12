import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './auth/auth'
import { PrivateRoute } from './auth/PrivateRoute'
import Login from './pages/Login'
import GenderSel from './pages/GenderSel'
import HomeFemale from './pages/homeFemale'
import HomeMale from './pages/homeMale'
import MyCharacters from './pages/MyCharacters'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rota pública - Login/Autenticação */}
          <Route path="/" element={<Login />} />

          {/* Rotas protegidas */}
          <Route
            path="/gender-select"
            element={
              <PrivateRoute>
                <GenderSel />
              </PrivateRoute>
            }
          />
          <Route
            path="/my-characters"
            element={
              <PrivateRoute>
                <MyCharacters />
              </PrivateRoute>
            }
          />
          <Route
            path="/Female"
            element={
              <PrivateRoute>
                <HomeFemale />
              </PrivateRoute>
            }
          />
          <Route
            path="/Male"
            element={
              <PrivateRoute>
                <HomeMale />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App