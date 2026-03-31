import React,{useState} from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Login = () => {
    const[userEmail,setUserEmail]=useState("")
    const[password,setPassword]=useState("")
    const backendUrl=process.env.REACT_APP_BACKEND_URL

    const Navigate=useNavigate()

    const submit=async(e)=>{
        e.preventDefault();
        const payload={userEmail,password}
        try {
            const response=await fetch(`${backendUrl}/auth/login`,{
                method:"POST",
                body:JSON.stringify(payload),
                headers:{
                    "content-type":"application/json"
                }
            })
            const responsedata=await response.json()
            alert(responsedata.message)
            if(responsedata.token){
                sessionStorage.setItem("codetoken",responsedata.token)
                Navigate("/dashboard")
            }else{
                alert("token missing")
            }
        } catch (err) {
            console.log(err)
            alert("SERVER BUSY TRY AGAIN LATER")
        }
    }
  return (
      <div className='d-flex justify-content-center align-items-center' style={{ height: "100vh", width: "100vw" }}>
            <form className='card p-5 ' style={{ borderRadius: "20%" }} onSubmit={submit}>
                <h1 className='mb-3'>Login </h1>
                <div className="mb-3">
                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='email' value={userEmail} onChange={(e)=>{setUserEmail(e.target.value)}} />
                </div>
                <div className="mb-3">
                    <input type="password" className="form-control" id="exampleInputPassword1" placeholder='password'value={password} onChange={(e)=>{setPassword(e.target.value)}} />
                </div>
                <button type="submit" className="btn btn-danger">signIn</button>
            </form>
        </div>
  )
}

export default Login
