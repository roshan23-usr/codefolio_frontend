import React from 'react'
import Template1 from './templates/Template1.js'
import Template2 from './templates/Template2.js'
import { Navigate, useNavigate } from 'react-router-dom'
import {Link} from "react-router-dom"
import Footer from './Footer.js'



const TemplateCard = () => {

    const navigate=useNavigate()

    const renderSelectedTemplate=(e)=>{
        const {name}=e.target 
        // console.log(name)
        const template=name
        // Navigate(`/${name}`)
        // navigate(`/dataIdentifier/`,{
        // //   state:{template:name}
        // })
        navigate(`/dataIdentifier/${template}`)

    }
    const cardstyle={flex:"1 1 200px",height:"250px",maxWidth:"250px",minWidth:"180px",cursor:"pointer",margin:"3%",borderRadius:"10%",Color:"#1E293B",backgroundColor:"#F8FAFC",backgroundColor:"linear-gradient(145deg,#1e2936,#0f172a)",boxShadow:"8px 8px 20px rgba(0,0,0,0.6),-8px -8px 20px rgba(255,255,255,0.05)",
        display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between"
    }
    const containerStyle={minHeight:"100vh",display:"flex",flexDirection:"column",background:"linear-gradient(145deg, #0f172a, #1e293b)"}
    const navbarStyle={height:"8vh",width:"100%",background: "linear-gradient(145deg, #1e293b, #0f172a)",boxShadow:"10px 10px 20px rgba(226, 216, 216, 0.6),-8px -8px 20px rgba(226, 218, 218, 0.05)",
        display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"10px",transition:"all 0.3s ease",

    }
  return (
    
      <div style={containerStyle}>
              <nav className="navbar navbar-expand-lg " style={navbarStyle}>
                  <div className="container-fluid">
                      <Link className="navbar-brand text-white" to="#">ROSHAN CODEFOLIO</Link>
                      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                          <span className="navbar-toggler-icon"></span>
                      </button>
                      <div className="collapse navbar-collapse" id="navbarSupportedContent">
                          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                              <li className="nav-item">
                                  <Link className="nav-link active text-white" aria-current="page" to="/dashboard">Home</Link>
                              </li>
                              <li className="nav-item">
                                  <Link className="nav-link text-white" to="/loaddata">LoadData</Link>
                              </li>
                          </ul>
                              <form className="d-flex" role="search">
                                  <input className="form-control me-2 text-white" type="search" placeholder="Search" aria-label="Search" />
                                  <button className="btn btn-outline-success" type="submit">Search</button>
                              </form>
                      </div>
                  </div>
              </nav>
    <div style={{flex:1, display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"2rem",backgroundColor:"linear-gradient(145deg, #1e2936, #0f172a)",boxShadow:"8px 8px 20px rgba(190, 180, 180, 0.6),-8px -8px 20px rgba(174, 163, 163, 0.05)",}}className="m-5 gap-5">
        <div className="card" style={cardstyle} >
            <Template1/>
            <button className="btn btn-dark text-white"style={{borderRadius:"10px",margin:"4%"}} name='Template1' onClick={renderSelectedTemplate}>select</button>
      </div>
      <div className="card" style={cardstyle} >
            <Template2/>
            <button className="btn btn-dark  text-white"style={{borderRadius:"10px",margin:"4%"}} name='Template2' onClick={renderSelectedTemplate}>select</button>
      </div>
              </div>
              <Footer/>
              </div>
      
  
  )
}

export default TemplateCard
