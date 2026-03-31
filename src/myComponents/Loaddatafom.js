import React,{useState} from "react"
import "../cssComponents/loadDataFom.css"


const Loaddatafom = () => {


    const [formData,setFormData]=useState({
        fullName:"",
        title:"",
        bio:"",
        email:"",
        github:"",
        linkedIn:"",
        skills:{
        techSkills:[],
        softSkills:[],
        },
        education:{
        college:"",
        degree:"",
        year:""
        },
        projects:[{
        projTitle:"",
        description:"",
        technologies:[],
        githubLink:"",
        liveLink:"",
        }],
        identifier:""
    })

    //simple change

    const handleSimpleChange=(e)=>{
        const {name,value}=e.target
        setFormData(prev=>({...prev,[name]:value}))
    }

    //object of arrays  {[],[]}

    const handleSkillsChange=(e)=>{
        const {name,value}=e.target
        setFormData(prev=>({
            ...prev,skills:{
                ...prev.skills,[name]:value.split(",")
            }
        }))
    }

    //object of simples

    const handleEducationChange=(e)=>{
        const {name,value}=e.target
        setFormData(prev=>({...prev,education:{
            ...prev.education,[name]:value
        }}))
    }

    //array of objects of simple+array   [{[]},{[]}]

    const handleProjectchange=(index,e)=>{
        const {name,value}=e.target

        const updatedProjects=[...formData.projects]

        updatedProjects[index][name]=name==="technologies"?value.split(","):value

        setFormData(prev=>({...prev,projects:updatedProjects}))
    }
    // add project

    const addProject=()=>{
        setFormData(prev=>({...prev,projects:[
            ...prev.projects,{
                projTitle:"",
                description:"",
                technologies:[],
                githubLink:"",
                liveLink:""
            }
        ]}))
    }

    const backendUrl=process.env.REACT_APP_BACKEND_URL
    const submit=async(e)=>{
        e.preventDefault()
        console.log(formData)
        try {
            const response=await fetch(`${backendUrl}/load/loaddata`,{
                method:"POST",
                body:JSON.stringify(formData),
                headers:{
                    "content-type":"application/json",
                    "authorization":sessionStorage.getItem("codetoken")
                }
            })
            const responsedata=await response.json()
            alert(responsedata.message)
        } catch (err) {
            console.log(err)
            alert("server busy fetch later")
        }

    }
  return (
    <div>
      <form onSubmit={submit} className="m-5">
        <h4>General details</h4>
        <div id="rw">
            <input type="text" name="fullName" placeholder="fullName" value={formData.fullName}  onChange={handleSimpleChange}/>
            <input type="text" name="title"    placeholder="title"    value={formData.title}     onChange={handleSimpleChange}/>
            <input type="text" name="bio"      placeholder="bio"      value={formData.bio}       onChange={handleSimpleChange}/>
        </div>
        <h4>contact</h4>
        <div id="rw">
            <input type="email" name="email"   placeholder="email"     value={formData.email}    onChange={handleSimpleChange}   />
            <input type="text"  name="github"  placeholder="github"    value={formData.github}   onChange={handleSimpleChange}   />
            <input type="text"  name="linkedIn"placeholder="linkedIn"  value={formData.linkedIn} onChange={handleSimpleChange}   />
        </div>
        <h4>skills</h4>
        <div id="cl">
            <input type="text" name="techSkills" placeholder="techSkills" value={formData.skills.techSkills.join(",")} onChange={handleSkillsChange}/>
            <input type="text" name="softSkills" placeholder="softSkills" value={formData.skills.softSkills.join(",")} onChange={handleSkillsChange}/>
        </div>
        <h4>education</h4>
        <div id="cl">
            <input type="text" name="college"   placeholder="college" value={formData.education.college}  onChange={handleEducationChange}  />
            <input type="text" name="degree"    placeholder="degree"  value={formData.education.degree}   onChange={handleEducationChange}  />
            <input type="text" name="year"      placeholder="year"    value={formData.education.year}     onChange={handleEducationChange}  />
        </div>
        <h4>Projects</h4>
        {formData.projects.map((proj,index)=>(
        <div id="cl" key={index}>
            <input type="text" name="projTitle"    placeholder="projTitle"     value={proj.projTitle}     onChange={(e)=>{handleProjectchange(index,e)}}  />
            <input type="text" name="description"  placeholder="description"   value={proj.description}   onChange={(e)=>{handleProjectchange(index,e)}}  />
            <input type="text" name="technologies" placeholder="technologies"  value={proj.technologies.join(",")}  onChange={(e)=>handleProjectchange(index,e)}  />
            <input type="text" name="githubLink"   placeholder="githubLink"    value={proj.githubLink}    onChange={(e)=>{handleProjectchange(index,e)}}  />
            <input type="text" name="liveLink"     placeholder="liveLink"      value={proj.liveLink}      onChange={(e)=>{handleProjectchange(index,e)}}  />
        </div>
        )) 

        
}       
        <button className="btn btn-warning" type="button" onClick={addProject}> Add Project</button>

    <br/> 
        <div id="refer">
            <h5 className="mt-3">Enter refernce name unique</h5>
            <input type="text" name="identifier" placeholder="refernce name" value={formData.identifier}  onChange={handleSimpleChange}/>

        </div>
        <div className="d-flex justify-content-end">
            <button className="btn btn-success btn-lg" type="submit">submit</button>
        </div>
      </form>
    </div>
  )
}

export default Loaddatafom

