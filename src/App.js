import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Addproduct from './components/Addproduct';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Home from './components/Home';
import Navbar from './components/Navbar';

import Academics from './components/Academics'; 
import Bording from './components/Bording'; 
import Contacts from './components/Contacts'; 
import About from './components/About'; 
import Sports from './components/Sports'; 
import Academic from './components/Academic'; 
import Gallery from './components/Gallery'; 
import Students from './components/Students';
import Teachers from './components/Teachers';
import ShoolLife from './components/ShoolLife';
import SchoolLife from './components/ShoolLife';
// import download from './image'


// import Mpesapayment from './componets/Mpesapayment';
// import Getproducts from './componets/Getproducts';

function App() {
  return (
    <Router>
    <div className="App">
      <div className='App-header'>

        
        <h1 >Kaplong Boys High School Website and Staff Management System</h1>
     
      </div>
      <br />
      {/* <nav>
        <Link to="/signup" className='btn btn-outline-dark ms-2'>Signup</Link>
        {/* <Link to="/" className='btn btn-outline-dark ms-2'>Get Products</Link>
         */}
        {/* <Link to="/addproduct" className='btn btn-outline-dark ms-2'>Addproducts</Link> */}
        {/* <Link to="/signin" className='btn btn-outline-dark ms-2'>Signin</Link>
      // </nav> */} 
      
     
      <Navbar/>
      
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/academics' element={<Academics/>}/>
        <Route path='/bording' element={<Bording/>}/>
        <Route path='/contacts' element={<Contacts/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Sports' element={<Sports/>}/>
        <Route path='/Academic' element={<Academic/>}/>
        {/* <Route path='/makepayment' element={<Mpesapayment/>}/> */}
        {/* <Route path='/' element={<Getproducts/>}/> */}
        <Route path='/Addproduct' element={<Addproduct/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/students' element={<Students/>}/>
        <Route path='/teachers' element={<Teachers/>}/>
        <Route path='/SchoolLife' element={<SchoolLife/>}/>

      </Routes>
    </div>
    </Router>

  );
}

export default App;
