import axios from "axios";
import React, { useEffect, useState } from "react";
function DisplayBookById(params){
    const[book, setBook]=useState([])
    useEffect(()=>{
        axios.get(`http://localhost:5192/api/Book/${params.id}`)
        .then(res=>setBook(res.data))
        .catch(err=>console.log("error",err));
    },[]);

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                    <td>{book.id}</td>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.price}</td>    
                    </tr>
                    
                </tbody>
            </table>
        </>
    )
}
export default DisplayBookById;