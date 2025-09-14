import { BrowseRouter as Router, Routes,Route, Route, Link} from "react-router-dom"
import "./Single.css"

funcion Home(){
  return <h1>This is the Homepage</h1
  
}

funcion About(){
  return <h1>This is the Homepage</h1
  
}
funcion Contact(){
  return <h1>This is the Homepage</h1
  
}

export default function SinglePage(){
return(
<Router>
  <nav>
    <Link to = '/'>Home</Link>
     <Link to = '/'About>About</Link>
      <Link to = '/'Contact>Contact</Link>
  </nav>
</Routes>
<Route path = "/"element = <{<Home/>}/>
<Route path = "about" element = <{<About/>}/>
<Route path = "contact" element = <{<Contact/>}/>
</Routes>
</Router>

)
}