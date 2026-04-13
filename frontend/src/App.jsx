import { BrowserRouter, Routes, Route } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css'
import Login from "./pages/Login"
import Home from "./pages/Home"
import Chat from "./pages/Chat"
import Dashboard from "./pages/Dashboard"
import Meditation from "./pages/Meditation"

function App(){
return(
<BrowserRouter>
<Routes>
<Route path="/" element={<Login/>}/>
<Route path="/home" element={<Home/>}/>
<Route path="/chat" element={<Chat/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/meditation" element={<Meditation />} />
</Routes>
</BrowserRouter>
)
}

export default App