import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/login'
import CrearMembresia from './pages/CrearMembresia'
import RegistrarProfesor from './pages/RegistrarProfesor'
import Pagos from './pages/Pagos'
import Estadisticas from './pages/estadisticas'
import GestionClientePestanias from './pages/GestionClientes'

function App() {

  return (
    < BrowserRouter>
      <Routes>
        <Route path='/' element ={<Home/>}></Route>
        <Route path='/Register' element ={<Register/>}></Route>
        <Route path='/Login' element={<Login/>}></Route>
        <Route path ='/Membresias' element={<CrearMembresia/>}></Route>
        <Route path ='/Pagos' element={<Pagos/>}></Route>
        <Route path ='/Profesores' element={<RegistrarProfesor/>}></Route>
        <Route path ='/Estadisticas' element={<Estadisticas/>}></Route>
        <Route path ='/Clientes' element={<GestionClientePestanias/>}></Route>



      </Routes>
    </BrowserRouter>
  )
}

export default App
