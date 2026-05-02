import {useNavigate}  from 'react-router-dom'

function Home() {
  const navigate =  useNavigate()
  const goToAbout= () =>{
    navigate('/about',{
      state:{'name':'rishi','age':30}
    })
  }
  return (
    
    <div>
      {/* <Link to='/about'> Go to about</Link>
      <button onClick={()=>navigate('/about')}>this is about by button</button>
      <Link to='/patient/120'>go to patient 120</Link> */}
      <button onClick={goToAbout}>go to about</button>

      
    </div>
  )
}

export default Home
