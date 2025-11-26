import "./form.css"
export default function Modal({isVisible,errorMessage=null}){
    if(isVisible){
 return(
    <div className="modal">
        <div id="modal-content">
            
            <h1 style={{color:errorMessage?"red":"green"}}>{errorMessage != null ?errorMessage:"The Form Has Been Submitted Succesfully"}</h1>
        </div>
    </div>
    )}else{
        <div></div>
    }
    
   
   
}