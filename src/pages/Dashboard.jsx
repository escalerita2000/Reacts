import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard(){

const [user,setUser] = useState(null);

useEffect(()=>{

const token = localStorage.getItem("token");

if(!token){
  window.location.href = "/";
  return;
}

api.get("/user",{
 headers:{
   Authorization: `Bearer ${token}`
 }
})
.then((response)=>{
 setUser(response.data);
})
.catch(()=>{
 localStorage.removeItem("token");
 window.location.href="/";
});

},[]);

const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};

return(
<div>

<h1>Dashboard</h1>

{user && (
<div>
<p>Nombre: {user.name}</p>
<p>Email: {user.email}</p>
<button onClick={logout}>Logout</button>
</div>
)}

</div>
)

}

export default Dashboard;