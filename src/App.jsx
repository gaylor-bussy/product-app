

import './App.css'
import TopBar from './components/TopBar'
import ProductList from './components/ProductList';
import { BrowserRouter,Routes,Route } from 'react-router-dom';


function App() {
 

  return (
    <BrowserRouter>
    <TopBar />
     <Routes>
        <Route path="/products" element={<ProductList />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App ;
