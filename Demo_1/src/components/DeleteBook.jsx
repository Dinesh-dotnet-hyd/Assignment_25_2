import axios from "axios";
import React, {useState} from "react";
function DeleteBook(){
    const[id, setId]= useState("")
    const handleSubmit=()=>{
        axios.delete(`http://localhost:5192/api/Book?id=${id}`)
        .catch(err=>("error",err));
    }
    return(
        <>
            <label>Id</label>
            <input type="text" placeholder="ID" value={id} onChange={(e)=>setId(e.target.value)}></input><br/>
            <button onClick={handleSubmit}>Submit</button>
        </>
    )
}
export default DeleteBook