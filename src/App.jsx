import Nav_bar from "./componets/Navbar"
import About from "./pages/About"
import Home from "./pages/home"

import Project from "./pages/Project"
import Skills from "./pages/Skills"
import {Routes ,Route} from 'react-router-dom'
import "./css/App.css"


function App() {
 

  return (
    < div className=" vh-100">
    <header>
 <Nav_bar/>
    </header>
   
   <main className="backapp h-100">
    <Routes>
      <Route  path="/"  element={ <Home/>}/>
       <Route  path="/home"  element={ <Home/>}/>
        <Route  path="/About"  element={ <About/>}/>
          <Route  path="/Projects"  element={ <Project/>}/>
           <Route  path="/Skills"  element={ <Skills/>}/>

    </Routes>

   </main>
   


    </div>
  )
}

export default App
