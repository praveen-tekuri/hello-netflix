import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.scss'
import Login from './pages/Login'
import Browse from './pages/Browse'
import {  useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from './utils/firebase'
import { addUser, removeUser } from './store/userSlice'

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
  const dispatch = useDispatch();

  useEffect(() => {
      onAuthStateChanged(auth, (user) => {
          if (user) {
              // User is signed in
              const {uid, email, displayName, photoURL} = user;
              dispatch(addUser({uid, email, displayName, photoURL}))
              // navigate("/browse") // use this if this cmp is wrapped in BrowserRouter, else use in Login.jsx after successful login
          } else {
              // User is signed out
              dispatch(removeUser());
          }
      });
  },[])

  return (
    <div className="app">
        <RouterProvider router={appRouter}/>
    </div>
  )
}

export default App
