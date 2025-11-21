import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/Home';
import DisplayAllBooks from './components/DisplayAllBooks';
import DisplayBookById from './components/DisplayBookById';
import DisplayBooksByAuthor from './components/DisplayBooksByAuthor';
import UpdateBookDetails from './components/UpdateBookDetails';
import DeleteBook from './components/DeleteBook';
import AddBook from './components/AddBook';

function App() {
  const [count, setCount] = useState(0)

  return (
   
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/DisplayAllBooks' element={<DisplayAllBooks/>}/>
        <Route path='/DisplayBookById/:id' element={<DisplayBookById/>}/>
        <Route path='/DisplayBooksByAuthor' element={<DisplayBooksByAuthor/>}/>
        <Route path='/UpdateBook' element={<UpdateBookDetails/>}/>
        <Route path='/DeleteBook' element={<DeleteBook/>}/>
        <Route path='/AddBook' element={<AddBook/>}/>
      </Routes>
    
  )
}

export default App
