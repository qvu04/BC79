import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage/HomePage'
import LoginPage from './pages/LoginPage/LoginPage'
import userSlice from './pages/LoginPage/redux/userSlice'
import Header from './components/Header/Header'
import { Toaster } from 'react-hot-toast'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import Template from './template/Template'
import Loading from './components/Loading/Loading'
import loadingSlice from '../src/components/Loading/redux/loadingSlice'
import DetailMovie from './pages/DetailMovie/DetailMovie'
import CheckUser from './HOC/CheckUser'
import InfoPage from './pages/InfoPage/InfoPage'
function App() {


  return (
    <div>
      <Loading />
      <BrowserRouter>
        <Toaster />
        {/* <Header /> */}
        <Routes>
          <Route path='/' element={<Template content={<HomePage />} />}></Route>
          <Route path='/login' element={<Template content={<LoginPage />} />}></Route>

          <Route path='/detail/:id' element={<Template content={<CheckUser><DetailMovie /></CheckUser>} />}></Route>
          <Route path='/info' element={<Template content={<CheckUser><InfoPage /></CheckUser>} />}>

          </Route>
          {/* tạo route khi user nhập sai đường dẫn */}
          <Route path='*' element={<NotFoundPage />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App