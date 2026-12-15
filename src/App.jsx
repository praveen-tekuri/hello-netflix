import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.scss'
import Login from './pages/Login'
import Browse from './pages/Browse'
import Header from './components/Header'

const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login/>
    },
    {
      path: "/browse",
      element: <Browse/>
    }
])

function App() {
  return (
    <div className="app">
        <RouterProvider router={appRouter}/>
    </div>
  )
}

export default App
