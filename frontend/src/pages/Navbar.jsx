import { useNavigate } from "react-router-dom"

function Navbar(){

const navigate = useNavigate()

const logout = () => {
  localStorage.removeItem("user_id")
  navigate("/")
}

return(

<nav className="navbar navbar-expand-lg fixed-top px-4"
style={{
  backdropFilter: "blur(10px)",
  background: "rgba(255,255,255,0.1)",
  borderBottom: "1px solid rgba(255,255,255,0.2)"
}}
>

<div className="container-fluid">

  <span 
    className="navbar-brand fw-bold text-white"
    style={{cursor:"pointer"}}
    onClick={()=>navigate("/home")}
  >
    AI Therapist
  </span>

  <button 
    className="navbar-toggler bg-light"
    type="button"
    data-bs-toggle="collapse"
    data-bs-target="#navbarNav"
  >
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse justify-content-end" id="navbarNav">

    <ul className="navbar-nav align-items-center">

      <li className="nav-item">
        <span 
          className="nav-link text-white"
          style={{cursor:"pointer"}}
          onClick={()=>navigate("/home")}
        >
          Home
        </span>
      </li>

      <li className="nav-item">
        <span 
          className="nav-link text-white"
          style={{cursor:"pointer"}}
          onClick={()=>navigate("/chat")}
        >
          Chat
        </span>
      </li>

      <li className="nav-item">
        <span 
          className="nav-link text-white"
          style={{cursor:"pointer"}}
          onClick={()=>navigate("/dashboard")}
        >
          Dashboard
        </span>
      </li>
      <li className="nav-item">
  <span 
    className="nav-link text-white"
    style={{cursor:"pointer"}}
    onClick={()=>navigate("/meditation")}
  >
    Meditation
  </span>
</li>
      <li className="nav-item ms-3">
        <button 
          className="btn btn-light btn-sm rounded-pill px-3"
          onClick={logout}
        >
          Logout
        </button>
      </li>

    </ul>

  </div>

</div>

</nav>

)

}

export default Navbar