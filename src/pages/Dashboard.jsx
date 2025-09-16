import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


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
    if (loading) return <p className="text-center text-gray-500">Loading...</p>

    async function handleLogout() {
      const { error } = await supabase.auth.signOut()
      if (error) {
        console.error("Error logging out:", error.message)
        toast.error("Logout failed. Try again.");
      }else{
        toast.success("Logged out successfully! 👋");
        navigate("/")
      }
    }

  async function handleDelete(id) {
  const { error } = await supabase
    .from("maintenance_logs")
    .delete()
    .eq("id", id);

  if (error) {
    console.error(error);
    toast.error("Failed to delete record ❌")
  } else {
    toast.success("Record deleted 🗑️")
    setRecords((prevRecords) => prevRecords.filter((record) => record.id !== id))
  }
}

      return (
      <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Maintenance Dashboard</h1>
        {/* Botón para agregar registros */}
        <button onClick={() => navigate("/add-maintenance")} 
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
             Add Maintenance
        </button>
        <button onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow" >
            Logout
        </button>

      {records.length === 0 ? (
        <p className="text-gray-600">No maintenance records yet.</p>
      ) : (
        <div className="overflow-x-auto shadow rounded-lg">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-3 px-4 border-b text-left">Date</th>
              <th className="py-3 px-4 border-b text-left">Mileage</th>
              <th className="py-3 px-4 border-b text-left">Type</th>
              <th className="py-3 px-4 border-b text-left">Notes</th>
              <th className="py-3 px-4 border-b text-left">Update</th>
               <th className="py-3 px-4 border-b text-left">Delete</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{record.date}</td>
                <td className="py-2 px-4 border-b">{record.mileage}</td>
                <td className="py-2 px-4 border-b">{record.type}</td>
                <td className="py-2 px-4 border-b">{record.notes || "—"}</td>
                <td className="py-2 px-4 border-b">
                  <button onClick={() => navigate(`/edit-maintenance/${record.id}`)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2">
                    Edit
                  </button>
                </td>
                <td className="py-2 px-4 border-b">
                  <button onClick={() => handleDelete(record.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition">
                      Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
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