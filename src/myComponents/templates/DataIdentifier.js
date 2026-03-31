import React,{useState,useEffect} from 'react'
import { useNavigate ,useLocation} from "react-router-dom"
import { useParams } from 'react-router-dom'

const DataIdentifier = () => {

    const [data,setData]=useState([])
    const [shareLink,setShareLink]=useState("")
    const [checkError,setCheckError]=useState(null)
    const navigator=useNavigate()
    const location=useLocation()
    // const selectedTemplate=location.state?.template
    const {template}=useParams()
   

    const handleIdentifier=(iden)=>{
        console.log("identifier triggers",iden)
         console.log(template)
         const identifier=iden
        //  navigator(`/${selectedTemplate}`,{
        //     state:{identifier:iden}
        //  })
        const link=`${window.location.origin}/${template}/${identifier}`
        setShareLink(link)
        console.log(link)

        navigator(`/${template}/${identifier}`)

        
    }

    const backendUrl=process.env.REACT_APP_BACKEND_URL

    useEffect(()=>{
        const fetchData=async()=>{
            try{
            const response=await fetch(`${backendUrl}/referdata/search`,{
                method:"post",
                headers:{
                    "content-type":"application/json",
                    "authorization":sessionStorage.getItem("codetoken")
                }
            })
            const responsedata=await response.json()
            alert(responsedata.message)
            setData(responsedata.data)
            setCheckError(responsedata.error)
        }catch(err){
            console.log(err)
            alert("server busy try later")
        }
        }
        fetchData()
    },[])
    if(checkError===true){
        return(<h2 style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}>Fill the form first</h2>)
    }
  return (
    <div className='bg-dark'style={{height:"100vh",width:"100vw"}}><br/><br/><br/><br/><br/>
      <h2 className='text-white text-center'>Select Your Reference</h2>
      <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",display:"flex",justifyContent:"center",alignItems:"center",gap:"20%"}}>
        
      {data.length>0?(
        data.map((item)=>{
            return(
            <button className='btn btn-success btn-lg' key={item.identifier} onClick={()=>{handleIdentifier(item.identifier)}}>{item.identifier}</button>
        )})):(<h2 className='text-white text-center'>Loading.......</h2>)
      }
      </div>
    </div>
  )
}

export default DataIdentifier
