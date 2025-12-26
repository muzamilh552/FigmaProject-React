import ArtImage from './ArtImage'
import './App.css'
import Heading from './LoginForm/Heading'
import Login from './LoginForm/Login'
import Signup from './LoginForm/Signup'
import Footer from './LoginForm/Footer'
function App() {


  return (
    <div className='container'>
      <div>
        <Heading />
        <Login />
        <Signup />
        <Footer />
      </div>
      <ArtImage />
    </div>
  )
}

export default App
