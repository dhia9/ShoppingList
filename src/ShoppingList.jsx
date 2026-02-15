import { useState } from "react";
import {v4 as uuid} from "uuid" ;
import ShoppingListForm from './ShoppingListForm';
import ValidatedShoppingListForm from "./ValidatedShoppingListForm";
function ShoppingList(){
    const [items,setItems]=useState([
        {id:uuid(),product:"Bananas",quantity:2},
        {id:uuid(),product:"apples",quantity:5}]
    )
    const addItem=(item)=>{
        setItems((currItems)=>{
            return [...currItems,{...item,id:uuid()}]
        })

    }
    return(
        <div>
            <h1>Shopping list</h1>
        <ul>
            {items.map(i=><li key={i.id}>{i.product} - {i.quantity}</li>)}
        </ul>
            <ValidatedShoppingListForm addItem={addItem}/>
        </div>
    )
}

export default ShoppingList;