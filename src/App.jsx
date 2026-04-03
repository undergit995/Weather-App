
import {BrowserRouter,Routes,Route, Link} from 'react-router-dom'
import Weather from './Components/Weather/Weather'

function App() {
  return (
        
    <BrowserRouter>
    {/* <nav className='flex gap-2 justify-center'>

      <Link to="/">Home</Link>
      <Link to="/datalist">Services</Link>
      <p>{userName}</p>
    </nav> */}
    <Routes>
      <Route path='/' element={<Weather/>}></Route>
    </Routes>
    </BrowserRouter>
     
  )
}

export default App
