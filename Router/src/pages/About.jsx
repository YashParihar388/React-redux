
import {useLocation} from 'react-router-dom'
function About() {
  const location = useLocation()
  const {name , age} = location.state
  return (
    <div>
      {/* <Link to='/'>Reach home</Link>
      <button onClick={()=>navigate('/')}> reach home by button</button> */}
      <h1>hello {name}</h1>
      <h2>age:{age}</h2>

    </div>
  )
}

export default About
