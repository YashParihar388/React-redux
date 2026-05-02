import { useParams } from "react-router-dom"
function Patient() {
     const {id} = useParams()
  return (
   
    <div>
      <h1>Patient id: {id}</h1>
    </div>
  )
}

export default Patient
