
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import Mrouter from './Routers/Mrouter'
import './index.css'
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    
    <RouterProvider router={Mrouter} />

  </Provider>


)
