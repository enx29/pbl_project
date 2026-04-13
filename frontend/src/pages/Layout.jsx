import Navbar from "./Navbar"

function Layout({ children }){

return(

<div style={{
  minHeight: "100vh",
  background: "linear-gradient(135deg,#0c0c0c, #343434)"
}}>

  <Navbar />

  <div style={{  }}>
    {children}
  </div>

</div>

)

}

export default Layout