import React from 'react'
import {Link} from "react-router-dom"
import Dashinfo from './Dashinfo';
import Footer from './Footer';
import "../cssComponents/dashboard.css"

const Dashboard = () => {
    return (
        <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
        <nav className="navbar navbar-expand-lg " style={{height:"8vh",width:"100vw",backgroundColor:"black"}}>
            <div className="container-fluid">
                <Link className="navbar-brand text-white" to="#">ROSHAN CODEFOLIO</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active text-white" aria-current="page" to="/loaddata">LoadData</Link>
                        </li>
                        <li className="nav-item">
                             <Link className="nav-link text-white" to="/templatecard">Template</Link>
                        </li>
                    </ul>
                        <form className="d-flex" role="search">
                            <input className="form-control me-2 text-white" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                </div>
            </div>
        </nav>
       < div style={{flex:1}}>
        <Dashinfo/>
        </div>
        <Footer/>
        </div>
    );
};

export default Dashboard
