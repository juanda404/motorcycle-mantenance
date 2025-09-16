import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import toast from "react-hot-toast";




function EditMaintenance() {
 
  const {id} = useParams()
  const navigate = useNavigate()

  const [date, setDate] = useState("")
  const [mileage, setMileage]= useState("")
  const [type, setType] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading]= useState(false)

  //Cargar registro
  useEffect(() =>{
    fetchRecord()
  },[id])

  async function fetchRecord(){
    const {data, error } = await supabase
    .from("maintenance_logs")
    .select("*")
    .eq("id",id)
    .single()
    if (error) {
      console.error(error)
      toast.error("Error loading record ❌")
      navigate(0)
    }else{
      setDate(data.date)
      setMileage(data.mileage)
      setType(data.type)
      setNotes(data.notes)
    }
    setLoading(false)
  }
  //Actualizar registro
  async function handleUpdate(e){
    e.preventDefault()
    setLoading(true)

      // Traemos el usuario logueado
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    toast.error("User not authenticated ❌")
    setLoading(false)
    return
  }
    const {error} = await supabase
    .from("maintenance_logs")
      .update({
        date,
        mileage,
        type,
        notes,
      })
      .eq("id", id)
      .eq("user_id", user.id) // 👈 importante
    setLoading(false)

    if (error) {
          console.error("Update error:", error)
           toast.error("Failed to update record ❌")
    } else {
      toast.success("Record updated ✅");
      console.log("Update result:", error )
      navigate("/dashboard");
    }
  }

  if (loading) return <p>Loading...</p>;
    return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Maintenance</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-gray-700">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700">Mileage</label>
          <input
            type="number"
            value={mileage}
            onChange={(e) => setMileage(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700">Type</label>
          <input
            type="text"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border rounded p-2"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-600 text-white py-2 rounded hover:bg-yellow-700 transition"
        >
          {loading ? "Updating..." : "Update Record"}
        </button>
      </form>
    </div>
    )
}
export default EditMaintenance;