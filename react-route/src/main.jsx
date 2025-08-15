import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import numberSlice from './page/LearnReduxPage/redux/numberSlice.js'
import userSlice from './page/LoginPage/redux/userSlice.js'
import shoeSlice from './page/ExShoe/redux/shoeSlice.js'
import xucXacSlice from './page/TaiXiuPage/redux/xucXacSlice.jsx'
let store = configureStore({
  reducer: {
    numberSlice: numberSlice,
    userSlice: userSlice,
    shoeSlice: shoeSlice,
    xucXacSlice: xucXacSlice,
  },
})
createRoot(document.getElementById('root')).render(
  //<StrictMode>
  // tạo store chứa các slice
  <Provider store={store}>
    <App />
  </Provider>
  //</StrictMode>,
)
