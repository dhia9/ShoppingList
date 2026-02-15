import { useState } from "react";
function  BetterSignUpForm(){
    const [FormData,setFormData]=useState({FirstName:"",LastName:"",passWord:""})

    const Update = (evt)=>{
        const nameChangedField = evt.target.name
        const ValueChangedField =evt.target.value
        // setFormData({...FormData,[nameChangedField]:ValueChangedField})
        setFormData((currData)=>{
            FormData[nameChangedField]=ValueChangedField
            return{...FormData}

        })
    }
    const handleSubmit = ()=>{
        console.log(FormData)
    }
    // {...FormData,nameChangedField:ValueChangedField}
    return(

        <div>
            <label htmlFor="FirstName">Enter a FirstName</label>
            <br/>
            <input type="text" value={FormData.FirstName} onChange={Update}placeholder="username"  id="FirstName" name="FirstName"/>
            <br/>
            <label htmlFor="LastName">Enter a LastName</label>
            <br/>
            <input type="text" value={FormData.LastName} onChange={Update} placeholder="LastName"  id="LastName" name="LastName"/>
            <br/>
            <br/>
            <label htmlFor="passWord">Enter a passWord</label>
            <br/>
            <input type="passWord" value={FormData.passWord} onChange={Update} placeholder="passWord"  id="passWord" name="passWord"/>
            <br/>
            <button onClick={handleSubmit}>
                submit
            </button>
        </div>
    )

}
export default BetterSignUpForm;
