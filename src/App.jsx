import { useState , useEffect} from 'react'
import {BrowserRouter,Routes,Route, Link} from 'react-router-dom'
import DataList from '../../stopwatch/src/Component/Services/DataList/DataList'
import Home from './Components/Home/Home'
import Services from '../../stopwatch/src/Component/Services/Services'
import NotFound from './Components/NotFound/NotFound'
import Weather from './Components/Weather/Weather'

function App() {


  const [userName,setUserName]=useState()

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
