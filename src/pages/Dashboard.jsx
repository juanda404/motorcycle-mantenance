import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { useNavigate } from "react-router-dom";


export default function Dashboard(){
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  
  useEffect(()=>{
    fetchRecords()
  },[])

  async function fetchRecords(){
    const {data: {user}} = await supabase.auth.getUser()

    if (!user) {
      navigate('/')
      return
    }
    const { data, error } = await supabase
      .from("maintenance_logs")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });

    if (error) {
      console.error("Error fetching records:", error)
    } else {
      setRecords(data)
    }
    setLoading(false)
  }
    if (loading) return <p>Loading...</p>

      return (
      <div style={{ padding: "1rem" }}>
      <h1>Maintenance Dashboard</h1>
      {records.length === 0 ? (
        <p>No maintenance records yet.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Mileage</th>
              <th>Type</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td>{record.date}</td>
                <td>{record.mileage}</td>
                <td>{record.type}</td>
                <td>{record.notes || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// function Dashboard() {
//   const [userEmail, setUserEmail] = useState('')

//   useEffect(()=>{
//     async function getUser(){
//       const {data, error} = await supabase.auth.getUser()
//       if(data?.user){
//         setUserEmail(data.user.email)
//       }
//     }
//     getUser()
//   }, [])
//   return(
//     <div>
//       <h2>Dashboard</h2>
//       <p>Welcome, <strong>{userEmail}</strong></p>
//     </div>
//   )
// }
// export default Dashboard;