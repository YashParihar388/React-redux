import { useNavigate } from "react-router-dom"
function Error() {
    const navigate = useNavigate()
  return (
    <div>
        <h1>Erro 404  Page not found!</h1>
      <button onClick={()=>navigate('/')}>
        go to home!
      </button>
    </div>
  )
}

export default Error
