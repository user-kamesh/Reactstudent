
import './App.css'
import Navbar from './navbar'
import Course from './Courses/Course';
import Footer from './Footer';
import Items from './props';
function App() {
  
  
  return (
   <>
      <Navbar></Navbar>

<Items name="AI&ML" details="Fundamentals" duration="6 months"></Items>
<Items name="AI&DS" details="Intermediate" duration="6 months"></Items>
<Items name="QuantumComputing" details="Fundamentals" duration="Commingsoon"></Items>



      <Course></Course>
      {/* <Footer></Footer> */}

</>



  );

}

export default App
