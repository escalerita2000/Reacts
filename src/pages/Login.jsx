import { useState } from "react";
import api from "../services/api";

function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin = async (e)=>{
    e.preventDefault();

     console.log(email,password);

    try{
        const response = await api.post("/login",{
            email: email,
            password: password
        });

        localStorage.setItem("token",response.data.token);

        window.location.href = "/dashboard"; 

    }catch(error){
    console.log(error.response);
    alert(error.response?.data?.message || "Error en login");
    }
}

return(
<div>
<h2>Login</h2>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Login</button>

</form>

</div>
)

}

export default Login;