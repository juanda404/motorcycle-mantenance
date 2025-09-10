import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import toast from "react-hot-toast";


export default function AddMaintenance() {
  const [date, setDate] = useState('')
  const [type, setType] = useState('')
  const [mileage, setMileage] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) =>{
    e.preventDefault()
    setError()
    const {data: { user } } = await supabase.auth.getUser()

    const { error } = await supabase
    .from ('maintenance_logs')
    .insert([{
      user_id: user.id,
      date,
      type,
      mileage: parseInt(mileage),
      notes
    }])

    if (error){
      setError(error.message)
       toast.error("Failed to add maintenance record ❌")
    }else{
      toast.success("Maintenance record saved ✅");
      navigate("/dashboard")
    }
  }

  return(
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white shadow-lg rounded">
      <h2 className="text-2xl font-bold mb-4">Add Maintenance</h2>

      <label>Date</label>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="border w-full p-2 mb-2"/>

      <label>Type</label>
      <input type="text" value={type} onChange={(e) => setType(e.target.value)} required className="border w-full p-2 mb-2"/>

      <label>Mileage</label>
      <input type="number" value={mileage} onChange={(e) => setMileage(e.target.value)} required className="border w-full p-2 mb-2"/>

      <label>Notes</label>
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="border w-full p-2 mb-2"></textarea>

      {error && <p className="text-red-500">{error}</p>}

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Save
      </button>
      
    </form>
  )
}
