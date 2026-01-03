import { Route,Routes } from 'react-router-dom'
import HomePage from './assets/Pages/HomePage'
import FetchPage from './assets/Pages/FetchPage'


const App = () => {
  return (
    <>
      <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/test-api' element={<FetchPage/>}/>
      </Routes>
    </>
  )

}

export default App