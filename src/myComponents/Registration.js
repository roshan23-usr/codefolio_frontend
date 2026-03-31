import React,{useState,useEffect} from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Registration = () => {
    const Navigate=useNavigate()

    const referLogin=()=>{
        Navigate("/login")
    }

    const [userEmail,setUserEmail]=useState("")
    const [password,setPassword]=useState("")

    const backendUrl=process.env.REACT_APP_BACKEND_URL
   

    

    const submit=async(e)=>{
        e.preventDefault()
        // console.log(userEmail,password)
        const payload={userEmail,password}

        try {
            const response=await fetch(`${backendUrl}/auth/registration`,{
                method:"POST",
                body:JSON.stringify(payload),
                headers:{
                    "content-type":"application/json"
                }
            })
            const responsedata= await response.json()
            alert(responsedata.message)
            if(responsedata.error===false){
            Navigate("/login")
            }

        } catch (err) {
            console(err)
            alert("SERVER BUSY TRY LATER")
        }


    }
    return (
        <div className='d-flex justify-content-center align-items-center' style={{ height: "100vh", width: "100vw" }}>
            <form className='card p-5 ' style={{ borderRadius: "20%" }} onSubmit={submit}>
                <h1 className='mb-3'>REGISTRATION </h1>
                <div className="mb-3">
                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='email' value={userEmail} onChange={(e)=>{setUserEmail(e.target.value)}} />
                </div>
                <div className="mb-3">
                    <input type="password" className="form-control" id="exampleInputPassword1" placeholder='password'value={password} onChange={(e)=>{setPassword(e.target.value)}} />
                </div>
                <button type="submit" className="btn btn-danger">Get Register</button>
            </form>
            <div style={{position:"absolute",top:"8%",right:"8%"}}>
                <button className="btn btn-danger" style={{width:"10vw"}} onClick={referLogin}>Login</button>
            </div>
        </div>
    )
}

export default Registration
