import React, { useState } from "react";
import axios from "axios";

function AddBook() {

    const [book, setBook] = useState({
        title: "",
        author: "",
        price: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:5192/api/Book", book)
            .then(res => {
                console.log("Book Added", res.data);
                alert("Book added successfully!");
            })
            .catch(err => {
                console.error("Error:", err);
            });
            alert("CLicked");
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>Title</label>
            <input
                type="text"
                placeholder="Title"
                value={book.title}
                onChange={(e) => setBook({ ...book, title: e.target.value })}
            /><br />

            <label>Author</label>
            <input
                type="text"
                placeholder="Author"
                value={book.author}
                onChange={(e) => setBook({ ...book, author: e.target.value })}
            /><br />

            <label>Price</label>
            <input
                type="number"
                placeholder="Price"
                value={book.price}
                onChange={(e) => setBook({ ...book, price: e.target.value })}
            /><br />

            <button type="submit">Submit</button>
        </form>
    );
}

export default AddBook;
