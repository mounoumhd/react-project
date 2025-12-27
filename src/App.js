import './App.css';
import About from './Components/about/About';
import Calculatrice from './Components/calculatrice/calculator';
import Contact from './Components/contact/Contact';
import Service from './Components/contact/Service';
import { UseStateHook } from './Components/UseStateHook';
import Home from './home';
import { Exostate } from './Components/Exostate';
import Effect from './Components/Effect';
import EffectwithCleanUp from './Components/EffectwithCleanUp';


function App() {
  return (
    <div className="App"> 
      <h1>Welcome to my project</h1>
      <Home/>
      <Contact/>
      <Service/>
      <About name = {"ines"} age = {19} />
      <About name = {"dyhia"} age = {21} />
      <Calculatrice note1 ={15} note2 ={12}/>
      <UseStateHook/>
      <Exostate/>
      <Effect/>
      
      <EffectwithCleanUp/>
    </div>

  );
}

export default App;
