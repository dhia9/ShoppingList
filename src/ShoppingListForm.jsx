import { useState } from "react";
import {v4 as uuid} from "uuid" 
function ShoppingListForm({addItem}){
    const [FormData,setFormData]=useState({quantity:0,product:" "})
    const handleChange = (evt)=>{
        setFormData((currData)=>{
            return {...currData,[evt.target.name]:evt.target.value}
        })
    }
    const handleSubmit = (e)=>{
        e.preventDefault()
        addItem(FormData)
        setFormData({quantity:0,product:" "})

    }
    return(
        <form onSubmit={handleSubmit}>
            <h1>Product is :{FormData.product} and quantity is {FormData.quantity} </h1>
            <label htmlFor="product">Product</label>
            <input type="text" placeholder="product name" name="product" id="product" value={FormData.product} onChange={handleChange}/>
            <label htmlFor="quantity">quantity</label>
            <input type="number" placeholder="1" name="quantity" id="quantity" value={FormData.quantity} onChange={handleChange}/>
            <button>click</button>

        </form>
    )

}

export default ShoppingListForm;