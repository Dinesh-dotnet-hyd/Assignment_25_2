import React, {useState, useEffect} from "react";
import axios from "axios";


function DisplayBooksByAuthor(params){
    const[books, setBooks]=useState([])
    useEffect(()=>{
    axios.get(`http://localhost:5192/api/Book/GetByAuthor?author=${params.author}`)
    .then(res=>setBooks(res.data))
    .catch(err=>("error",err));},[])
    return(
        <>
            <table>
                <thead>
                    <tr>
                        <td>Id</td>
                        <td>Title</td>
                        <td>Author</td>
                        <td>Price</td>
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
        </>
    );
}
export default DisplayBooksByAuthor