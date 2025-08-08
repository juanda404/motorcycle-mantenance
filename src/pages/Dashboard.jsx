import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

function Dashboard() {
  const [userEmail, setUserEmail] = useState('')

  useEffect(()=>{
    async function getUser(){
      const {data, error} = await supabase.auth.getUser()
      if(data?.user){
        setUserEmail(data.user.email)
      }
    }
    getUser()
  }, [])
  return(
    <div>
      <h2>Dashboard</h2>
      <p>Welcome, <strong>{userEmail}</strong></p>
    </div>
  )
}
export default Dashboard;