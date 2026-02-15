import { useState } from "react";
function  SignUpForm(){
    const [FirstName,SetFirstName]=useState("timmyp");
    const [LastName,SetLastName]=useState("timmyp");
    const UpdateLastName = (evt)=>{
        SetLastName(evt.target.value)
    }
    const UpdateFirstName = (evt)=>{
        SetFirstName(evt.target.value)
    }
    return(

        <div>
            <label htmlFor="FirstName">Enter a FirstName</label>
            <br/>
            <input type="text" value={FirstName} onChange={UpdateFirstName}placeholder="username"  id="FirstName" />
            <br/>
            <label htmlFor="LastName">Enter a LastName</label>
            <br/>
            <input type="text" value={LastName} onChange={UpdateLastName}placeholder="LastName"  id="LastName" />
            <br/>
            <button>
                submit
            </button>
        </div>
    )

}
export default SignUpForm;
