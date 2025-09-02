import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// import store from './components/Todostore.jsx'
import store from './Store.jsx'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  //  <Provider store={store}>
  //   <App/>
  //  </Provider>
  <Provider store={store}>
    <App/>
  </Provider>
)
