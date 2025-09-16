import { Routes, Route } from "react-router-dom";
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import AddMaintenance from '../pages/AddMaintenance'
import EditMaintenance from '../pages/EditMaintenance'
import PrivateRoute from "./PrivateRoute";

function AppRoutes(){
    return(
        <Routes>
            <Route path="/" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/add-maintenance" element= {<PrivateRoute><AddMaintenance/></PrivateRoute>} />
            <Route path="/edit-maintenance/:id" element={<PrivateRoute><EditMaintenance/></PrivateRoute>} />
        </Routes>
    )
}

export default AppRoutes