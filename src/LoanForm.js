import { useState } from "react"
import Modal from "./modal";
import "./form.css"

export default function Loan(){
const [name,setName]=useState(""); 
const [phoneNbr,setPhone]=useState("");
const [age,setAge]=useState("");
const [employee,setEmployee]=useState(false);
const [salary,setSalary]=useState("");

const [showmodel,setShowmodel]=useState(false)
const [errorMessage,setErrorMessage]=useState(null)
const isFormValid=
name.trim() !== ("") &&
phoneNbr.trim() !==("") &&
age.trim() !==("") &&
salary.trim() !== ("")

let btnClases=""
if(isFormValid){
btnClases=""
}else{
btnClases="disabled" 
}

 const handleSubmit = (e) => {
    e.preventDefault();
if(age<18 || age>100){
    setErrorMessage("The age is not allowed");
    setShowmodel(true);
    return;
}
  if (phoneNbr.length !== 8) {
    setErrorMessage("Phone Number Format Is Incorrect");
    setShowmodel(true);
    return;
  }
    setErrorMessage(null)
    setShowmodel(true )
  };

 function handleDivClick(){
    if(showmodel){
        setShowmodel(false)
    }
    
 } 

return(
    <div className="flex" style={{flexDirection:"column"}} onClick={handleDivClick}>

        <form className="flex" id="loan-form" style={{flexDirection:"column"}} onSubmit={handleSubmit}>

                <h1>Requesting a Loan</h1>
                <hr></hr>

                <label>Enter your name:</label>
                <input type="text" value={name} onChange={(n)=>{setName(n.target.value)}}/>

                <label>Enter your phone number:</label>
                <input  value={phoneNbr} onChange={(n)=>{setPhone(n.target.value);}}/>

                <label>Age:</label>
                <input  value={age} onChange={(n)=>{setAge(n.target.value)}}/>

                <label style={{marginTop:"30px"}}>Are you an employee?</label>
                <input type="checkbox" value={employee} onChange={(n)=>{setEmployee(n.target.value)}}/>

                <label>Enter your salary:</label>
                <select value={salary} onChange={(n)=>{setSalary(n.target.value)}}>
                    <option>Less than 500$</option>
                    <option>Between 500$ and 2000$</option>
                    <option>Above 2000$</option>    
                </select>
                
                <button id="submit-loan-btn" type="submit" disabled={!isFormValid} className={btnClases}  >Submit</button>
        </form>
        <Modal errorMessage={errorMessage} isVisible={showmodel}/>
        
        
</div>
      )
}