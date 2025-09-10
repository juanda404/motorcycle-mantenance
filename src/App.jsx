import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <BrowserRouter>
        <div className='min-h-screen bg-gray-50'>
          <AppRoutes/>
        </div>
      </BrowserRouter>
      <Toaster position="top-right" reverseOrder={false} />
    </>
  )
}

export default App
