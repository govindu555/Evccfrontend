import { useState } from "react";
import "./product.css"
import { useEffect } from "react";
import axios from "axios"
import {NavLink} from "react-router-dom"

const ProductListPage=()=>{
  
    const [products,setProducts]=useState([])
    const [empty,setEmpty]=useState([])
    const [count,setCount]=useState(1)

    useEffect(()=>{
         listfun()
    },[count])

    async function listfun(){
        const data=await axios.get("https://evccbackend.onrender.com/products")
            setEmpty(data.data)
            setProducts(data.data.slice((count-1)*6,count*6))
    }

    function searchfun(e){
        const data=empty.filter(item=>item.name.toUpperCase().includes(e.target.value.toUpperCase()))
        if(e.target.value==""){
            listfun()
        }
        else{
            setProducts(data)
        }
    }

    async function checkboxfun(e){
           let a=e.target.value;
           const data=await axios.get("https://evccbackend.onrender.com/productfilter/"+a)
           setProducts(data.data)
    }

    async function checkboxfun1(e){
         let a=e.target.value;
         const data=await axios.get("https://evccbackend.onrender.com/productfilter1/"+a)
         setProducts(data.data)
    }

    return(
        <div className="productmain">
             <div>
                <h1 className="producthead">New Products</h1>
                <hr/>
                <div className="productmain2">
                    <div className="productpart1">
                       <input className="search" type="search" placeholder="Ex: vivo, oppo, iphone" onChange={searchfun}/>
                       <hr/>
                       <h1 className="producthead1">CATEGORYS</h1>
                       <div className="filter">
                        <input id="1" type="checkbox" value="iphone"  onChange={checkboxfun}/>
                        <label className="text" htmlFor="1">Iphone</label>
                       </div>
                       <div className="filter">
                        <input id="2" type="checkbox" value="vivo"  onChange={checkboxfun}/>
                        <label className="text" htmlFor="2">Vivo</label>
                       </div>
                       <div className="filter">
                        <input id="3" type="checkbox" value="oppo"  onChange={checkboxfun}/>
                        <label className="text" htmlFor="3">Oppo</label>
                       </div>
                       <hr/>
                       <h1 className="producthead1">PRICES</h1>
                       <div className="filter">
                        <input id="4" type="checkbox" value="30000"  onChange={checkboxfun1}/>
                        <label className="text" htmlFor="4">30,000/-</label>
                       </div>
                       <div className="filter">
                        <input id="5" type="checkbox" value="50000"  onChange={checkboxfun1}/>
                        <label className="text" htmlFor="5">50,000/-</label>
                       </div>
                       <div className="filter">
                        <input id="6" type="checkbox" value="70000"  onChange={checkboxfun1}/>
                        <label className="text" htmlFor="6">70,000/-</label>
                       </div>
                    </div>
                    <div className="productpart2">
                        {
                            products.map((item,index)=>(
                               <NavLink to={`/oneitem/${item._id}`}>
                                  <div className="product2" key={index}>
                                    <img className="image" src={item.image} alt="image"/>
                                    <h1 className="text2">{item.name}</h1>
                                    <h1 className="text2">{item.price}/-</h1>
                                  </div>
                               </NavLink>
                            ))
                        }
                    </div>
                </div>
                <div className="page">
                    <button className="btn" onClick={()=>{setCount(count-1)}} hidden={count==1}>{`<<`}</button><label className="value">{count}</label><button className="btn" onClick={()=>{setCount(count+1)}} hidden={count==3}>{`>>`}</button>
                </div>
             </div>
        </div>
    )
}

export default ProductListPage;