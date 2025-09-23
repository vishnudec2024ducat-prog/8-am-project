import dotenv from "dotenv"
dotenv.config()
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RouterShow from './routes/RouterShow.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import {Provider} from "react-redux"
import store from './utility/store.js'
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
      <RouterShow/>
  </Provider>,
)
