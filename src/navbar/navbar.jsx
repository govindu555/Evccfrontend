import { NavLink } from "react-router-dom";
import "./navbar.css"

const NavbarPage=()=>{
    return(
        <div>
          <div className="navmain">
                <h1 className="navhead">GVCC</h1>
                <div className="navmain2">
                   <NavLink to="/"><label className="navhead1">Products</label></NavLink>
                   <NavLink to="/enquirie"><label className="navhead1">Enquiries</label></NavLink>
                </div>
          </div>
        </div>
    )
}

export default NavbarPage;