import React, { useState } from 'react';

const NewItemForm = ({ addItem }) => {
    const INITIALSTATE = {
        name: " ",
        qty: " "
    }

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(formData => ({
            ...formData,
            [name]: value
        }))
    } 

    const handleSubmit = (e) => {
        e.preventDefault(); 
        addItem({...formData});
        // setFormData(INITIALSTATE); 
    } 

    const [formData, setFormData] = useState(INITIALSTATE);

    return (
        <form onSubmit={handleSubmit} > 
            <label htmlFor="name" > Product: </label>
            <input 
                type="text" 
                name="name" 
                placeholder="Item Name" 
                value={formData.name}
                onChange={handleChange}
            /> 

            <label htmlFor="qty" > Quantity: {formData.qty} </label>
            <input 
                id="qty"
                type="range"
                name="qty"
                min="1"
                max="10"
                value={formData.qty}
                onChange={handleChange}
            />

            <button> Add Item </button>
        </form>
    )
} 

export default NewItemForm;