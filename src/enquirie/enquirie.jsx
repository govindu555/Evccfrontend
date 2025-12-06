import { useEffect, useState } from "react";
import "./enquirie.css"
import axios from "axios";

const EnquiriePage=()=>{

    const [enquiriedata,setEnquiriedata]=useState([])

    useEffect(()=>{
        enquiriefun()
    },[])

    async function enquiriefun(){
          const data=await axios.get("https://evccbackend.onrender.com/enquiriedata")
          setEnquiriedata(data.data)
    }

    return(
        <div>
            <div className="enquiriemain">
                <div className="enquirie1">
                  <h1 className="enquiriehead">S.No</h1>
                  <h1  className="enquiriehead">Name</h1>
                  <h1  className="enquiriehead">Gmail</h1>
                  <h1  className="enquiriehead">Phone</h1>
                  <h1  className="enquiriehead">Message</h1>
                </div>
                <div className="enquirie2">
                  {
                    enquiriedata.map((item,index)=>(
                        <div>
                            <div key={index} className="enquirie3">
                                <h1 className="enquiriehead2">{index+1}</h1>
                                <h1 className="enquiriehead2">{item.name}</h1>
                                <h1 className="enquiriehead2">{item.gmail}</h1>
                                <h1 className="enquiriehead2">{item.phone}</h1>
                                <h1 className="enquiriehead2">{item.message}</h1>
                            </div>
                            <hr/>
                        </div>
                    ))
                  }
                </div>
            </div>
        </div>
    )
}

export default EnquiriePage;