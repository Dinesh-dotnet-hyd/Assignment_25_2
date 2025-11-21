import React, { useEffect, useState } from "react";
import axios from "axios";
function UpdateBookDetails(params){
    const[book, setBook]= useState({
        id:"",
        title:"",
        author:"",
        price:""
    })
    const handleSubmit=
    ()=>{
        axios.put(`http://localhost:5192/api/Book`,book)
        .then(res=>setBook(res.data))
        .catch(err=>("error",err));
    }

    return(
        <form>
            <label>Id</label>
            <input type="text" placeholder="Id" value={book.id} onChange={(e)=>setBook({...book,id:e.target.value})}></input><br/>
            <label>Title</label>
            <input type="text" placeholder="Title" value={book.title} onChange={(e)=>setBook({...book,title:e.target.value})}></input><br/>
            <label>Author</label>
            <input type="text" placeholder="Author" value={book.author} onChange={(e)=>setBook({...book,author:e.target.value})}></input><br/>
            <label>Price</label>
            <input type="text" placeholder="Price" value={book.price} onChange={(e)=>setBook({...book,price:e.target.value})}></input><br/>
            <button type="submit" onClick={handleSubmit}>Submit</button>
        </form>
    );
}
export default UpdateBookDetails;