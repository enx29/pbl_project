import { useNavigate } from "react-router-dom"
import Layout from "./Layout"

function Home(){

  const navigate = useNavigate()

  const handleEmergency = () => {
    // India Mental Health Helpline (you can change this)
    window.location.href = "tel:9152987821"
  }

  return(
    <Layout>

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        padding:"20px",
        background:"linear-gradient(-225deg, #231557 0%, #44107A 29%, #FF1361 67%, #FFF800 100%)"
      }}
    >

      {/* HERO SECTION */}
      <div
        className="text-center p-5"
        style={{
          maxWidth:"700px",
          borderRadius:"25px",
          backdropFilter:"blur(15px)",
          color:"white"
        }}
      >

        <h1 
          className="fw-bold mb-4"
          style={{
            fontSize:"48px",
            letterSpacing:"1px"
          }}
        >
          AI Therapist
        </h1>

        <p
          className="mb-4"
          style={{
            fontSize:"18px",
            opacity:"0.9",
            lineHeight:"1.6"
          }}
        >
          A safe, compassionate space to share your thoughts and feelings.  
          We're here to listen and support you on your mental health journey.
        </p>

        {/* BUTTONS */}
        <div className="d-flex flex-column gap-3 mt-4">

          <button
            className="btn btn-light fw-bold py-2 rounded-pill"
            onClick={()=>navigate("/chat")}
          >
            Start Chat 
          </button>


          <button
            className="btn btn-danger fw-bold py-2 rounded-pill"
            onClick={handleEmergency}
          >
            Need Help 
          </button>

        </div>

      </div>

    </div>

    </Layout>
  )
}

export default Home