import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Patient from './pages/Patient.jsx'
import {Routes,Route } from 'react-router-dom'
import Error from './pages/Error.jsx'

function App() {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<Home />} />
         <Route path='/about' element={<About />} />
         <Route  path = '/patient/:id' element={<Patient />}/>
         <Route path='*' element={<Error />} />
      </Routes>
    </div>
  )
}

export default App
