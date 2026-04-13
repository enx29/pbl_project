import { useState, useEffect, useRef } from "react"
import Layout from "./Layout"
import axios from "axios"

function Chat(){

  const [message,setMessage] = useState("")
  const [chat,setChat] = useState([])
  const [typing,setTyping] = useState(false)

  const chatEndRef = useRef(null)
  const user_id = localStorage.getItem("user_id")

  // 🔄 Auto scroll
  useEffect(()=>{
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  },[chat])

  // 📜 Load history
  useEffect(()=>{

    if(!user_id) return

    axios.get(`http://127.0.0.1:8000/history/${user_id}`)
    .then(res=>{
      const formatted = res.data.map(c=>[
        {user:c.message, bot:null},
        {user:null, bot:c.response, emotion:c.emotion}
      ]).flat()

      setChat(formatted)
    })

  },[user_id])

  // 💬 Send message
  const sendMessage = async () => {

    if(message.trim()==="") return

    setChat(prev => [...prev,{user:message,bot:null}])
    setTyping(true)

    const res = await axios.post(
      "http://127.0.0.1:8000/chat",
      {
        text: message,
        user_id: user_id
      }
    )

    setTyping(false)

    setChat(prev => [
      ...prev,
      {user:null,bot:res.data.response,emotion: res.data.emotion}
    ])

    setMessage("")
  }

  return(
    <Layout>

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        padding:"30px",
        background:"linear-gradient(-225deg, #231557 0%, #44107A 29%, #FF1361 67%, #FFF800 100%)"
      }}
    >

      {/* MAIN CHAT CARD */}
      <div
        className="d-flex flex-column"
        style={{
         
          borderRadius:"20px",
          overflow:"hidden",
          background:"rgba(255, 255, 255, 0)",
        }}
      >

        {/* CHAT AREA */}
        <div
          className="flex-grow-1 p-3"
          style={{
            overflowY:"auto"
          }}
        >

          {chat.map((c,i)=>(

            <div key={i}>

              {/* USER MESSAGE */}
              {c.user && (
                <div className="d-flex justify-content-end mb-2">
                  <div
                    style={{
                      background:"rgba(255, 255, 255, 0.8)",
                      color:"black",
                      padding:"10px 15px",
                      borderRadius:"20px",
                      maxWidth:"75%"
                    }}
                  >
                    {c.user}
                  </div>
                </div>
              )}

              {/* BOT MESSAGE */}
              {c.bot && (
                <div className="d-flex justify-content-start mb-2">
                  <div
                    style={{
                      background:"rgba(85, 8, 144, 0.41)",
                      color:"white",
                      padding:"10px 15px",
                      borderRadius:"20px",
                      maxWidth:"75%"
                    }}
                  >
                    {c.bot}

                    {/* ✅ Emotion Badge */}
                    {c.emotion && (
                      <div className="mt-2">
                        <span className="badge bg-light text-dark rounded-pill px-3 py-1">
                          {c.emotion}
                        </span>
                      </div>
                    )}

                  </div>
                </div>
              )}

            </div>

          ))}

          {typing && (
            <div className="text-start text-light small">
              Therapist is typing...
            </div>
          )}

          <div ref={chatEndRef} />

        </div>

        {/* INPUT AREA */}
        <div >

          <div className="input-group">

            <input
              type="text"
              className="form-control rounded-pill"
              placeholder="Tell me how you're feeling..."
              value={message}
              onChange={(e)=>setMessage(e.target.value)}
              onKeyDown={(e)=> e.key === "Enter" && sendMessage()}
            />

            <button
              className="btn btn-light rounded-pill px-4 ms-2"
              onClick={sendMessage}
            >
              Send
            </button>

          </div>

        </div>

      </div>

    </div>

    </Layout>
  )

}

export default Chat