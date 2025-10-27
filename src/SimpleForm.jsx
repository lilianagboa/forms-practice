import React, { useState } from 'react';

const SimpleForm = () => {
    const INITIALSTATE = {
        email: ""
    }

    const [formData, setFormData] = useState(INITIALSTATE);
    const [isInvalid, setIsInvalid] = useState(true);
    const [isTouched, setIsTouched] = useState(false);

    const handleChange = e => {
        setIsTouched(true);
        const { name, value } = e.target;

        if (value === '') {
            setIsInvalid(true);
        }
        else {
            setIsInvalid(false);
        }

        setFormData(data => ({
            ...data,
            [name]: value
        }))
    } 

    const handleSubmit = (e) => {
        e.preventDefault(); 
        const { email } = formData;
        if (!isInvalid){
            alert(`${email} was added to the mailing list!`);
        }
        // setFormData(INITIALSTATE);
    } 

    return (
        <form onSubmit={handleSubmit} >  
        <h3> Simple Form: </h3>
        <label htmlFor="email" > Email: </label>
        <input 
            type="email" 
            name="email" 
            placeholder="email" 
            id="email"
            value={formData.email}
            onChange={handleChange}
        /> 
        {isInvalid && isTouched && <span style={{color:'red'}} > Email cannot be blank!! </span>}
        <button> Join </button>
        </form>
    )
}
export default SimpleForm;