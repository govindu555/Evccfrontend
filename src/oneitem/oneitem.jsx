import { NavLink, useParams } from "react-router-dom";
import "./oneitem.css"
import { useEffect, useState } from "react";
import axios from "axios";

const OneItemPage=()=>{

    const [onedata,setOnedata]=useState({})

    useEffect(()=>{
          onedatafun()
    },[])


    let pa=useParams()

    let  id=pa.id


    async function onedatafun(){
           const data=await axios.get("https://evccbackend.onrender.com/oneitem/"+id)
           setOnedata(data.data)
    }

    return(
        <div>
            <div className="onemain">
                <img className="oneimage" src={onedata.image} alt="image"/>
                <div className="onemain2">
                    <h1 className="onehead">{onedata.name}</h1>
                    <p>{onedata.description}</p>
                    <h1 className="onehead">{onedata.price}/-</h1>
                    <div>
                        <NavLink to="/form"><button className="onebtn">Enquirie</button></NavLink>
                        <NavLink to="/"><button className="onebtn">Back</button></NavLink>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OneItemPage;