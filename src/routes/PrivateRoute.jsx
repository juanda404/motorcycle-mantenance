import { useEffect, useState } from "react"
import { supabase } from "../services/supabaseClient"
import { Navigate } from "react-router-dom"

function PrivateRoute({children}){
    const [isLoading, setIsLoading] = useState(true)
    const [authenticated, setAuthenticated] = useState(false)

    useEffect(()=>{
        const checkSession = async () =>{
            const { data } = await supabase.auth.getSession()
            if(data.session){
                setAuthenticated(true)
            }
            setIsLoading(false)
        }
        checkSession()
    }, [])
    if( isLoading) return <p>Loading....</p>

    return authenticated ? children : <Navigate to='/'/>
}

export default PrivateRoute