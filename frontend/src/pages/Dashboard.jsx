import { useEffect, useState } from "react"
import Layout from "./Layout"
import axios from "axios"

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js"

import { Bar, Pie } from "react-chartjs-2"

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
)

function Dashboard(){

  const [data,setData]=useState([])
  const user_id = localStorage.getItem("user_id")

  useEffect(()=>{
    axios.get(`http://127.0.0.1:8000/history/${user_id}`)
    .then(res=>setData(res.data))
  },[])

  // 📊 Emotion count
  const emotionCount = {}

  data.forEach(d=>{
    if(d.emotion){
      emotionCount[d.emotion] = (emotionCount[d.emotion] || 0) + 1
    }
  })

  const labels = Object.keys(emotionCount)
  const values = Object.values(emotionCount)

  const barData = {
    labels,
    datasets: [{
      label: "Emotion Frequency",
      data: values
    }]
  }

  const pieData = {
    labels,
    datasets: [{
      data: values
    }]
  }

  return(
    <Layout>

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        padding:"70px",
        background:"linear-gradient(-225deg, #231557 0%, #44107A 29%, #FF1361 67%, #FFF800 100%)"
      }}
    >

      <div className="container text-white">

        {/* TITLE */}
        <h2 className="fw-bold text-center mb-5">
          Dashboard Analytics
        </h2>

        {/* ================= CHART SECTION ================= */}
        <div className="row justify-content-center g-4 mb-4">

          {labels.length === 0 ? (
            <p className="text-center">No data yet</p>
          ) : (
            <>
              {/* BAR CHART */}
              <div className="col-md-5">
                <div
                  className="p-4 text-center"
                  style={{
                    background:"rgba(255,255,255,0.08)",
                    backdropFilter:"blur(15px)",
                    border:"1px solid rgba(255,255,255,0.2)",
                    borderRadius:"20px",
                    boxShadow:"0 10px 40px rgba(0,0,0,0.3)",
                    height:"350px"
                  }}
                >
                  <h5 className="mb-3">Emotion Frequency</h5>

                  <div style={{height:"250px"}}>
                    <Bar
                      data={barData}
                      options={{ maintainAspectRatio:false }}
                    />
                  </div>
                </div>
              </div>

              {/* PIE CHART */}
              <div className="col-md-5">
                <div
                  className="p-4 text-center"
                  style={{
                    background:"rgba(255,255,255,0.08)",
                    backdropFilter:"blur(15px)",
                    border:"1px solid rgba(255,255,255,0.2)",
                    borderRadius:"20px",
                    boxShadow:"0 10px 40px rgba(0,0,0,0.3)",
                    height:"350px",
                  }}
                >
                  <h5 className="mb-3">Emotion Distribution</h5>

                  <div style={{height:"250px"}}>
                    <Pie
                      data={pieData}
                      options={{ maintainAspectRatio:false }}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

        </div>

        {/* ================= HISTORY SECTION ================= */}
        <div
          className="p-4"
          style={{
            maxWidth:"900px",
            margin:"auto",
            maxHeight:"350px",
            overflowY:"auto",
            background:"rgba(255,255,255,0.08)",
            backdropFilter:"blur(15px)",
            border:"1px solid rgba(255,255,255,0.2)",
            borderRadius:"20px",
            boxShadow:"0 10px 40px rgba(0,0,0,0.3)"
          }}
        >

          <h4 className="text-center mb-4">Your History</h4>

          {data.length === 0 && (
            <p className="text-center">No conversations yet</p>
          )}

          {data.map((d,i)=>(

            <div
              key={i}
              className="mb-3 p-3"
              style={{
                background:"rgba(255,255,255,0.15)",
                borderRadius:"12px"
              }}
            >

              <p className="mb-1">
                <strong>Message:</strong> {d.message}
              </p>

              <p className="mb-0">
                <strong>Emotion:</strong>

                <span className="badge bg-light text-dark ms-2 px-3 py-2 rounded-pill">
                  {d.emotion}
                </span>
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>

    </Layout>
  )

}

export default Dashboard