import React, { useState, useEffect } from "react";
import axios from "axios";

function DisplayAllBooks(){
    const[books, setBooks]= useState([])
    useEffect(()=>{
        axios.get(`http://localhost:5192/api/Book`)
        .then(res=>setBooks(res.data))
        .catch(err=>console.log("error: ",err));
    },[]);

    return(
        <table border={10} width={500}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
                {books.map(x=>
                    <tr key={x.id}>
                    <td>{x.id}</td>
                    <td>{x.title}</td>
                    <td>{x.author}</td>
                    <td>{x.price}</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}
export default DisplayAllBooks