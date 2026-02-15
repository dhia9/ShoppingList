import { isValidElement, useState } from "react";
import {v4 as uuid} from "uuid" 
function ValidatedShoppingListForm({addItem}){
    const [FormData,setFormData]=useState
    ({quantity:0,product:" "})
    const [productIsValid,setProdyctIsValid]=useState(false)
    const validate=(product)=>{
        if (product.length ===0){
            setProdyctIsValid(false)
        }else{setProdyctIsValid(true)
            
        }
    }
    const handleChange = (evt)=>{
        if(evt.target.name==="product"){
            validate(evt.target.value)
        }
        setFormData((currData)=>{
            return {...currData,[evt.target.name]:evt.target.value}
        })
    }
    const handleSubmit = (e)=>{
        e.preventDefault()
        if(productIsValid){
        addItem(FormData)
        setFormData({quantity:0,product:" "})}
        setProdyctIsValid(false)

    }
    return(
        <form onSubmit={handleSubmit}>
            <h1>Product is :{FormData.product} and quantity is {FormData.quantity} </h1>
            <label htmlFor="product">Product</label>
            <input type="text" placeholder="product name" name="product" id="product" value={FormData.product} onChange={handleChange}/>
            {!productIsValid && <p style={{color:"red"}}>cannot be empty</p> }
            <label htmlFor="quantity">quantity</label>
            <input type="number" placeholder="1" name="quantity" id="quantity" value={FormData.quantity} onChange={handleChange}/>
            <button disabled={!productIsValid}>click</button>

        </form>
    )

}

export default ValidatedShoppingListForm;