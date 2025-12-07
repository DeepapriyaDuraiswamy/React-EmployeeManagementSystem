
import './App.css'
import FooterComponent from './Component/FooterComponent.jsx';
import HeaderComponent from './Component/HeaderComponent.jsx';
import ListEmployeeComponent from './Component/ListEmployeeComponent.jsx';
import EmployeeComponent from './Component/EmployeeComponent.jsx';
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom';



function App() {


  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          
          // http://localhost:3000/
          <Route exact path="/" element={<ListEmployeeComponent />}></Route>

          // http://localhost:3000/employees  
          <Route exact path="/employees" element={<ListEmployeeComponent />}></Route>

          // http://localhost:3000/add-employee  
          <Route exact path="/add-employee" element={<EmployeeComponent />}></Route>

          // http://localhost:3000/update-employee/1
          <Route exact path="/update-employee/:id" element={<EmployeeComponent />}></Route>


        </Routes>

        <FooterComponent />
      </BrowserRouter>

    </>
  )
}

export default App
