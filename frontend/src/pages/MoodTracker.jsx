import { useState } from "react";

function MoodTracker(){

  const [mood,setMood] = useState("");

  const submitMood = () => {
    alert("Mood saved: " + mood)
  }

  return(

    <div>

      <h3>How are you feeling today?</h3>

      <select onChange={(e)=>setMood(e.target.value)}>
        <option>Happy</option>
        <option>Sad</option>
        <option>Angry</option>
        <option>Anxious</option>
      </select>

      <button onClick={submitMood}>
        Save
      </button>

    </div>
  )
}

export default MoodTracker