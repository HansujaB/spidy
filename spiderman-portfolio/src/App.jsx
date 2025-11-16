import { NavbarDemo } from './components/Navbar'
import './App.css'

function App() {
  return (
    <div className="w-full h-full m-0 p-0">
      <div 
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat m-0 p-0"
        style={{
          backgroundImage: "url('/spiderman-bg.jpeg')"
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10">
          <NavbarDemo/>
        </div>
      </div>
    </div>
  )
}

export default App