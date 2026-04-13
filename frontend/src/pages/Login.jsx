import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Login(){

const [username,setUsername]=useState("")
const [password,setPassword]=useState("")
const [isRegister,setIsRegister]=useState(false)

const navigate = useNavigate()

const login = async () => {
const res = await axios.post("http://127.0.0.1:8000/login",{ username, password })

if(res.data.user_id){
localStorage.setItem("user_id",res.data.user_id)
navigate("/home")
}else{
alert("Invalid credentials")
}
}

const register = async () => {
await axios.post("http://127.0.0.1:8000/register",{ username, password })
alert("Account created! Please login.")
setIsRegister(false)
}

return(

<div
className="d-flex justify-content-center align-items-center"
style={{
minHeight:"100vh",
background:"linear-gradient(-225deg, #231557 0%, #44107A 29%, #FF1361 67%, #FFF800 100%)"
}}
>

{/* GLASS CARD */}
<div
className="text-center shadow-lg p-5"
style={{
width:"380px",
borderRadius:"25px",
background:"rgba(255,255,255,0.08)",
backdropFilter:"blur(20px)",
border:"1px solid rgba(255,255,255,0.2)",
color:"white"
}}
>

{/* TITLE */}
<h2 className="fw-bold mb-3">
{isRegister ? "Create Account" : "Welcome Back"}
</h2>

<p className="mb-4" style={{fontSize:"14px",opacity:"0.8"}}>
{isRegister 
? "Start your journey towards better mental health"
: "Login to continue your mental wellness journey"}
</p>

{/* INPUTS */}
<input
className="form-control mb-3"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
style={{
borderRadius:"12px",
padding:"12px",
background:"rgba(255,255,255,0.2)",
border:"none",
color:"white"
}}
/>

<input
type="password"
className="form-control mb-3"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
style={{
borderRadius:"12px",
padding:"12px",
background:"rgba(255,255,255,0.2)",
border:"none",
color:"white"
}}
/>

{/* BUTTON */}
<button
className="btn btn-light w-100 fw-bold mb-3"
style={{
borderRadius:"12px",
padding:"10px",
transition:"0.3s"
}}
onClick={isRegister ? register : login}
>
{isRegister ? "Register" : "Login"}
</button>

{/* SWITCH */}
<p style={{fontSize:"14px"}}>

{isRegister ? "Already have an account?" : "Don't have an account?"}

<span
className="ms-2"
style={{
cursor:"pointer",
fontWeight:"bold",
textDecoration:"underline"
}}
onClick={()=>setIsRegister(!isRegister)}
>
{isRegister ? "Login" : "Register"}
</span>

</p>

</div>

</div>
)
}

export default Login