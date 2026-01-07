import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'  
import Blog from './pages/Blog';
import SignUpPage from './pages/Signup';
import SignInPage from './pages/Signin';
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/blog/:id" element={<Blog />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App