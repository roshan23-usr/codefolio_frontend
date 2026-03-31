import React,{useEffect,useState} from 'react'
import { useNavigate, useParams} from "react-router-dom"

const Template2 = () => {
  const [data,setData]=useState(null)
  const [selectedproject,setSelectedProject]=useState(null)
  const navigator=useNavigate()
  // const location=useLocation()
  // const selectedIdentifier=location.state?.identifier
  // console.log(selectedIdentifier)
  const {identifier}=useParams();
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
  console.log(data)

if(!data){
  if(!identifier){
    return (
    <div>
      <h1 className='fw-bold text-dark'style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}> TEMPLATE 02</h1>
    </div>
  )
  }else{
  return (
    <div>
      <h1 className='fw-bold text-dark'style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}> Loading TEMPLATE 02.....</h1>

    </div>
  )
}
}
return(
  <div>
    {/* hero */}
    <section className='bg-dark text-white text-center py-5'>
      <div className='container'>
        <h1 className='fw-bold display-4'>{data.fullName}</h1>
        <p className='lead'>{data.title}</p>
        <p className='col-md-8 mx-auto'>{data.bio}</p>
      </div>
    </section>
    {/* skills */}
    <section className='bg-light py-5'>
      <h2 className='mb-4 text-center'>Skills</h2>
      <div>
        <div className="text-center">
          {data.skills?.techSkills.map((sk,i)=>(
            <span key={i} className='badge bg-dark me-2 mb-2 p-2'>{sk}</span>
          ))}
        </div>
        <div className="text-center">
          {data.skills?.softSkills.map((sk,i)=>(
            <span className="badge bg-dark me-2 mb-2 p-2">{sk}</span>
          ))}
        </div>
      </div>
    </section>

    {/* projects */}
    <section className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">projects</h2>

      <div className="row g-4">
        {data.projects?.map((pj,i)=>(
          <div className="col-md-6 col-lg-4" key={i}>
            <div className="card h-100 shadow-sm border-0" style={{cursor:"pointer"}} onClick={()=>setSelectedProject(pj)}>
              <div className="card-body">
                <h5 className="card-title">{pj.projTitle}</h5>
                <p className='card-text'>{pj.description.slice(0,90)}....</p>
              </div>
              <div className='card-footer bg-white border-0'>
                <small className='text-muted'>click to view</small>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
    {/* contact */}
    <section className='container py-5 text-center'>
      <h2>contacts</h2>
      <p>{data.email}</p>
      <a href={data.github} target="_blank" rel="noreferrer" className="btn btn-dark me-2">github</a>
      <a href={data.linkedIn} target="_blank" rel="noreferrer" className="btn btn-dark me-2">LinkedIn</a>
    </section>
     {/* modal */}
       {selectedproject && (
        <div className='modal d-block' tabIndex="-1" style={{background:"rgba(0,0,0,0.7)"}}>
          <div className='modal-dialog modal-lg'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h5 className='modal-title flex-grow-1'>{selectedproject.projTitle}</h5>
                <button className="btn-close ms-auto  " onClick={()=>setSelectedProject(null)}></button>
              </div>
              <div className='modal-body'>
                <p>{selectedproject.description}</p>
                <p>{selectedproject.technologies.join(",")}</p>
                <a href={selectedproject.githubLink} target="_blank" rel="noreferrer" className="btn-btn-success m-2">githubLink</a>
                <a href={selectedproject.liveLink} target="_blank" rel="noreferrer" className="btn-btn-success m-2">liveLink</a>
              </div>

            </div>
          </div>
        </div>
       )}
  </div>
)
}

export default Template2
