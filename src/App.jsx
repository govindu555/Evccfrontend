import {BrowserRouter,Routes,Route} from "react-router-dom"

import './App.css'
import ProductListPage from "./products/product";
import NavbarPage from "./navbar/navbar";
import EnquiriePage from "./enquirie/enquirie";
import OneItemPage from "./oneitem/oneitem";
import FormPage from "./form/form";

const App=()=>{
  return (
    <>
     <div>
         <BrowserRouter>
            <NavbarPage/>
            <Routes>
              <Route path="/" Component={ProductListPage}/>
              <Route path="/enquirie" Component={EnquiriePage}/>
              <Route path="/oneitem/:id" Component={OneItemPage}/>
              <Route path="/form" Component={FormPage}/>
            </Routes>
         </BrowserRouter>
     </div>
    </>
  )
}

export default App;
