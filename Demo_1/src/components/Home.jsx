import React, { useState, useEffect, act } from "react";
import axios from "axios";
import DisplayAllBooks from "./DisplayAllBooks";
import DisplayBookById from "./DisplayBookById";
import DisplayBooksByAuthor from "./DisplayBooksByAuthor";
import UpdateBookDetails from "./UpdateBookDetails";
import DeleteBook from "./DeleteBook";
import AddBook from "./AddBook";
function Home(){
const[activeComponent, setActiveComponent]=useState("")
const[id, setId]=useState("")
const[author,setAuthor]=useState("")

    return(
        <>
            <button onClick={()=>setActiveComponent("display")}>Display All Books</button><br/>
            <input type="number" placeholder="ID" value={id} onChange={(e)=>setId(e.target.value)}></input>
            <button onClick={()=>setActiveComponent("displayById")}>Display By Id</button><br/>
            <input type="text" placeholder="Author" value={author} onChange={(e)=>setAuthor(e.target.value)}></input>
            <button onClick={()=>setActiveComponent("displayByAuthor")}>Display by Author</button>
            <button onClick={()=>setActiveComponent("UpdateBook")}>Update Book</button>
            <button onClick={()=>setActiveComponent("DeleteBook")}>Delete Book</button>
            <button onClick={()=>setActiveComponent("AddBook")}>Add Book</button>
            {activeComponent === "display" && <DisplayAllBooks />}
            {activeComponent==="displayById" && <DisplayBookById id={Number(id)}/>}
            {activeComponent==="displayByAuthor"&& <DisplayBooksByAuthor author={author}/>}
            {activeComponent==="UpdateBook" && <UpdateBookDetails/>}
            {activeComponent==="DeleteBook" && <DeleteBook/>}
            {activeComponent==="AddBook" && <AddBook/>}
        </>
    )
}
export default Home;