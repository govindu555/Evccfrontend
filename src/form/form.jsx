import { useState } from "react";
import "./form.css"
import axios from "axios";
import {SyncLoader} from "react-spinners"
import { NavLink } from "react-router-dom";


const FormPage=()=>{

    const [formdata,setFormdata]=useState({
        name:"",
        gmail:"",
        phone:"",
        message:""
    })

    const [status,setStatus]=useState(false)
    const [status2,setStatus2]=useState(false)

    function formfun(e){
        const {name,value}=e.target;
        setFormdata({...formdata,[name]:value})
    }

    async function submitfun(e){
        setStatus(true)
        e.preventDefault();
        const data=await axios.post("https://evccbackend.onrender.com/formdata/",formdata)
        if(data.data=="ok"){
            setStatus(false)
            setStatus2(true)
        }
    }

    return(
        <div className="form">
            <form onSubmit={submitfun}>
                <h1 className="formhead">Enquirie Details</h1>
                <div className="formhead2">
                    <h1 className="formhead1">Name *</h1>
                    <input className="forminput" type="text" placeholder="name" name="name" onChange={formfun} required/>
                </div>
                <div className="formhead2">
                    <h1 className="formhead1">Gmail *</h1>
                    <input  className="forminput" type="gmail" placeholder="gmail" name="gmail" onChange={formfun} required/>
                </div>
                <div className="formhead2">
                    <h1 className="formhead1">Phone </h1>
                    <input  className="forminput" type="text" placeholder="phone" name="phone" onChange={formfun}/>
                </div>
                <div className="formhead2">
                    <h1 className="formhead1">Enquirie Message</h1>
                   <textarea cols={40} rows={5} placeholder="Message..." name="message" onChange={formfun}></textarea>
                </div>
                <div>
                    {status&&<SyncLoader className="load"/>}
                    <div>{status2&&(<><p className="enquirie">Successfully, Enquirie is submmited...</p><NavLink to="/enquirie"><button className="back">Back</button></NavLink></>)}</div>
                </div>
                <div>
                    <input className="submit" type="submit"/>
                </div>
            </form>
        </div>
    )
}

export default FormPage;