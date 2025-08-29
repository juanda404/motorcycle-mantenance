import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";


function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  
  const handleLogin = async (e) =>{
    e.preventDefault()
    setError()
    const {data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if(error){
      setError(error.message)
    }else{
      navigate('/add-maintenance')
    }
  }

  return(
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" placeholder="Email" className="w-full border p-2" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <input type="password" placeholder="Password" className="w-full border p-2" value={password} onChange={(e) =>setPassword(e.target.value)}/>
         {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Sign In</button>
      </form>
    </div>
  )
}
export default Login;