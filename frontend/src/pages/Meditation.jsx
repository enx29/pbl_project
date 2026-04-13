import Layout from "./Layout"
import { useState, useEffect } from "react"

function Meditation(){

  const [breathing, setBreathing] = useState(false)
  const [phase, setPhase] = useState("Inhale")
  const [audio, setAudio] = useState(null)

  const playSound = (file) => {
    if(audio){
      audio.pause()
    }

    const newAudio = new Audio(`/sounds/${file}`)
    newAudio.loop = true
    newAudio.play()

    setAudio(newAudio)
  }

  const stopSound = () => {
    if(audio){
      audio.pause()
    }
  }

  useEffect(()=>{

    if(!breathing) return

    const interval = setInterval(()=>{

      setPhase(prev => {
        if(prev === "Inhale") return "Hold"
        if(prev === "Hold") return "Exhale"
        return "Inhale"
      })

    }, 4000)

    return ()=>clearInterval(interval)

  },[breathing])

  return(

    <Layout>

      <div 
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        padding:"40px",
        background:"linear-gradient(-225deg, #231557 0%, #44107A 29%, #FF1361 67%, #FFF800 100%)"
      }}
      >

        <div className="container text-white">

          <h2 className="fw-bold text-center mb-5 text-white">
            Meditation Zone
          </h2>

          <div className="row justify-content-center g-4">

            {/* ================= BREATHING ================= */}
            <div className="col-md-5">
              <div
                className="card p-4 text-center"
                style={{
                  background:"rgba(255,255,255,0.08)",
                  backdropFilter:"blur(15px)",
                  border:"1px solid rgba(255,255,255,0.2)",
                  borderRadius:"20px",
                  boxShadow:"0 10px 40px rgba(0,0,0,0.3)"
                }}
              >

                <h5 className="mb-3 text-white">Breathing Exercise</h5>

                {/* Circle */}
                <div
                  style={{
                    width:"180px",
                    height:"180px",
                    margin:"20px auto",
                    borderRadius:"50%",
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center",
                    fontSize:"22px",
                    fontWeight:"500",
                    color:"white",
                    background:"radial-gradient(circle, rgba(255,255,255,0.3), rgba(255,255,255,0.05))",
                    transition:"all 3s ease-in-out",
                    transform: breathing
                      ? phase === "Inhale"
                        ? "scale(1.4)"
                        : phase === "Exhale"
                        ? "scale(0.7)"
                        : "scale(1)"
                      : "scale(1)",
                    boxShadow: breathing
                      ? "0 0 40px rgba(255,255,255,0.3)"
                      : "0 0 15px rgba(255,255,255,0.1)"
                  }}
                >
                  {phase}
                </div>

                <button 
                  className="btn btn-light rounded-pill px-4 mt-2"
                  onClick={()=>setBreathing(!breathing)}
                >
                  {breathing ? "Stop" : "Start"}
                </button>

              </div>
            </div>

            {/* ================= SOUND ================= */}
            <div className="col-md-5">
              <div
                className="card p-4 text-center"
                style={{
                  background:"rgba(255,255,255,0.08)",
                  backdropFilter:"blur(15px)",
                  border:"1px solid rgba(255,255,255,0.2)",
                  borderRadius:"20px",
                  boxShadow:"0 10px 40px rgba(0,0,0,0.3)"
                }}
              >

                <h5 className="mb-3 text-white">Calming Sounds</h5>

                <button 
                  className="btn btn-light rounded-pill m-2"
                  onClick={()=>playSound("waves.mp3")}
                >
                  Waves
                </button>

                <button 
                  className="btn btn-light rounded-pill m-2"
                  onClick={()=>playSound("wind.mp3")}
                >
                  Wind
                </button>

                <button 
                  className="btn btn-light rounded-pill m-2"
                  onClick={()=>playSound("birds.mp3")}
                >
                  Birds
                </button>

                <br/>

                <button 
                  className="btn btn-danger rounded-pill mt-3"
                  onClick={stopSound}
                >
                  Stop Sound
                </button>

              </div>
            </div>

          </div>

        </div>

      </div>

    </Layout>

  )

}

export default Meditation