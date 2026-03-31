import './App.css';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Registration from './myComponents/Registration';
import Login from './myComponents/Login';
import Dashboard from './myComponents/Dashboard';
import Loaddata from './myComponents/Loaddata';
import TemplateCard from './myComponents/TemplateCard';
import Template1 from './myComponents/templates/Template1';
import Template2 from './myComponents/templates/Template2';
import DataIdentifier from './myComponents/templates/DataIdentifier';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/loaddata' element={<Loaddata/>}/>
        <Route path='/templatecard' element={<TemplateCard/>}/>
        <Route path='/Template1/:identifier' element={<Template1/>}/>
        <Route path='/Template2/:identifier' element={<Template2/>}/>
        <Route path='/dataIdentifier/:template' element={<DataIdentifier/>}/>
        
        
      </Routes>
    </Router>
  );
}

export default App;
