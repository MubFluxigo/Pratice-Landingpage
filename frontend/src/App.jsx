import Cursor from "./components/CustomCursor"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import { Home } from "./pages/Home"


function App() {
 

  return (
    <>
     <Cursor />
     <main>
      <Navbar/>
      <Home/>
      <Footer/>

      </main>
    </>
  )
}

export default App
