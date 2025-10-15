import './App.css'
import Header from './components/Header'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import UserForm from './pages/UserForm'
import RoutesConfig from './config/RoutesConfig'

export default function App() {
  return (
    <>
      <RoutesConfig>
        <Header />
      </RoutesConfig>
    </>
  )
}
