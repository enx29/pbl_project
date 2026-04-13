import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function MoodDashboard(){

const data = {
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],

datasets:[
{
label:"Mood Score",
data:[3,2,4,1,5,3,4]
}
]
}

return(

<div>

<h2>Mood Analytics</h2>

<Bar data={data} />

</div>

)

}

export default MoodDashboard