import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './page/HomePage/HomePage'
import LoginPage from './page/LoginPage/LoginPage'
import Header from './component/Header/Header'
import DetailPage from './page/DetailPage/DetailPage'
import LearnReduxPage from './page/LearnReduxPage/LearnReduxPage'
import ExShoe from './page/ExShoe/ExShoe'
import TaiXiuPage from './page/TaiXiuPage/TaiXiuPage'

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/login' element={<LoginPage />}></Route>
        <Route path='/detail/:idMovie' element={<DetailPage />}></Route>
        <Route path='/redux' element={<LearnReduxPage />}></Route>
        <Route path='/exshoe' element={<ExShoe />}></Route>
        <Route path='/taixiu' element={<TaiXiuPage />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
