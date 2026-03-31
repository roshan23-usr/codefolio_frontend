import React,{useEffect,useState} from 'react'
import { useNavigate} from "react-router-dom"
import { useParams } from 'react-router-dom'

const Template1 = () => {
  const [data,setData]=useState(null)
  const [selectedproject,setSelectedProject]=useState(null)
  const navigator=useNavigate()
  // const location=useLocation()
  // const selectedIdentifier=location.state?.identifier
  // console.log(selectedIdentifier)
const {identifier}=useParams();
console.log(identifier)
const backendUrl=process.env.REACT_APP_BACKEND_URL
  useEffect(()=>{
    if(!identifier) return
    const fetchData=async()=>{
      try {
        const response=await fetch(`${backendUrl}/templateRef/templates`,{
          method:"POST",
          body:JSON.stringify({identifier}),
          headers:{
            "content-type":"application/json",
            "authorization":sessionStorage.getItem("codetoken")
          }
        })
        const responsedata=await response.json()
        alert(responsedata.message)
        setData(responsedata.data)
      } catch (err) {
         console.log("this",err)
         alert("server busy try later")
      }
    }
    fetchData();
  },[identifier])

  if(!data){
  if(!identifier){
    return (
    <div>
      <h1 className='fw-bold text-dark'style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}> TEMPLATE 01</h1>
    </div>
  )
  }else{
  return (
    <div>
      <h1 className='fw-bold text-dark'style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}> Loading TEMPLATE 01.....</h1>

    </div>
  )
}
}


  return (
    <div>
      {/* navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a href="#home" className="navbar-brand">{data.fullName}</a>
          <div className='d-flex' style={{justifyContent:"space-around",gap:"10%"}}>
            <a href="#projects" className="nav-link d-inline text-white">projects</a>
            <a href="#contact" className="nav-link d-inline text-white">contact</a>
          </div>
        </div>
      </nav>
      {/* hero main  */}
      <section id='home' className='text-center py-5 bg-light'>
            <div className="container">
              <h1>{data.fullName}</h1>
              <h4 className='text-muted'>{data.title}</h4>
              <p>{data.bio}</p>
            </div>
      </section>

      {/* skills */}
     <section className="container py-4">
         <h2>Skills</h2>

         <h5>Tech Skills</h5>
         {data.skills?.techSkills.map((sk, i) => (
          <span key={i} className="badge bg-primary m-1">{sk}</span>
         ))}

         <h5 className="mt-3">Soft Skills</h5>
         {data.skills?.softSkills.map((sk, i) => (
           <span key={i} className="badge bg-secondary m-1">{sk}</span>
        ))}
       </section>

       {/* projects */}
       <section className="container py-4" id="projects">
        <h2>projects</h2>

        <div className="row">
          {data.projects?.map((pj,i)=>(
            <div className="col-md-4 mb-3" key={i}>
              <div className="card h-100 shadow-sm"  style={{cursor:"pointer"}} onClick={()=>setSelectedProject(pj)}>
                <div className="card-body">
                <h5 className='card-title'>{pj.projTitle}</h5>
                <p className="card-text">{pj.description.slice(0,80)}.....</p>
                </div>
              </div>
            </div>
          ))}
        </div>
       </section>

       {/* modal */}
       {selectedproject && (
        <div className='modal d-block' tabIndex="-1" style={{background:"rgba(0,0,0,0.7)"}}>
          <div className='modal-dialog modal-lg'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h5 className='modal-title flex-grow-1'>{selectedproject.projTitle}</h5>
                <button className="btn-close ms-auto" onClick={()=>setSelectedProject(null)}></button>
              </div>
              <div className='modal-body'>
                <p>{selectedproject.description}</p>
                <p>{selectedproject.technologies.join(",")}</p>
                <a href={selectedproject.githubLink} target="_blank" rel="noreferrer" className="btn-btn-success">githubLink</a>
                <a href={selectedproject.liveLink} target="_blank" rel="noreferrer" className="btn-btn-success">liveLink</a>
              </div>

            </div>
          </div>
        </div>
       )}
       {/* contact */}
       <section className="container py-4" id="contact">
        <h2>contact</h2>
        <p>Email :{data.email }</p>
        <a href={data.github} target="_blank" rel="noreferrer" className="btn btn-dark me-2">Github</a>
        <a href={data.linkedIn} target="_blank" rel="noreferrer" className="btn btn-dark me-2">linkedIn</a>
       </section>

       {/* Footer */}
       <footer className="bg-dark text-white text-center py-3">&copy;{data.fullName}</footer>


    </div>
  )
}

export default Template1



//   const downloadPortfolio = () => {
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement("a")
//     a.href = url
//     a.download = `${data.fullName}_portfolio.json`
//     a.click()
//   }
